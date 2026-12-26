import { useState, useEffect } from 'react'

// Change this to the shop's WhatsApp number (country code, no + or spaces)
const WHATSAPP = '234XXXXXXXXXX'
const SHOP = 'Amara Atelier'

// Add a photo by putting it in the public folder and setting img: '/dress1.jpg'
const PRODUCTS = [
  { id: 1, img: '/products/ankara-wrap-dress/1.jpeg', imgs: ['/products/ankara-wrap-dress/1.jpeg', '/products/ankara-wrap-dress/2.jpeg', '/products/ankara-wrap-dress/3.jpeg', '/products/ankara-wrap-dress/4.jpeg'], name: 'Burgundy Evening Gown', cat: 'Dresses', price: 45000, tag: 'New', shape: 'dress', bg: '#f3dccd', fill: '#c0562f' },
  { id: 2, img: '/products/satin-midi-dress/1.jpeg', imgs: ['/products/satin-midi-dress/1.jpeg', '/products/satin-midi-dress/2.jpeg', '/products/satin-midi-dress/3.jpeg', '/products/satin-midi-dress/4.jpeg'], name: 'Satin Midi Dress', cat: 'Dresses', price: 32500, shape: 'dress', bg: '#dfe6dc', fill: '#2f5d50' },
  { id: 3, img: '/products/linen-two-piece-set/1.jpeg', imgs: ['/products/linen-two-piece-set/1.jpeg', '/products/linen-two-piece-set/2.jpeg', '/products/linen-two-piece-set/3.jpeg', '/products/linen-two-piece-set/4.jpeg'], name: 'Linen Two-Piece Set', cat: 'Sets', price: 38000, tag: 'Best seller', shape: 'set', bg: '#ece3d3', fill: '#a8834f' },
  { id: 4, img: '/products/ankara-coord-set/1.jpeg', imgs: ['/products/ankara-coord-set/1.jpeg', '/products/ankara-coord-set/2.jpeg', '/products/ankara-coord-set/3.jpeg', '/products/ankara-coord-set/4.jpeg'], name: 'Ankara Co-ord Set', cat: 'Sets', price: 35000, shape: 'set', bg: '#f5e2b8', fill: '#1f4f9c' },
  { id: 5, img: '/products/ruffle-top/1.jpeg', imgs: ['/products/ruffle-top/1.jpeg', '/products/ruffle-top/2.jpeg', '/products/ruffle-top/3.jpeg', '/products/ruffle-top/4.jpeg'], name: 'Ruffle Top', cat: 'Tops', price: 16500, tag: 'New', shape: 'top', bg: '#e9dcec', fill: '#7a3b86' },
  { id: 6, img: '/products/corset-top/1.jpeg', imgs: ['/products/corset-top/1.jpeg', '/products/corset-top/2.jpeg', '/products/corset-top/3.jpeg', '/products/corset-top/4.jpeg'], name: 'Corset Top', cat: 'Tops', price: 14000, shape: 'top', bg: '#f1d9d9', fill: '#8c2f3b' },
  { id: 7, img: '/products/mini-handbag/1.jpeg', imgs: ['/products/mini-handbag/1.jpeg', '/products/mini-handbag/2.jpeg', '/products/mini-handbag/3.jpeg', '/products/mini-handbag/4.jpeg'], name: 'Mini Handbag', cat: 'Bags', price: 22000, shape: 'bag', bg: '#dde5ee', fill: '#26384f' },
  { id: 8, img: '/products/leather-tote-bag/1.jpeg', imgs: ['/products/leather-tote-bag/1.jpeg', '/products/leather-tote-bag/2.jpeg', '/products/leather-tote-bag/3.jpeg', '/products/leather-tote-bag/4.jpeg'], name: 'Leather Tote Bag', cat: 'Bags', price: 26500, shape: 'bag', bg: '#efe4d6', fill: '#5a3a28' },
]
const CATS = ['All', 'Dresses', 'Sets', 'Tops', 'Bags']
const SIZES = ['S', 'M', 'L', 'XL']
const naira = (n) => '₦' + n.toLocaleString('en-NG')
const wa = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`

function Art({ shape, fill }) {
  return (
    <svg viewBox="0 0 100 120" className="art" aria-hidden="true">
      {shape === 'dress' && <path d="M38 12 L44 12 L50 30 L56 12 L62 12 L66 40 L60 48 L78 112 L22 112 L40 48 L34 40 Z" fill={fill} />}
      {shape === 'set' && (
        <g fill={fill}>
          <path d="M30 12 L70 12 L76 40 L64 44 L64 56 L36 56 L36 44 L24 40 Z" />
          <path d="M36 62 L64 62 L78 112 L22 112 Z" opacity=".85" />
        </g>
      )}
      {shape === 'top' && <path d="M28 14 L42 10 Q50 22 58 10 L72 14 L86 42 L73 48 L68 38 L68 108 L32 108 L32 38 L27 48 L14 42 Z" fill={fill} />}
      {shape === 'bag' && (
        <g>
          <path d="M36 52 Q36 26 50 26 Q64 26 64 52" fill="none" stroke={fill} strokeWidth="5" strokeLinecap="round" />
          <rect x="24" y="50" width="52" height="46" rx="9" fill={fill} />
        </g>
      )}
    </svg>
  )
}

function Card({ p, onOpen }) {
  const [size, setSize] = useState('M')
  const isBag = p.shape === 'bag'
  const msg = `Hello ${SHOP}, I want to order: ${p.name} (${naira(p.price)})${isBag ? '' : ', size ' + size}.`
  return (
    <article className="card">
      <div className="pic click" style={{ background: p.bg }} onClick={() => onOpen(p)}>
        {p.tag && <span className="badge">{p.tag}</span>}
        {p.img ? <img src={p.img} alt={p.name} loading="lazy" /> : <Art shape={p.shape} fill={p.fill} />}
      </div>
      <div className="info">
        <div className="row">
          <h3 className="lnk" onClick={() => onOpen(p)}>{p.name}</h3>
          <strong>{naira(p.price)}</strong>
        </div>
        <p className="cat">{p.cat}</p>
        {isBag ? (
          <p className="one">One size</p>
        ) : (
          <div className="sizes">
            {SIZES.map((s) => (
              <button key={s} className={s === size ? 'on' : ''} onClick={() => setSize(s)} aria-pressed={s === size}>{s}</button>
            ))}
          </div>
        )}
        <a className="wa" href={wa(msg)} target="_blank" rel="noreferrer">Order on WhatsApp</a>
      </div>
    </article>
  )
}

const DESC = {
  Dresses: 'A soft, flattering dress for dinners, church, weddings and weekends.',
  Sets: 'Two pieces made to be worn together. Easy to dress up or down.',
  Tops: 'A stylish top that goes with jeans, skirts and trousers.',
  Bags: 'A well-made bag with space for your phone, wallet and daily things.',
}

function Detail({ p, onClose, onPick }) {
  const photos = p.imgs ? p.imgs : p.img ? [p.img] : []
  const [i, setI] = useState(0)
  const [size, setSize] = useState('M')
  const isBag = p.shape === 'bag'
  const msg = `Hello ${SHOP}, I want to order: ${p.name} (${naira(p.price)})${isBag ? '' : ', size ' + size}.`
  const more = PRODUCTS.filter((x) => x.id !== p.id).slice(0, 4)
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <div className="detail" role="dialog" aria-label={p.name}>
      <div className="d-top">
        <button className="d-back" onClick={onClose}>&larr; Back</button>
        <strong className="d-shop">{SHOP}</strong>
      </div>
      <div className="d-wrap">
        <div className="d-gal">
          <div className="d-main" style={{ background: p.bg }}>
            {photos.length ? <img src={photos[i]} alt={p.name} /> : <Art shape={p.shape} fill={p.fill} />}
          </div>
          {photos.length > 1 && (
            <div className="d-thumbs">
              {photos.map((src, n) => (
                <button key={src} className={n === i ? 'on' : ''} onClick={() => setI(n)} aria-label={'Photo ' + (n + 1)}>
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="d-info">
          <p className="cat">{p.cat}</p>
          <h2>{p.name}</h2>
          <strong className="d-price">{naira(p.price)}</strong>
          <p className="d-desc">{DESC[p.cat]}</p>
          {isBag ? (
            <p className="one">One size</p>
          ) : (
            <>
              <p className="d-label">Choose your size</p>
              <div className="sizes d-sizes">
                {SIZES.map((s) => (
                  <button key={s} className={s === size ? 'on' : ''} onClick={() => setSize(s)} aria-pressed={s === size}>{s}</button>
                ))}
              </div>
            </>
          )}
          <a className="wa d-order" href={wa(msg)} target="_blank" rel="noreferrer">Order on WhatsApp</a>
          <ul className="d-points">
            <li>Delivery nationwide</li>
            <li>Confirm price and payment on WhatsApp</li>
          </ul>
        </div>
      </div>
      <div className="d-more">
        <h3>You may also like</h3>
        <div className="d-row">
          {more.map((x) => (
            <button key={x.id} className="d-mini" onClick={() => onPick(x)}>
              <span className="d-mini-pic" style={{ background: x.bg }}>
                {x.img || (x.imgs && x.imgs[0]) ? <img src={x.img || x.imgs[0]} alt="" /> : <Art shape={x.shape} fill={x.fill} />}
              </span>
              <span className="d-mini-name">{x.name}</span>
              <span className="d-mini-price">{naira(x.price)}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
export default function App() {
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(false)
  const [view, setView] = useState(null)
  const list = cat === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat)
  useEffect(() => {
    const els = document.querySelectorAll('.card:not(.in), .steps > div:not(.in), .capsule:not(.in), .cats button:not(.in)')
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in')
          io.unobserve(e.target)
        }
      })
    }, { threshold: 0.12 })
    els.forEach((el) => { el.classList.add('rv'); io.observe(el) })
    return () => io.disconnect()
  }, [cat])
  const go = (c) => {
    setCat(c)
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <>
      <div className="bar">New styles every week · Order in minutes on WhatsApp</div>
      <header className="head">
        <a href="#top" className="logo">{SHOP}</a>
        <nav className={open ? 'nav open' : 'nav'} onClick={() => setOpen(false)}>
          <a href="#shop">Shop</a>
          <a href="#sets">Sets</a>
          <a href="#how">How to order</a>
          <a className="wa small" href={wa(`Hello ${SHOP}, I have a question.`)} target="_blank" rel="noreferrer">WhatsApp us</a>
        </nav>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">{open ? '✕' : '☰'}</button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <p className="eyebrow">Port Harcourt · Delivery nationwide</p>
            <h1>Dressed for every occasion.</h1>
            <p className="lead">Dresses, sets and bags picked with love. Choose your size, tap order, and we confirm on WhatsApp.</p>
            <div className="btns">
              <a className="btn dark" href="#shop">Shop new in</a>
              <a className="btn line" href="#how">How to order</a>
            </div>
          </div>
          <div className="hero-art">
            <div className="b b1"><img src="/products/hero1.jpeg" alt="Dress" /></div>
            <div className="b b3"><img src="/products/hero3.jpeg" alt="Bag" /></div>
          </div>
        </section>

        <section className="cats">
          {CATS.slice(1).map((c) => (
            <button key={c} onClick={() => go(c)}>{c}<span>→</span></button>
          ))}
        </section>

        <section id="shop" className="shop">
          <div className="title">
            <h2>Shop the collection</h2>
            <div className="pills">
              {CATS.map((c) => (
                <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>
              ))}
            </div>
          </div>
          <div className="grid">{list.map((p) => <Card key={p.id} p={p} onOpen={setView} />)}</div>
        </section>

        <section id="sets" className="capsule">
          <div>
            <p className="eyebrow">Complete the look</p>
            <h2>The Weekend Capsule</h2>
            <p>One set, one top and one bag that all go together. Tell us your size and we put it together for you.</p>
          </div>
          <a className="btn light" href={wa(`Hello ${SHOP}, I want the Weekend Capsule.`)} target="_blank" rel="noreferrer">Ask for the capsule</a>
        </section>

        <section id="how" className="how">
          <h2>How to order</h2>
          <div className="steps">
            <div><b>1</b><h3>Pick your style</h3><p>Choose a piece and your size.</p></div>
            <div><b>2</b><h3>Tap order</h3><p>WhatsApp opens with your order already typed.</p></div>
            <div><b>3</b><h3>Pay and receive</h3><p>We confirm the price, delivery and payment with you.</p></div>
          </div>
        </section>
      </main>

      {view && <Detail key={view.id} p={view} onClose={() => setView(null)} onPick={setView} />}
      <footer className="foot">
        <strong>{SHOP}</strong>
        <span>Demo store by CodeByEmmanuel · not a real shop</span>
      </footer>
    </>
  )
}