import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useSearchParams } from 'react-router-dom'
import {
  Bean, ChevronRight, ImageOff, Mail, MapPin,
  Menu, Mountain, Search, Wheat, X,
} from 'lucide-react'
import '@fontsource-variable/cormorant-garamond/wght.css'
import '@fontsource-variable/dm-sans/wght.css'
import './styles.css'
import { categories, categoryNames, contact, contactTarget, products, sources, stores, storesNote } from './data.js'

const brand = 'Chocolate Peruano Ancestral'
const navigation = [
  { label: 'Inicio', to: '/' },
  { label: 'Variedades', to: '/productos' },
  { label: 'Nuestra historia', to: '/#historia' },
  { label: 'Dónde comprar', to: '/donde-comprar' },
  { label: 'Contacto', to: '/#contacto' },
]

function BrandLogo() {
  return (
    <Link to="/" className="brand" aria-label={brand + ' — Inicio'}>
      <img src="/images/brand/ancestral.webp" alt={brand} width="410" height="273" />
    </Link>
  )
}

function NavigationLinks() {
  const { hash, pathname } = useLocation()

  return navigation.map(({ label, to }) => to.includes('#')
    ? <Link key={to} to={to} aria-current={pathname === '/' && to === '/' + hash ? 'location' : undefined}>{label}</Link>
    : <NavLink key={to} to={to} end={to === '/'} className={to === '/' && hash ? 'home-with-hash' : undefined}>{label}</NavLink>)
}

function Header() {
  const { pathname, hash, key } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const toggle = useRef(null)

  useEffect(() => setMenuOpen(false), [pathname, hash, key])

  useEffect(() => {
    if (!menuOpen) return
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [menuOpen])

  return (
    <header className="site-header">
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <div className="container header-inner">
        <BrandLogo />
        <button
          ref={toggle} type="button" className="icon-button menu-toggle"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen} aria-controls="site-navigation" onClick={() => setMenuOpen(!menuOpen)}
        >{menuOpen ? <X /> : <Menu />}</button>
        <nav id="site-navigation" className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Navegación principal">
          <NavigationLinks />
          <Link className="button button-header mobile-action" to="/productos">Explorar variedades</Link>
        </nav>
        <Link className="button button-header desktop-action" to="/productos">Explorar variedades</Link>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <BrandLogo />
          <p>Chocolate peruano con identidad cusqueña.</p>
        </div>
        <nav aria-label="Navegación del pie de página"><NavigationLinks /></nav>
        <div className="socials">
          {contact.facebookUrl && <a href={contact.facebookUrl} aria-label="Ancestral en Facebook">Facebook</a>}
          {contact.instagramUrl && <a href={contact.instagramUrl} aria-label="Ancestral en Instagram">Instagram</a>}
        </div>
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} {brand}</small>
          <small>Propuesta de rediseño web por <a href="https://kafkatech.online/">Kafka Tech</a>.</small>
        </div>
      </div>
    </footer>
  )
}

