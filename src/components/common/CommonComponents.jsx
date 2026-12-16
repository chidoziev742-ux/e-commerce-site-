import { useEffect, useLayoutEffect, useRef } from 'react'
import { X } from 'lucide-react'
import styles from './Common.module.css'

export function Container({ children, className = '', ...props }) {
  return <div className={`${styles.container} ${className}`} {...props}>{children}</div>
}

export function Button({ children, variant = 'primary', className = '', type = 'button', ...props }) {
  return <button type={type} className={`${styles.button} ${styles[variant]} ${className}`} {...props}>{children}</button>
}

export function IconButton({ label, children, className = '', ...props }) {
  return <button type="button" aria-label={label} title={label} className={`${styles.iconButton} ${className}`} {...props}>{children}</button>
}

export function Input({ label, id, helpText, error, as = 'input', className = '', ...props }) {
  const Component = as === 'textarea' ? 'textarea' : 'input'
  const helpId = helpText ? `${id}-help` : undefined
  const errorId = error ? `${id}-error` : undefined
  return (
    <div className={styles.field}>
      {label && <label className={styles.label} htmlFor={id}>{label}</label>}
      <Component id={id} className={`${styles.control} ${className}`} aria-invalid={Boolean(error)} aria-describedby={[helpId, errorId].filter(Boolean).join(' ') || undefined} {...props} />
      {helpText && <span className={styles.help} id={helpId}>{helpText}</span>}
      {error && <span className={styles.errorText} id={errorId}>{error}</span>}
    </div>
  )
}

export const Textarea = (props) => <Input {...props} as="textarea" />

export function Select({ label, id, options = [], error, helpText, ...props }) {
  return (
    <div className={styles.field}>
      {label && <label className={styles.label} htmlFor={id}>{label}</label>}
      <select id={id} className={styles.control} aria-invalid={Boolean(error)} aria-describedby={helpText ? `${id}-help` : undefined} {...props}>
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
      {helpText && <span className={styles.help} id={`${id}-help`}>{helpText}</span>}
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  )
}

export function Checkbox({ label, ...props }) {
  return <label className={styles.choice}><input type="checkbox" {...props} /><span>{label}</span></label>
}

export function Radio({ label, ...props }) {
  return <label className={styles.choice}><input type="radio" {...props} /><span>{label}</span></label>
}

export function Badge({ children, tone = 'neutral', className = '' }) {
  return <span className={`${styles.badge} ${styles[tone]} ${className}`}>{children}</span>
}

export function Card({ children, padding = true, className = '', ...props }) {
  return <div className={`${styles.card} ${padding ? styles.cardPadding : ''} ${className}`} {...props}>{children}</div>
}

export function Modal({ open, title, onClose, children, footer }) {
  const dialogRef = useRef(null)
  useEffect(() => {
    if (!open) return undefined
    const previous = document.activeElement
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose?.()
      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = dialogRef.current.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    dialogRef.current?.querySelector('button')?.focus()
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previous?.focus?.()
    }
  }, [open, onClose])
  if (!open) return null
  return (
    <div className={styles.overlay} role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose?.()}>
      <section ref={dialogRef} className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <header className={styles.modalHeader}>
          <h2 id="modal-title">{title}</h2>
          <IconButton label="Close dialog" onClick={onClose}><X size={20} /></IconButton>
        </header>
        <div className={styles.modalBody}>{children}</div>
        {footer && <footer className={styles.modalFooter}>{footer}</footer>}
      </section>
    </div>
  )
}

export function Drawer({ open, title, onClose, children }) {
  const panel = useRef(null)
  useLayoutEffect(() => {
    if (!open) return
    const dialog = panel.current
    const trigger = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      trigger?.focus()
    }
  }, [open])
  if (!open) return null
  return (
    <dialog ref={panel} aria-label={title} onCancel={onClose} className={styles.drawerOverlay} style={{ width: "100%", height: "100%", maxWidth: "none", maxHeight: "none", border: 0, padding: 0 }} onMouseDown={(event) => event.target === event.currentTarget && onClose?.()}>
      <aside className={styles.drawer}>
        <header className={styles.modalHeader}><h2>{title}</h2><IconButton label="Close drawer" onClick={onClose}><X size={20} /></IconButton></header>
        <div className={styles.modalBody}>{children}</div>
      </aside>
    </dialog>
  )
}

