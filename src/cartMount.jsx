import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { cart, useCart } from './cartStore.js'
import './cart.css'

const N = '\u20A6'
const money = (n) => N + Number(n).toLocaleString('en-NG')

let PHONE = ''
let SHOP = 'the shop'

function findPhone() {
  const a = document.querySelector('a[href*="wa.me/"]')
  if (!a) return PHONE
  const m = a.getAttribute('href').match(/wa\.me\/([^?]+)/)
  if (m) PHONE = m[1]
  return PHONE
}

function parseOrderLink(a) {
  try {
    const u = new URL(a.href)
    const text = u.searchParams.get('text') || ''
    const m = text.match(/^Hello (.+?), I want to order: (.+?) \(\u20A6([\d,]+)\)(?:, size ([^.]+))?\.$/)
    if (!m) return null
    SHOP = m[1]
    PHONE = u.pathname.replace('/', '') || PHONE
    return { name: m[2], price: Number(m[3].replace(/,/g, '')), size: m[4] || '' }
  } catch (e) { return null }
}

function relabel() {
  document.querySelectorAll('a[href*="want%20to%20order%3A"]').forEach((a) => {
    if (a.textContent.trim() === 'Order on WhatsApp') a.textContent = 'Add to cart'
  })
}

if (!window.__cbeCartReady) {
  window.__cbeCartReady = true
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href*="wa.me"]')
    if (!a) return
    const info = parseOrderLink(a)
    if (!info) return
    e.preventDefault()
    e.stopPropagation()
    const box = a.closest('.detail') || a.closest('.card') || a.parentElement
    const img = box && (box.querySelector('.d-main img') || box.querySelector('img'))
    cart.add({ ...info, img: img ? img.getAttribute('src') : '' })
  }, true)
  let queued = false
  new MutationObserver(() => {
    if (queued) return
    queued = true
    requestAnimationFrame(() => { queued = false; relabel() })
  }).observe(document.documentElement, { childList: true, subtree: true })
  relabel()
}

function Bag() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 7h12l1 13H5L6 7z" /><path d="M9 7a3 3 0 0 1 6 0" />
    </svg>
  )
}

const EMPTY = { name: '', phone: '', address: '', city: '', note: '' }