function PageNavigation() {
  const { pathname, hash } = useLocation()

  const lastPath = useRef(pathname)

  useEffect(() => {
    const routeChanged = pathname !== lastPath.current
    lastPath.current = pathname
    const frame = requestAnimationFrame(() => {
      if (!hash) {
        window.scrollTo(0, 0)
        if (routeChanged) document.getElementById('contenido')?.focus({ preventScroll: true })
        return
      }
      const target = document.getElementById(hash.slice(1))
      target?.scrollIntoView()
      target?.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  useEffect(() => {
    const titles = { '/productos': 'Variedades', '/donde-comprar': 'Dónde comprar' }
    document.title = titles[pathname]
      ? titles[pathname] + ' | ' + brand
      : brand + ' | Chocolate y sabores del Perú'
  }, [pathname])

  return null
}

function Hero() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="section-label">Chocolate peruano · Cusco</div>
            <h1>Sabores que cuentan nuestra historia.</h1>
            <p className="hero-description">Descubre Chocolate Peruano Ancestral y una variedad de chocolates y derivados del cacao inspirados en los sabores del Perú.</p>
            <div className="actions">
              <Link className="button" to="/productos">Descubre nuestras variedades</Link>
              <Link className="button button-outline" to="/donde-comprar">Dónde comprar</Link>
            </div>
          </div>
          <figure className="hero-photo">
            <img
              src="/images/editorial/chocolate-cacao.webp"
              alt="Trozos de chocolate oscuro junto a mazorcas de cacao"
              width="1440" height="960" fetchPriority="high"
            />
            <figcaption>Imagen referencial</figcaption>
          </figure>
        </div>
      </section>
      <div className="woven-edge" aria-hidden="true" />
      <ul className="identity container" aria-label="Identidad Ancestral">
        <li><Mountain aria-hidden="true" /> Identidad cusqueña</li>
        <li><Wheat aria-hidden="true" /> Variedad de sabores</li>
        <li><Bean aria-hidden="true" /> Chocolates y derivados del cacao</li>
      </ul>
    </>
  )
}

function SectionHeading({ label, title, description }) {
  return (
    <div className="section-heading">
      {label && <p className="section-label">{label}</p>}
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function ProductImage({ product, eager = false }) {
  const [failed, setFailed] = useState(false)
  const hasImage = product.image && !failed

  return (
    <figure className={'product-image tint-' + product.category}>
      {hasImage ? (
        <>
          <img
            src={'/images/products/' + product.image + '.webp'}
            alt={product.alt} width="500" height="500" loading={eager ? 'eager' : 'lazy'}
            onError={() => setFailed(true)}
          />
          <figcaption>Imagen referencial</figcaption>
        </>
      ) : (
        <div className="image-placeholder">
          <ImageOff aria-hidden="true" size={27} strokeWidth={1.25} />
          <span>Foto del empaque pendiente</span>
        </div>
      )}
    </figure>
  )
}

function ProductGrid({ items, onSelect }) {
  return (
    <div className="product-grid">
      {items.map((product) => (
        <article key={product.id} className="product-card">
          <ProductImage product={product} />
          <div className="product-copy">
            <p>{categoryNames[product.category]}</p>
            <h3>{product.name}</h3>
            <button className="text-link" aria-label={'Ver variedad ' + product.name} type="button" onClick={(event) => onSelect(product, event.currentTarget)}>
              Ver variedad <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </article>
      ))}
    </div>
  )
}

function ProductDialog({ product, onClose }) {
  const dialog = useRef(null)
  const dismiss = useRef(null)

  useEffect(() => {
    const modal = dialog.current
    modal.showModal()
    dismiss.current.focus()
    document.body.classList.add('has-dialog')

    return () => {
      document.body.classList.remove('has-dialog')
      modal.close()
    }
  }, [])

  const target = contactTarget(product.name)

  return (
    <dialog
      ref={dialog} className="product-dialog" aria-labelledby="product-title"
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
    >
      <div className="dialog-grid">
        <button ref={dismiss} type="button" className="icon-button dialog-close" aria-label="Cerrar detalle" onClick={onClose}><X size={22} /></button>
        <ProductImage product={product} eager />
        <div className="dialog-copy">
          <p className="section-label">{categoryNames[product.category]}</p>
          <h2 id="product-title">{product.name}</h2>
          {product.shortDescription && <p>{product.shortDescription}</p>}
          {(product.presentation || product.cocoaPercentage || product.ingredients) && (
            <dl>
              {product.presentation && <><dt>Presentación</dt><dd>{product.presentation}</dd></>}
              {product.cocoaPercentage && <><dt>Porcentaje de cacao</dt><dd>{product.cocoaPercentage}</dd></>}
              {product.ingredients && <><dt>Ingredientes</dt><dd>{product.ingredients}</dd></>}
            </dl>
          )}
          <p>Consulta con la marca para conocer los detalles y la disponibilidad de esta variedad.</p>
          <div className="actions">
            {target.startsWith('https:')
              ? <a className="button" href={target}>Consultar esta variedad</a>
              : <Link className="button" to={target} onClick={onClose}>Consultar esta variedad</Link>}
            <Link className="text-link" to="/donde-comprar" onClick={onClose}>Dónde comprar</Link>
          </div>
        </div>
      </div>
    </dialog>
  )
}

function useProductDetails() {
  const [selected, setSelected] = useState(null)
  const opener = useRef(null)
  const select = (product, button) => {
    opener.current = button
    setSelected(product)
  }
  const close = () => {
    setSelected(null)
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }))
  }

  return { select, dialog: selected && <ProductDialog product={selected} onClose={close} /> }
}

function Story() {
  return (
    <section id="historia" className="story" tabIndex={-1}>
      <div className="container story-grid">
        <figure className="story-photo">
          <img src="/images/editorial/cusco.webp" alt="Vista referencial de techos de teja y montañas andinas en Cusco" width="960" height="720" loading="lazy" />
          <figcaption>Imagen referencial de Cusco</figcaption>
        </figure>
        <div className="story-copy">
          <SectionHeading label="Nuestras raíces" title="Desde Cusco, una identidad propia." />
          <p>Chocolate Peruano Ancestral nace en Cusco en 2008, con una propuesta dedicada a la elaboración y comercialización de derivados del cacao.</p>
          <p>Su identidad reúne referencias a la cultura peruana y una variedad de sabores que destacan ingredientes regionales y nacionales.</p>
          <p className="story-date"><Mountain aria-hidden="true" size={21} /> Cusco, desde 2008</p>
        </div>
      </div>
    </section>
  )
}

function CategoryGallery() {
  return (
    <section className="container section-pad">
      <SectionHeading title="Descubre nuevas formas de disfrutar el chocolate." />
      <div className="category-grid">
        {categories.map((category) => (
          <Link key={category.id} className="category-link" to={'/productos?categoria=' + category.id}>
            <figure className={'category-image tint-' + category.id}>
              <img src={'/images/products/' + category.image + '.webp'} alt="" width="500" height="500" loading="lazy" />
              <figcaption>Imagen referencial</figcaption>
            </figure>
            <span>{category.title} <ChevronRight size={16} aria-hidden="true" /></span>
          </Link>
        ))}
      </div>
    </section>
  )
}

function StoreCard({ store }) {
  const map = store.mapAddress && 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(store.mapAddress)

  return (
    <article className="store-card">
      <MapPin aria-hidden="true" size={25} strokeWidth={1.45} />
      <div>
        <h3>{store.name}</h3>
        <p>{store.address}</p>
        <a className="text-link" href={map || sources.stores}>{map ? 'Ver ubicación' : 'Consultar sitio oficial'} <ChevronRight size={16} aria-hidden="true" /></a>
      </div>
    </article>
  )
}

function ContactSection() {
  const target = contactTarget()

  return (
    <section id="contacto" className="contact" tabIndex={-1}>
      <div className="container contact-grid">
        <div>
          <h2>Conversemos sobre chocolate.</h2>
        </div>
        <div>
          <p>¿Quieres conocer más sobre nuestras variedades o saber dónde encontrar nuestros productos? Consulta nuestros canales de atención.</p>
          <div className="actions">
            <a className="button" href={target.startsWith('https:') ? target : contact.officialContactUrl}>
              {target.startsWith('https:') ? 'Contactar por WhatsApp' : 'Consultar canales de atención'}
            </a>
            {contact.email && <a className="text-link" href={'mailto:' + contact.email}><Mail aria-hidden="true" size={17} /> Escribir por correo</a>}
          </div>
          <small>El enlace a canales de atención abre la página oficial de la marca.</small>
        </div>
      </div>
    </section>
  )
}

function Home() {
  const { select, dialog } = useProductDetails()

  return (
    <>
      <Hero />
      <section className="featured section-pad">
        <div className="container">
          <SectionHeading label="Descubre Ancestral" title="Un sabor para cada descubrimiento." description="Explora las diferentes variedades de Chocolate Peruano Ancestral." />
          <ProductGrid items={products.filter((product) => product.featured).slice(0, 4)} onSelect={select} />
          <div className="section-action"><Link className="button button-outline" to="/productos">Ver todas las variedades</Link></div>
        </div>
      </section>
      <Story />
      <CategoryGallery />
      <section className="store-preview section-pad">
        <div className="container preview-grid">
          <div>
            <SectionHeading label="Encuéntranos" title="Encuentra Ancestral en Cusco y Pisac." description="Consulta los puntos de venta publicados por la marca y descubre dónde encontrar nuestras variedades." />
            <Link className="button" to="/donde-comprar">Ver puntos de venta</Link>
          </div>
          <div className="store-list">
            {stores.filter(({ name }) => name === 'Gato’s Market' || name === 'Sofis Market').map((store) => <StoreCard key={store.name} store={store} />)}
            <p className="fine-print">{storesNote}</p>
          </div>
        </div>
      </section>
      <ContactSection />
      {dialog}
    </>
  )
}

function InteriorHeading({ label, title, description, icon: Icon }) {
  return (
    <section className="interior-heading">
      <div className="container interior-grid">
        <div>
          <p className="section-label">{label}</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <Icon className="interior-icon" size={115} strokeWidth={0.65} aria-hidden="true" />
      </div>
    </section>
  )
}

const normalize = (value) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()

function Catalog() {
  const [params, setParams] = useSearchParams()
  const searchedCategory = params.get('categoria')
  const category = categories.some(({ id }) => id === searchedCategory) ? searchedCategory : ''
  const query = params.get('q') || ''
  const { select, dialog } = useProductDetails()
  const selectedFilter = useRef(null)
  const normalizedQuery = normalize(query)
  const items = products.filter((product) => {
    const matchesCategory = !category || product.category === category
    const matchesName = [product.name, product.searchTerms].some((term) => term && normalize(term).includes(normalizedQuery))
    return matchesCategory && matchesName
  })

  useEffect(() => {
    const chip = selectedFilter.current
    if (chip) chip.parentElement.scrollLeft = Math.max(0, chip.offsetLeft - (chip.parentElement.clientWidth - chip.clientWidth) / 2)
  }, [category])

  function updateFilter(key, value, replace = false) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace, preventScrollReset: true })
  }

  const reset = () => setParams({}, { preventScrollReset: true })

  return (
    <>
      <InteriorHeading label="Colección Ancestral" title="Descubre nuestras variedades." description="Explora los chocolates y derivados del cacao presentados por Chocolate Peruano Ancestral." icon={Bean} />
      <section className="container catalog" aria-label="Catálogo de variedades">
        <div className="catalog-toolbar">
          <div className="chips" role="group" aria-label="Filtrar por categoría">
            {[{ id: '', name: 'Todas las variedades' }, ...categories].map(({ id, name }) => (
              <button key={id} ref={category === id ? selectedFilter : null} className="chip" aria-pressed={category === id} type="button" onClick={() => updateFilter('categoria', id)}>{name}</button>
            ))}
          </div>
          <label className="search">
            <Search size={18} aria-hidden="true" />
            <input type="search" aria-label="Buscar por nombre" placeholder="Buscar por nombre" value={query} onChange={(event) => updateFilter('q', event.target.value, true)} />
          </label>
        </div>
        <div className="catalog-meta">
          <p role="status">{items.length} {items.length === 1 ? 'referencia' : 'referencias'} en la demo</p>
          {(category || query) && <button type="button" className="text-link" onClick={reset}><X size={16} aria-hidden="true" /> Limpiar filtros</button>}
        </div>
        {items.length > 0
          ? <ProductGrid items={items} onSelect={select} />
          : <div className="empty"><Search size={30} aria-hidden="true" /><h2>No encontramos variedades que coincidan con tu búsqueda.</h2><button type="button" className="button" onClick={reset}>Ver todas las variedades</button></div>}
      </section>
      {dialog}
    </>
  )
}

