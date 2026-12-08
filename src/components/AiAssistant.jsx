import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, Send, Sparkles, X } from 'lucide-react'
import { CONTACT, waLink } from '../data'

const QUICK_QUESTIONS = [
  'Où se trouvent vos boutiques ?',
  'Faites-vous des examens de vue ?',
  'Quels sont vos tarifs grossistes ?',
  'Comment commander une monture ?',
]

const getReply = (q) => {
  const s = q.toLowerCase()
  if (s.includes('boutique') || s.includes('douala') || s.includes('yaound') || s.includes('adresse') || s.includes('où')) {
    return 'Nous avons 2 boutiques : à Douala (Akwa, Boulevard de la Liberté) et à Yaoundé (Elisa-Center). Ouvertes du lundi au samedi de 8h30 à 19h.'
  }
  if (s.includes('examen') || s.includes('vue') || s.includes('ordonnance') || s.includes('verre')) {
    return 'Oui ! Nos opticiens réalisent votre examen de vue sur place et montent des verres unifocaux, progressifs, antireflets, photochromiques ou anti-lumière bleue.'
  }
  if (s.includes('gros') || s.includes('revendeur') || s.includes('tarif') || s.includes('prix')) {
    return 'Nous proposons des montures de créateurs à partir de 95 000 FCFA au détail, ainsi que des grilles tarifaires dégressives pour les opticiens et revendeurs (CEMAC).'
  }
  return `Vous pouvez essayer nos montures en cliquant sur « Try » ou nous écrire directement sur WhatsApp au ${CONTACT.whatsappLabel} pour réserver votre paire.`
}

export default function AiAssistant() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      from: 'ai',
      text: 'Bonjour ! Je suis l’assistant Lunetterie Ivo. Posez-moi vos questions sur nos montures, nos examens de vue ou nos boutiques.',
    },
  ])

  const send = (text) => {
    const q = text.trim()
    if (!q) return
    setMessages((prev) => [...prev, { from: 'user', text: q }, { from: 'ai', text: getReply(q) }])
    setInput('')
  }

  return (
    <>
      <button
        type="button"
        className="ai-fab"
        onClick={() => setOpen((v) => !v)}
        aria-label="Poser une question à l'assistant IA"
      >
        <MessageCircle size={22} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="ai-panel"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.22 }}
          >
            <div className="ai-panel__head">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div className="ai-panel__badge"><Sparkles size={16} /></div>
                <div>
                  <b>Assistant Optique Ivo</b>
                  <small>Réponse instantanée</small>
                </div>
              </div>
              <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Fermer">
                <X size={18} />
              </button>
            </div>

            <div className="ai-panel__body">
              {messages.map((m, i) => (
                <div key={i} className={`ai-msg ${m.from === 'user' ? 'ai-msg--user' : ''}`}>
                  {m.text}
                </div>
              ))}
              <div className="ai-chips">
                {QUICK_QUESTIONS.map((q) => (
                  <button key={q} type="button" onClick={() => send(q)}>
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <form
              className="ai-panel__foot"
              onSubmit={(e) => {
                e.preventDefault()
                send(input)
              }}
            >
              <input
                type="text"
                placeholder="Posez votre question..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button type="submit" aria-label="Envoyer">
                <Send size={16} />
              </button>
            </form>

            <div className="ai-panel__wa">
              Besoin d’un conseiller ?{' '}
              <a href={waLink('Bonjour Lunetterie Ivo, j’ai une question.')} target="_blank" rel="noreferrer">
                Discuter sur WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
