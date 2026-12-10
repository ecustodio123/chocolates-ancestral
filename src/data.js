const site = 'https://chocolatecuscoperu.pe'

export const sources = {
  home: site + '/',
  story: site + '/quienes-somos/',
  stores: site + '/donde-comprar/',
  contact: site + '/atencion-al-cliente/',
}

export const contact = {
  whatsappNumber: '',
  whatsappConfirmed: false,
  email: 'chocolateperuanoancestral@gmail.com',
  facebookUrl: 'https://www.facebook.com/chocolateancestral',
  instagramUrl: 'https://www.instagram.com/chocolateperuanoancestral',
  officialContactUrl: sources.contact,
}

export function contactTarget(productName) {
  if (!contact.whatsappConfirmed || !contact.whatsappNumber) return '/#contacto'

  const subject = productName
    ? 'la variedad ' + productName
    : 'sus variedades de chocolate'
  const message = 'Hola, Chocolate Peruano Ancestral. Me gustaría recibir información sobre ' + subject + '.'
  return 'https://wa.me/' + contact.whatsappNumber.replace(/\D/g, '') + '?text=' + encodeURIComponent(message)
}

const imageInfo = {
  clasicos: { image: 'chocolate', alt: 'Trozos de chocolate oscuro' },
  frutales: { image: 'mango', alt: 'Mango cortado junto a un trozo de chocolate' },
  regionales: { image: 'quinua', alt: 'Granos de quinua servidos junto a trozos de chocolate' },
  especiales: { image: 'cafe', alt: 'Granos de café tostado y chocolate' },
  derivados: { image: 'nibs', alt: 'Nibs junto a una mazorca de cacao' },
  sal: { image: 'sal', alt: 'Cristales de sal rosada junto a un trozo de chocolate' },
}

export const categories = [
  { id: 'clasicos', name: 'Clásicos', title: 'Chocolates clásicos' },
  { id: 'frutales', name: 'Frutales', title: 'Sabores frutales' },
  { id: 'regionales', name: 'Regionales', title: 'Sabores regionales' },
  { id: 'especiales', name: 'Especiales', title: 'Chocolates especiales' },
  { id: 'derivados', name: 'Derivados del cacao', title: 'Derivados del cacao' },
].map((category) => ({ ...category, ...imageInfo[category.id] }))

export const categoryNames = Object.fromEntries(categories.map(({ id, name }) => [id, name]))

export const products = [
  { id: 'bitter-premium', name: 'Bitter Premium', category: 'clasicos', featured: true, visual: 'clasicos' },
  { id: 'mango', name: 'Mango', category: 'frutales', featured: true, visual: 'frutales' },
  { id: 'sal-de-maras', name: 'Sal de Maras', category: 'regionales', featured: true, visual: 'sal' },
  { id: 'stevia-quinua', name: 'Stevia Quinua', category: 'regionales', featured: true, visual: 'regionales' },
  { id: 'cafe-moka', name: 'Café Moka', category: 'especiales', featured: true, visual: 'especiales' },
  { id: 'pecanas', name: 'Pecanas', category: 'especiales' },
  { id: 'dark-stevia', name: 'Dark Stevia', category: 'especiales' },
  { id: 'milk', name: 'Milk', category: 'clasicos' },
  { id: 'white', name: 'White', category: 'clasicos' },
  { id: 'aguaymanto', name: 'Aguaymanto', searchTerms: 'goldenberry', category: 'frutales' },
  { id: 'bitter-with-raisins', name: 'Bitter with Raisins', searchTerms: 'pasas', category: 'frutales' },
  { id: 'coca', name: 'Coca', category: 'regionales' },
  { id: 'kiwicha', name: 'Kiwicha', category: 'regionales' },
  { id: 'aji-con-sal-de-maras', name: 'Ají con Sal de Maras', category: 'regionales' },
  { id: 'nibs-de-cacao', name: 'Nibs de cacao', category: 'derivados', visual: 'derivados' },
].map((product) => ({
  ...product,
  ...(product.visual ? imageInfo[product.visual] : {}),
  source: sources.home,
}))

export const stores = [
  {
    name: 'Gato’s Market',
    city: 'Cusco',
    address: 'Santa Catalina Ancha 377, Cercado',
    mapAddress: 'Santa Catalina Ancha 377, Cusco, Perú',
  },
  {
    name: 'Casa Market',
    city: 'Cusco',
    address: 'Portal Mantas 120A, Cercado',
    mapAddress: 'Portal Mantas 120A, Cusco, Perú',
  },
  {
    name: 'INTIPUNKU',
    city: 'Cusco',
    address: 'Portal Espinar, Cercado',
  },
  {
    name: 'Sofis Market',
    city: 'Pisac',
    address: 'Calle Bolognesi 564, Valle Sagrado',
    mapAddress: 'Calle Bolognesi 564, Pisac, Perú',
  },
]

export const storesNote = 'Información basada en los establecimientos publicados por la marca, pendiente de confirmación.'
