(() => {
  const trigger = document.querySelector('.description-trigger');
  const dialog = document.getElementById('listing-description');
  if (!trigger || !dialog) return;
  const close = dialog.querySelector('.description-close');
  const body = dialog.querySelector('.full-description__body');
  trigger.addEventListener('click', () => {
    dialog.showModal();
    body.scrollTop = 0;
    close.focus({preventScroll: true});
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
  let destination = null;
  body.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const target = document.getElementById(link.getAttribute('href').slice(1));
    if (!target) return;
    event.preventDefault();
    destination = target;
    dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (destination) {
      const target = destination;
      destination = null;
      history.replaceState(null, '', '#' + target.id);
      target.setAttribute('tabindex','-1');
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    } else {
      trigger.focus({preventScroll:true});
    }
  });
})();