function Stores() {
  return (
    <>
      <InteriorHeading label="Dónde comprar" title="Encuentra Chocolate Peruano Ancestral." description="Conoce los puntos de venta publicados por la marca en Cusco y Pisac." icon={MapPin} />
      <div className="container store-index section-pad">
        {['Cusco', 'Pisac'].map((city) => (
          <section key={city} className="store-group">
            <h2>{city}</h2>
            <div className="store-group-grid">
              {stores.filter((store) => store.city === city).map((store) => <StoreCard key={store.name} store={store} />)}
            </div>
          </section>
        ))}
        <p className="fine-print">{storesNote} <a href={sources.stores}>Ver fuente oficial</a></p>
      </div>
      <section className="contact">
        <div className="container contact-grid">
          <h2>¿Buscas una variedad en particular?</h2>
          <div>
            <p>Consulta con Ancestral para conocer más sobre sus productos y puntos de venta.</p>
            <Link className="button" to="/#contacto">Consultar canales de atención</Link>
          </div>
        </div>
      </section>
    </>
  )
}

function NotFound() {
  return (
    <section className="container section-pad">
      <h1>Página no encontrada</h1>
      <Link className="button" to="/">Volver al inicio</Link>
    </section>
  )
}

function App() {
  return (
    <BrowserRouter useTransitions={false}>
      <PageNavigation />
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Catalog />} />
          <Route path="/donde-comprar" element={<Stores />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />)