function CartUI() {
  const { items, open, last } = useCart()
  const [step, setStep] = useState('cart')
  const [f, setF] = useState(EMPTY)
  const [err, setErr] = useState('')
  const [toast, setToast] = useState(false)

  const count = items.reduce((s, x) => s + x.qty, 0)
  const total = items.reduce((s, x) => s + x.qty * x.price, 0)

  useEffect(() => {
    if (!last) return
    setToast(true)
    const t = setTimeout(() => setToast(false), 2600)
    return () => clearTimeout(t)
  }, [last])

  useEffect(() => {
    if (!open) return
    const k = (e) => e.key === 'Escape' && cart.open(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open])

  useEffect(() => { if (!open) setStep('cart') }, [open])

  const upd = (k) => (e) => setF({ ...f, [k]: e.target.value })

  function place() {
    const digits = f.phone.replace(/\D/g, '')
    if (f.name.trim().length < 2) return setErr('Please enter your name.')
    if (digits.length < 10) return setErr('Please enter a valid phone number.')
    if (f.address.trim().length < 5) return setErr('Please enter your delivery address.')
    if (f.city.trim().length < 2) return setErr('Please enter your city or state.')
    setErr('')
    const lines = items.map((x, i) =>
      (i + 1) + '. ' + x.name + (x.size ? ' (size ' + x.size + ')' : '') + ' x' + x.qty + ' - ' + money(x.price * x.qty))
    const msg = [
      'Hello ' + SHOP + ', I want to place an order:', '',
      ...lines, '',
      'Total: ' + money(total), '',
      'Name: ' + f.name.trim(),
      'Phone: ' + f.phone.trim(),
      'Address: ' + f.address.trim(),
      'City/State: ' + f.city.trim(),
      f.note.trim() ? 'Note: ' + f.note.trim() : '',
    ].filter((l, i, arr) => !(l === '' && arr[i - 1] === '')).join('\n')
    window.open('https://wa.me/' + findPhone() + '?text=' + encodeURIComponent(msg), '_blank')
    setStep('done')
  }

  return (
    <>
      <button className="cbe-fab" onClick={() => { findPhone(); cart.open(true) }} aria-label={'Open cart, ' + count + ' items'}>
        <Bag />
        {count > 0 && <span className="cbe-badge">{count}</span>}
      </button>

      {toast && !open && (
        <div className="cbe-toast" role="status">
          <span>Added to cart</span>
          <button onClick={() => { setToast(false); cart.open(true) }}>View cart</button>
        </div>
      )}

      {open && (
        <div className="cbe-wrap">
          <div className="cbe-back" onClick={() => cart.open(false)} />
          <aside className="cbe-panel" role="dialog" aria-label="Your cart">
            <header className="cbe-head">
              <h3>{step === 'form' ? 'Delivery details' : step === 'done' ? 'Almost done' : 'Your cart'}</h3>
              <button className="cbe-x" onClick={() => cart.open(false)} aria-label="Close cart">&times;</button>
            </header>

            {step === 'cart' && (
              <>
                <div className="cbe-body">
                  {items.length === 0 && (
                    <div className="cbe-empty">
                      <Bag />
                      <p>Your cart is empty.</p>
                      <button className="cbe-ghost" onClick={() => cart.open(false)}>Start shopping</button>
                    </div>
                  )}
                  {items.map((x) => (
                    <div className="cbe-item" key={x.key}>
                      <div className="cbe-pic">{x.img ? <img src={x.img} alt="" /> : null}</div>
                      <div className="cbe-info">
                        <strong>{x.name}</strong>
                        <span className="cbe-sub">{x.size ? 'Size ' + x.size : 'One size'}</span>
                        <div className="cbe-qty">
                          <button onClick={() => cart.setQty(x.key, x.qty - 1)} aria-label="Less">&minus;</button>
                          <b>{x.qty}</b>
                          <button onClick={() => cart.setQty(x.key, x.qty + 1)} aria-label="More">+</button>
                        </div>
                      </div>
                      <div className="cbe-right">
                        <strong>{money(x.price * x.qty)}</strong>
                        <button className="cbe-rm" onClick={() => cart.remove(x.key)}>Remove</button>
                      </div>
                    </div>
                  ))}
                </div>
                {items.length > 0 && (
                  <footer className="cbe-foot">
                    <div className="cbe-total"><span>Total</span><strong>{money(total)}</strong></div>
                    <p className="cbe-note">Delivery fee is confirmed on WhatsApp.</p>
                    <button className="cbe-main" onClick={() => setStep('form')}>Place order</button>
                    <button className="cbe-ghost" onClick={() => cart.open(false)}>Continue shopping</button>
                  </footer>
                )}
              </>
            )}

            {step === 'form' && (
              <>
                <div className="cbe-body">
                  <label>Full name<input value={f.name} onChange={upd('name')} autoComplete="name" /></label>
                  <label>Phone number<input value={f.phone} onChange={upd('phone')} inputMode="tel" autoComplete="tel" placeholder="080..." /></label>
                  <label>Delivery address<input value={f.address} onChange={upd('address')} autoComplete="street-address" /></label>
                  <label>City / State<input value={f.city} onChange={upd('city')} /></label>
                  <label>Note (optional)<textarea rows="2" value={f.note} onChange={upd('note')} /></label>
                  {err && <p className="cbe-err" role="alert">{err}</p>}
                </div>
                <footer className="cbe-foot">
                  <div className="cbe-total"><span>{count} item{count > 1 ? 's' : ''}</span><strong>{money(total)}</strong></div>
                  <button className="cbe-main cbe-wa" onClick={place}>Send order on WhatsApp</button>
                  <button className="cbe-ghost" onClick={() => setStep('cart')}>&larr; Back to cart</button>
                </footer>
              </>
            )}

            {step === 'done' && (
              <div className="cbe-body cbe-doneBox">
                <div className="cbe-tick">&#10003;</div>
                <h4>Your order is ready in WhatsApp</h4>
                <p>Tap <b>Send</b> in WhatsApp to finish. We will reply to confirm the price, delivery and payment.</p>
                <button className="cbe-main" onClick={() => { cart.clear(); setF(EMPTY); setStep('cart'); cart.open(false) }}>Done</button>
                <button className="cbe-ghost" onClick={() => setStep('form')}>Open WhatsApp again</button>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  )
}

function mount() {
  if (document.getElementById('cbe-cart-root')) return
  const el = document.createElement('div')
  el.id = 'cbe-cart-root'
  document.body.appendChild(el)
  createRoot(el).render(<CartUI />)
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount)
else mount()