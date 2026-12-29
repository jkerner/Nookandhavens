(() => {
  const cards = [...document.querySelectorAll('.guest-review-card')];
  const property = document.getElementById('review-property');
  const rating = document.getElementById('review-rating');
  const clear = document.getElementById('review-clear');
  const more = document.getElementById('review-more');
  const count = document.getElementById('review-count');
  const empty = document.getElementById('review-empty');
  const pageSize = 12;
  let limit = pageSize;
  const query = new URLSearchParams(location.search);
  if ([...property.options].some(o => o.value === query.get('property'))) property.value = query.get('property');
  if ([...rating.options].some(o => o.value === query.get('rating'))) rating.value = query.get('rating');
  for (const button of document.querySelectorAll('.review-expand')) {
    const quote = document.getElementById(button.getAttribute('aria-controls'));
    quote.classList.add('is-collapsed');
    button.hidden = false;
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      quote.classList.toggle('is-collapsed', expanded);
      button.setAttribute('aria-expanded', String(!expanded));
      button.textContent = expanded ? 'Read more' : 'Read less';
    });
  }
  function matches(card) {
    return (property.value === 'all' || property.value === card.dataset.property) &&
           (rating.value === 'all' || rating.value === card.dataset.rating);
  }
  function render() {
    const matching = cards.filter(matches);
    const visible = new Set(matching.slice(0, limit));
    cards.forEach(card => card.hidden = !visible.has(card));
    count.textContent = matching.length ? 'Showing ' + visible.size + ' of ' + matching.length + ' reviews' : '0 reviews';
    empty.hidden = matching.length !== 0;
    more.hidden = limit >= matching.length;
    clear.disabled = property.value === 'all' && rating.value === 'all';
    const params = new URLSearchParams();
    if (property.value !== 'all') params.set('property', property.value);
    if (rating.value !== 'all') params.set('rating', rating.value);
    history.replaceState(null, '', location.pathname + (params.size ? '?' + params.toString() : ''));
  }
  property.addEventListener('change', () => {limit = pageSize; render();});
  rating.addEventListener('change', () => {limit = pageSize; render();});
  clear.addEventListener('click', () => {property.value = rating.value = 'all'; limit = pageSize; render(); property.focus();});
  more.addEventListener('click', () => {limit += pageSize; render();});
  render();
})();
