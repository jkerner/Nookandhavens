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
  const groups = [...document.querySelectorAll('.event-group')];
  const cutoff = new Date(today+'T12:00:00Z');
  cutoff.setUTCDate(cutoff.getUTCDate()+60);
  const horizon = cutoff.toISOString().slice(0,10);
  // Ongoing, imminent and longer-range events all use one set of records.
  events.sort((a,b)=>a.dataset.endDate.localeCompare(b.dataset.endDate) || a.dataset.startDate.localeCompare(b.dataset.startDate));
  events.forEach(event => {
    const period = event.dataset.startDate <= horizon ? 'soon' : 'later';
    document.querySelector('[data-period="'+period+'"] .event-list')?.append(event);
  });
  const applyFilter = (region) => {
    filters.forEach(filter => filter.setAttribute('aria-pressed',String(filter.dataset.regionFilter === region)));
    let count = 0;
    events.forEach(event => {
      event.hidden = event.dataset.endDate < today || (region !== 'all' && event.dataset.region !== region);
      if (!event.hidden) count++;
    });
    groups.forEach(group => { group.hidden = !group.querySelector('.event:not([hidden])'); });
    status.hidden = count !== 0;
  };
  filters.forEach(filter => filter.addEventListener('click', () => applyFilter(filter.dataset.regionFilter)));
  const requestedRegion = new URLSearchParams(location.search).get('region');
  applyFilter(['catskills','poconos'].includes(requestedRegion) ? requestedRegion : 'all');
})();