export function Toast({ open, message, tone = 'neutral', onClose }) {
  if (!open) return null
  return (
    <div className={styles.toastRegion} role="status" aria-live="polite">
      <div className={styles.toast}><Badge tone={tone}>{message}</Badge><IconButton label="Dismiss notification" onClick={onClose}><X size={18} /></IconButton></div>
    </div>
  )
}

export function LoadingSpinner({ label = 'Loading' }) {
  return <span className={styles.spinner} role="status" aria-label={label} />
}

export function Skeleton({ height = 96, width = '100%' }) {
  return <span className={styles.skeleton} style={{ display: 'block', height, width }} aria-hidden="true" />
}

export function EmptyState({ title, description, action }) {
  return <div className={styles.state} role="status"><div><h2>{title}</h2><p>{description}</p>{action}</div></div>
}

export function ErrorState({ title = 'Something went wrong', description, action }) {
  return <div className={styles.state} role="alert"><div><h2>{title}</h2><p>{description}</p>{action}</div></div>
}

export function Pagination({ page = 1, totalPages = 1, onChange }) {
  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <IconButton label="Previous page" disabled={page <= 1} onClick={() => onChange?.(page - 1)}>‹</IconButton>
      <span aria-current="page">Page {page} of {totalPages}</span>
      <IconButton label="Next page" disabled={page >= totalPages} onClick={() => onChange?.(page + 1)}>›</IconButton>
    </nav>
  )
}

export function Breadcrumb({ items = [], className = '' }) {
  return <nav className={`${styles.breadcrumb} ${className}`} aria-label="Breadcrumb"><ol>{items.map((item, index) => <li key={`${item.label}-${index}`} aria-current={index === items.length - 1 ? 'page' : undefined}>{item.href ? <a href={item.href}>{item.label}</a> : item.label}</li>)}</ol></nav>
}

export function SectionHeading({ eyebrow, title, action }) {
  return <header className={styles.sectionHeading}><div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2></div>{action}</header>
}

export function PriceDisplay({ price, previousPrice, currency = 'NGN' }) {
  const format = (value) => new Intl.NumberFormat('en-NG', { style: 'currency', currency }).format(value)
  return <span className={styles.price}><strong>{format(price)}</strong>{previousPrice && <del className={styles.pricePrevious}>{format(previousPrice)}</del>}</span>
}

export function RatingDisplay({ value = 0, count }) {
  return <span className={styles.rating} aria-label={`Rated ${value} out of 5${count != null ? ` from ${count} reviews` : ''}`}><span aria-hidden="true">★</span><span>{value.toFixed(1)}{count != null ? ` (${count})` : ''}</span></span>
}

export function QuantitySelector({ value = 1, min = 1, max = 99, onChange }) {
  return (
    <div className={styles.quantity} aria-label="Quantity selector">
      <button type="button" aria-label="Decrease quantity" disabled={value <= min} onClick={() => onChange?.(Math.max(min, value - 1))}>−</button>
      <output aria-live="polite">{value}</output>
      <button type="button" aria-label="Increase quantity" disabled={value >= max} onClick={() => onChange?.(Math.min(max, value + 1))}>+</button>
    </div>
  )
}

export function ConfirmationDialog({ open, title, message, confirmLabel = 'Confirm', onConfirm, onClose }) {
  return <Modal open={open} title={title} onClose={onClose} footer={<><Button variant="secondary" onClick={onClose}>Cancel</Button><Button variant="danger" onClick={onConfirm}>{confirmLabel}</Button></>}><p>{message}</p></Modal>
}
