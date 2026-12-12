const examples = {
  official: {
    name: 'Tienda Ejemplo', type: 'Tienda Oficial', tone: 'good', sales: 1240,
    days: 365, link: 'Ver tienda de ejemplo',
    detail: 'Ejemplo de una publicación asociada a una Tienda Oficial.',
  },
  established: {
    name: 'Aromas del Sur', type: 'Perfil de vendedor', tone: 'good', sales: 186,
    days: 365, link: 'Ver perfil de ejemplo',
    detail: 'Ejemplo de un vendedor con perfil propio y reputación verde.',
  },
  review: {
    name: 'Perfumería del Puerto', type: 'Perfil de vendedor', tone: 'review', sales: 74,
    days: 365, link: 'Ver perfil de ejemplo',
    detail: 'Ejemplo de un vendedor con reputación naranja y ventas concretadas.',
  },
  new: {
    name: 'Aromas del Barrio', type: 'Perfil de vendedor', tone: 'unknown', sales: null,
    days: null, link: 'Ver perfil de ejemplo',
    detail: 'Ejemplo de un vendedor cuyo historial todavía es insuficiente para evaluarlo.',
  },
};
const verdicts = {
  good: ['✓', 'Buena valoración', 'Reputación verde y trayectoria de ventas.'],
  review: ['!', 'Revisá antes de comprar', 'El vendedor tiene reputación naranja.'],
  unknown: ['?', 'Datos insuficientes', 'Faltan datos de reputación y ventas.'],
};
const scenario = document.getElementById('scenario');
const profile = document.getElementById('seller-profile');
const profileName = document.getElementById('profile-name');
const sellerLink = document.getElementById('seller-link');
const salesPeriod = document.getElementById('sales-period');
const number = new Intl.NumberFormat('es-AR', { useGrouping: 'always' });

function renderExample() {
  const example = examples[scenario.value];
  const [icon, title, reason] = verdicts[example.tone];
  document.getElementById('seller-name').textContent = example.name;
  document.getElementById('store-type').textContent = example.type;
  document.getElementById('verdict').dataset.tone = example.tone;
  document.getElementById('verdict-icon').textContent = icon;
  document.getElementById('verdict-title').textContent = title;
  document.getElementById('verdict-reason').textContent = reason;
  document.getElementById('sales-value').textContent = example.sales === null
    ? 'Sin datos'
    : number.format(example.sales);
  salesPeriod.textContent = example.days ? `Últimos ${example.days} días` : '';
  sellerLink.textContent = example.link;
  profileName.textContent = example.name;
  document.getElementById('profile-detail').textContent = example.detail;
  profile.hidden = true;
}

scenario.addEventListener('change', renderExample);
sellerLink.addEventListener('click', (event) => {
  event.preventDefault();
  profile.hidden = false;
  profileName.focus();
});
renderExample();
