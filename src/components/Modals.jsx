import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Search, Heart, MessageCircle, ArrowRight } from 'lucide-react'
import { PRODUCTS, formatPrice, waLink } from '../data'

export function SearchDrawer({ open, onClose }) {
  const [query, setQuery] = useState('')
  const results = PRODUCTS.filter((p) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      p.brand.toLowerCase().includes(q) ||
      p.name.toLowerCase().includes(q) ||
      p.shape.toLowerCase().includes(q) ||
      p.ref.toLowerCase().includes(q)
    )
  })

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.aside
            className="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer__head">
              <div>
                <span className="eyebrow">
                  <span className="dot" /> Catalogue
                </span>
                <h3>Rechercher une monture</h3>
              </div>
              <button type="button" className="icon-btn" onClick={onClose} aria-label="Fermer">
                <X />
              </button>
            </div>

            <div className="drawer__search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Tom Ford, Dior, Aviateur, Écaille..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
              />
            </div>

            <div className="drawer__list">
              {results.map((p) => (
                <div key={p.id} className="drawer__item">
                  <img src={p.packshot || p.photo} alt={p.name} />
                  <div>
                    <small>{p.brand}</small>
                    <b>{p.name}</b>
                    <span>{formatPrice(p.price)}</span>
                  </div>
                  <div className="drawer__item-actions">
                    <a
                      href={waLink(`Bonjour Lunetterie Ivo, je m'intéresse à la ${p.brand} "${p.name}" (${p.ref}).`)}
                      target="_blank"
                      rel="noreferrer"
                      className="wa-mini"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}
              {results.length === 0 && (
                <p className="drawer__empty">Aucune monture trouvée pour « {query} ».</p>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function FavDrawer({ open, onClose, favIds, onToggleFav }) {
  const items = PRODUCTS.filter((p) => favIds.includes(p.id))
  const total = items.reduce((acc, p) => acc + p.price, 0)
  const summaryText = items
    .map((p) => `• ${p.brand} ${p.name} (${p.ref}) — ${formatPrice(p.price)}`)
    .join('\n')

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.aside
            className="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer__head">
              <div>
                <span className="eyebrow">
                  <span className="dot" /> Sélection ({items.length})
                </span>
                <h3>Mes coups de cœur</h3>
              </div>
              <button type="button" className="icon-btn" onClick={onClose} aria-label="Fermer">
                <X />
              </button>
            </div>

            <div className="drawer__list">
              {items.map((p) => (
                <div key={p.id} className="drawer__item drawer__item--selection">
                  <img src={p.packshot || p.photo} alt={p.name} />
                  <div>
                    <small>{p.brand}</small>
                    <b>{p.name}</b>
                    <span>{formatPrice(p.price)}</span>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => onToggleFav(p.id)}
                    title="Retirer des favoris"
                    aria-label={`Retirer ${p.name}`}
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
              {items.length === 0 && (
                <div className="drawer__empty">
                  <Heart size={32} style={{ color: 'var(--red)', marginBottom: 10 }} />
                  <p>Vous n'avez pas encore enregistré de monture.</p>
                  <a href="#catalogue" className="link-arrow" onClick={onClose}>
                    Découvrir le catalogue <ArrowRight />
                  </a>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="drawer__foot">
                <div className="drawer__total">
                  <span>Estimation sélection</span>
                  <strong>{formatPrice(total)}</strong>
                </div>
                <a
                  href={waLink(
                    `Bonjour Lunetterie Ivo, voici ma sélection de montures sur votre site :\n${summaryText}\nMerci de me confirmer la disponibilité en boutique.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--wa"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <MessageCircle size={18} />
                  Envoyer ma sélection sur WhatsApp
                </a>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
