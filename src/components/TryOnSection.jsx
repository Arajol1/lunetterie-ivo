import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, Download, Sparkles, User, RefreshCw, ShieldCheck, MessageCircle } from 'lucide-react'
import { PRODUCTS, formatPrice, waLink } from '../data'
import { MODELS, FrameGraphic } from '../tryon/frames'

// Fallback eye coordinates (normalized 0..1) if FaceLandmarker is still initializing
const MODEL_DEFAULTS = {
  awa: { cx: 0.5, cy: 0.435, eyeDist: 0.195, angle: 0 },
  paul: { cx: 0.5, cy: 0.435, eyeDist: 0.195, angle: 0 },
  grace: { cx: 0.5, cy: 0.44, eyeDist: 0.19, angle: 0 },
  junior: { cx: 0.5, cy: 0.44, eyeDist: 0.19, angle: 0 },
}

export default function TryOnSection({ selectedProduct, onSelectProduct }) {
  const [mode, setMode] = useState('model') // 'model' | 'camera'
  const [modelIdx, setModelIdx] = useState(0)
  const [scaleAdjust, setScaleAdjust] = useState(1)
  const [camStatus, setCamStatus] = useState('idle') // 'idle' | 'loading' | 'live' | 'error'
  const [camError, setCamError] = useState('')
  const [detecting, setDetecting] = useState(false)
  const [pose, setPose] = useState({ cx: 0.5, cy: 0.435, eyeDist: 0.195, angle: 0 })

  const viewerRef = useRef(null)
  const imgRef = useRef(null)
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const rafRef = useRef(null)
  const landmarkerRef = useRef(null)
  const smoothPoseRef = useRef({ cx: 0.5, cy: 0.435, eyeDist: 0.195, angle: 0 })
  const glassesRef = useRef(null)

  const currentModel = MODELS[modelIdx]

  const getLandmarker = useCallback(async (runningMode) => {
    const { FilesetResolver, FaceLandmarker } = await import('@mediapipe/tasks-vision')
    const vision = await FilesetResolver.forVisionTasks('/mediapipe')
    if (!landmarkerRef.current) {
      landmarkerRef.current = await FaceLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: '/mediapipe/face_landmarker.task',
          delegate: 'CPU',
        },
        runningMode,
        numFaces: 1,
      })
    } else {
      await landmarkerRef.current.setOptions({ runningMode })
    }
    return landmarkerRef.current
  }, [])

  const extractPose = (landmarks, mirror = false) => {
    // 33 = left eye outer corner, 263 = right eye outer corner, 168 = nose bridge (between eyes)
    const l = landmarks[33]
    const r = landmarks[263]
    const bridge = landmarks[168] || { x: (l.x + r.x) / 2, y: (l.y + r.y) / 2 }
    const lx = mirror ? 1 - l.x : l.x
    const rx = mirror ? 1 - r.x : r.x
    const bx = mirror ? 1 - bridge.x : bridge.x
    const dx = rx - lx
    const dy = r.y - l.y
    const eyeDist = Math.hypot(dx, dy)
    let angle = (Math.atan2(dy, dx) * 180) / Math.PI
    if (mirror) {
      // Because l and r swap horizontally when mirrored, normalize angle to [-90, 90]
      if (angle > 90) angle -= 180
      if (angle < -90) angle += 180
    }
    return {
      cx: bx,
      cy: (l.y + r.y) / 2 + eyeDist * 0.03,
      eyeDist,
      angle,
    }
  }

  // Detect face landmarks on the static studio portrait model
  const detectOnModel = useCallback(async () => {
    const fallback = MODEL_DEFAULTS[currentModel.id] || MODEL_DEFAULTS.awa
    setPose(fallback)
    if (!imgRef.current || !imgRef.current.complete) return
    setDetecting(true)
    try {
      const lm = await getLandmarker('IMAGE')
      if (mode !== 'model' || !imgRef.current) return
      const res = lm.detect(imgRef.current)
      if (res?.faceLandmarks?.[0]) {
        setPose(extractPose(res.faceLandmarks[0], false))
      }
    } catch {
      // Fallback coordinates already applied
    } finally {
      setDetecting(false)
    }
  }, [currentModel.id, getLandmarker, mode])

  // Stop webcam cleanly
  const stopCamera = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop())
      streamRef.current = null
    }
    setCamStatus('idle')
  }, [])

  // Start webcam & real-time FaceLandmarker loop
  const startCamera = useCallback(async () => {
    setCamError('')
    setCamStatus('loading')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 960 }, height: { ideal: 960 } },
        audio: false,
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      const lm = await getLandmarker('VIDEO')
      setCamStatus('live')

      let lastTime = -1
      const tick = () => {
        const video = videoRef.current
        if (!video || !streamRef.current) return
        if (video.readyState >= 2 && video.currentTime !== lastTime) {
          lastTime = video.currentTime
          try {
            const res = lm.detectForVideo(video, performance.now())
            if (res?.faceLandmarks?.[0]) {
              const target = extractPose(res.faceLandmarks[0], true)
              const prev = smoothPoseRef.current
              const a = 0.35
              const next = {
                cx: prev.cx + (target.cx - prev.cx) * a,
                cy: prev.cy + (target.cy - prev.cy) * a,
                eyeDist: prev.eyeDist + (target.eyeDist - prev.eyeDist) * a,
                angle: prev.angle + (target.angle - prev.angle) * a,
              }
              smoothPoseRef.current = next
              setPose(next)
            }
          } catch {
            // Skip frame if video resized
          }
        }
        rafRef.current = requestAnimationFrame(tick)
      }
      rafRef.current = requestAnimationFrame(tick)
    } catch (err) {
      stopCamera()
      setCamStatus('error')
      setCamError(
        err?.name === 'NotAllowedError'
          ? "Accès à la caméra refusé. Autorisez la caméra dans votre navigateur ou testez sur nos modèles."
          : "Caméra indisponible sur cet appareil. Essayez sur nos modèles de tête ci-dessous."
      )
    }
  }, [getLandmarker, stopCamera])

  useEffect(() => {
    if (mode === 'model') {
      stopCamera()
    }
    return () => {
      if (mode === 'camera') stopCamera()
    }
  }, [mode, stopCamera])

  useEffect(() => () => stopCamera(), [stopCamera])

  // Snapshot download (draws current model or video + glasses onto canvas)
  const takeSnapshot = async () => {
    const viewer = viewerRef.current
    if (!viewer) return
    const size = 900
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')

    if (mode === 'camera' && videoRef.current && camStatus === 'live') {
      const v = videoRef.current
      const vw = v.videoWidth || size
      const vh = v.videoHeight || size
      const side = Math.min(vw, vh)
      const sx = (vw - side) / 2
      const sy = (vh - side) / 2
      ctx.save()
      ctx.translate(size, 0)
      ctx.scale(-1, 1)
      ctx.drawImage(v, sx, sy, side, side, 0, 0, size, size)
      ctx.restore()
    } else if (imgRef.current) {
      ctx.drawImage(imgRef.current, 0, 0, size, size)
    }

    // Draw glasses overlay
    const glassesEl = glassesRef.current
    if (glassesEl) {
      const imgOrSvg = glassesEl.querySelector('img, svg')
      const w = pose.eyeDist * 1.52 * scaleAdjust * size
      let drawImg = null
      if (imgOrSvg?.tagName === 'IMG') {
        drawImg = imgOrSvg
      } else if (imgOrSvg?.tagName === 'svg') {
        const xml = new XMLSerializer().serializeToString(imgOrSvg)
        const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' })
        const url = URL.createObjectURL(blob)
        drawImg = await new Promise((res) => {
          const i = new Image()
          i.onload = () => {
            URL.revokeObjectURL(url)
            res(i)
          }
          i.src = url
        })
      }
      if (drawImg) {
        const ratio = (drawImg.naturalHeight || 160) / (drawImg.naturalWidth || 400)
        const h = w * ratio
        ctx.save()
        ctx.translate(pose.cx * size, pose.cy * size)
        ctx.rotate((pose.angle * Math.PI) / 180)
        ctx.shadowColor = 'rgba(0,0,0,0.3)'
        ctx.shadowBlur = 14
        ctx.shadowOffsetY = 8
        ctx.drawImage(drawImg, -w / 2, -h * 0.47, w, h)
        ctx.restore()
      }
    }

    // Subtle watermark badge
    ctx.fillStyle = 'rgba(215, 25, 42, 0.92)'
    ctx.roundRect?.(28, size - 74, 290, 46, 23)
    ctx.fill()
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 18px sans-serif'
    ctx.fillText(`Lunetterie Ivo · ${selectedProduct.brand}`, 46, size - 45)

    const link = document.createElement('a')
    link.download = `lunetterie-ivo-${selectedProduct.id}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  // Compute CSS positioning for the glasses overlay
  const widthPct = pose.eyeDist * 152 * scaleAdjust
  const overlayStyle = {
    width: `${widthPct}%`,
    left: `${pose.cx * 100}%`,
    top: `${pose.cy * 100}%`,
    transform: `translate(-50%, -47%) rotate(${pose.angle}deg)`,
  }

  return (
    <section className="section tryon" id="essayage">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">
              <span className="dot" /> Studio d’essayage virtuel
            </span>
            <h2 className="section-title">
              Essayez nos montures <em>en direct</em>
            </h2>
          </div>
          <p className="section-sub">
            Activez votre caméra pour un essayage en réalité augmentée sur votre visage, ou testez instantanément sur l’un de nos modèles de tête.
          </p>
        </div>

        <div className="tryon__grid">
          {/* Left: Interactive Viewer */}
          <div className="viewer" ref={viewerRef}>
            <div className="viewer__top">
              <div className="seg" role="tablist" aria-label="Mode d'essayage">
                <button
                  type="button"
                  className={mode === 'model' ? 'is-active' : ''}
                  onClick={() => setMode('model')}
                >
                  {mode === 'model' && <motion.span layoutId="tryon-pill" className="seg__pill" />}
                  <User />
                  <span>Modèles</span>
                </button>
                <button
                  type="button"
                  className={mode === 'camera' ? 'is-active' : ''}
                  onClick={() => {
                    setMode('camera')
                    startCamera()
                  }}
                >
                  {mode === 'camera' && <motion.span layoutId="tryon-pill" className="seg__pill" />}
                  <Camera />
                  <span>Ma caméra</span>
                </button>
              </div>

              <div className={`live-dot ${mode === 'camera' && camStatus !== 'live' ? 'is-off' : ''}`}>
                <i />
                <span>
                  {mode === 'model'
                    ? detecting
                      ? 'Détection visage…'
                      : `Modèle · ${currentModel.name}`
                    : camStatus === 'live'
                    ? 'Suivi IA actif'
                    : camStatus === 'loading'
                    ? 'Chargement caméra…'
                    : 'Caméra prête'}
                </span>
              </div>
            </div>

            {detecting && <div className="viewer__scan" />}

            {/* Model Portrait */}
            {mode === 'model' && (
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentModel.id}
                  ref={imgRef}
                  src={currentModel.img}
                  alt={`Modèle ${currentModel.name}`}
                  className="viewer__media"
                  crossOrigin="anonymous"
                  initial={{ opacity: 0.4, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.35 }}
                  onLoad={detectOnModel}
                />
              </AnimatePresence>
            )}

            {/* Live Webcam */}
            <video
              ref={videoRef}
              playsInline
              muted
              className="viewer__media viewer__media--mirror"
              style={{ display: mode === 'camera' ? 'block' : 'none' }}
            />

            {/* Camera loading / permission overlay */}
            {mode === 'camera' && camStatus !== 'live' && (
              <div className="viewer__overlay">
                <div>
                  <div className="hero__tag-dot" style={{ marginInline: 'auto', width: 58, height: 58, borderRadius: 18 }}>
                    <Camera size={26} />
                  </div>
                  <h4>
                    {camStatus === 'loading'
                      ? 'Activation du miroir intelligent…'
                      : camStatus === 'error'
                      ? 'Caméra non accessible'
                      : 'Essayage avec votre caméra'}
                  </h4>
                  <p>
                    {camError ||
                      "Votre image reste 100 % sur votre appareil. Rien n'est envoyé ni enregistré sur nos serveurs."}
                  </p>
                  <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                    {camStatus !== 'loading' && (
                      <button type="button" className="btn btn--red btn--sm" onClick={startCamera}>
                        <RefreshCw size={15} /> Réessayer la caméra
                      </button>
                    )}
                    <button type="button" className="btn btn--light btn--sm" onClick={() => setMode('model')}>
                      Utiliser un modèle
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Glasses Overlay */}
            {(mode === 'model' || camStatus === 'live') && (
              <div className="viewer__glasses" ref={glassesRef} style={overlayStyle}>
                <FrameGraphic product={selectedProduct} />
              </div>
            )}

            {/* Bottom Controls */}
            <div className="viewer__bottom">
              {mode === 'model' ? (
                <div className="models" aria-label="Choisir un modèle de visage">
                  {MODELS.map((m, idx) => (
                    <button
                      key={m.id}
                      type="button"
                      className={idx === modelIdx ? 'is-active' : ''}
                      onClick={() => setModelIdx(idx)}
                      title={`Essayer sur ${m.name}`}
                    >
                      <img src={m.img} alt={m.name} />
                    </button>
                  ))}
                </div>
              ) : (
                <div className="live-dot">
                  <Sparkles size={14} /> Bougez la tête doucement
                </div>
              )}

              <button
                type="button"
                className="round-btn"
                onClick={takeSnapshot}
                title="Télécharger la photo d'essayage"
                aria-label="Télécharger la photo d'essayage"
              >
                <Download />
              </button>
            </div>
          </div>

          {/* Right: Frame Picker & Fit Controls */}
          <div>
            <div className="tryon__current">
              <div>
                <span className="pcard__brand">{selectedProduct.brand}</span>
                <h4>{selectedProduct.name}</h4>
                <small style={{ color: 'var(--muted)' }}>
                  Réf. {selectedProduct.ref} · {selectedProduct.shape} · {selectedProduct.material}
                </small>
              </div>
              <div className="price">{formatPrice(selectedProduct.price)}</div>
            </div>

            <div className="picker" aria-label="Sélectionner une monture à essayer">
              {PRODUCTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`pick ${p.id === selectedProduct.id ? 'is-active' : ''}`}
                  onClick={() => onSelectProduct(p)}
                >
                  <FrameGraphic product={p} />
                  <small>{p.brand}</small>
                </button>
              ))}
            </div>

            <label className="slider">
              <span>Ajuster la taille</span>
              <input
                type="range"
                min="0.85"
                max="1.18"
                step="0.01"
                value={scaleAdjust}
                onChange={(e) => setScaleAdjust(parseFloat(e.target.value))}
              />
              <span>{Math.round(scaleAdjust * 100)}%</span>
            </label>

            <div className="tryon__ctas">
              <a
                href={waLink(
                  `Bonjour Lunetterie Ivo, je viens d'essayer la monture ${selectedProduct.brand} "${selectedProduct.name}" (Réf. ${selectedProduct.ref}) sur votre site et je souhaite la commander.`
                )}
                target="_blank"
                rel="noreferrer"
                className="btn btn--wa"
              >
                <MessageCircle size={18} />
                Commander celle-ci sur WhatsApp
              </a>
              <button type="button" className="btn btn--ghost" onClick={takeSnapshot}>
                <Download size={18} />
                Capturer le rendu
              </button>
            </div>

            <div className="tryon__note">
              <ShieldCheck />
              <span>
                Astuce : passez ensuite en boutique à <strong>Douala (Akwa)</strong> ou <strong>Yaoundé (Elisa-Center)</strong> pour un réglage personnalisé et le montage de vos verres correcteurs.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
