(() => {
  const btn = document.querySelector('.nav__toggle');
  const nav = document.querySelector('.nav__links');
  btn?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
  nav?.addEventListener('click', (event) => {
    if (!event.target.closest('a')) return;
    nav.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav?.classList.contains('open')) {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    }
  });
  const localDate = new Intl.DateTimeFormat('en-US', {
    timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'
  }).formatToParts(new Date());
  const date = Object.fromEntries(localDate.map(part => [part.type,part.value]));
  const today = date.year+'-'+date.month+'-'+date.day;
  const events = [...document.querySelectorAll('.event[data-end-date]')];
  const filters = [...document.querySelectorAll('[data-region-filter]')];
  const status = document.querySelector('#events-status');
  const applyFilter = (region) => {
    filters.forEach(filter => filter.setAttribute('aria-pressed',String(filter.dataset.regionFilter === region)));
    let count = 0;
    events.forEach(event => {
      event.hidden = event.dataset.endDate < today || (region !== 'all' && event.dataset.region !== region);
      if (!event.hidden) count++;
    });
    status.hidden = count !== 0;
  };
  filters.forEach(filter => filter.addEventListener('click', () => applyFilter(filter.dataset.regionFilter)));
  const requestedRegion = new URLSearchParams(location.search).get('region');
  applyFilter(['catskills','poconos'].includes(requestedRegion) ? requestedRegion : 'all');
})();
