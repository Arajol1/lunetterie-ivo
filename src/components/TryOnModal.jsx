import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import TryOnSection from './TryOnSection'

export default function TryOnModal({ open, onClose, selectedProduct, onSelectProduct }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="tryon-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="tryon-modal"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="tryon-modal__close"
              onClick={onClose}
              aria-label="Fermer l'essayage virtuel"
            >
              <X size={20} />
            </button>
            <TryOnSection selectedProduct={selectedProduct} onSelectProduct={onSelectProduct} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
