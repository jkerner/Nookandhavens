(() => {
  const nav=document.querySelector('.site-nav');
  const toggle=nav?.querySelector('.site-nav__toggle'),links=nav?.querySelector('.site-nav__links');
  if(!toggle||!links)return;
  const hero=document.querySelector('[data-nav-hero]');
  function syncAppearance(){
    const bounds=hero?.getBoundingClientRect();
    nav.classList.toggle('is-at-top',window.scrollY<1);
    nav.classList.toggle('is-over-hero',Boolean(bounds&&bounds.top<=1&&bounds.bottom>=nav.offsetHeight+32));
  }
  syncAppearance();
  window.addEventListener('scroll',syncAppearance,{passive:true});
  window.addEventListener('resize',syncAppearance);
  window.addEventListener('pageshow',syncAppearance);
  window.addEventListener('load',syncAppearance);
  const desktop=matchMedia('(min-width:769px)');
  function setOpen(open,focus=false){links.classList.toggle('is-open',open);nav.classList.toggle('is-menu-open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close menu':'Open menu');if(focus)toggle.focus();}
  toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
  nav.addEventListener('click',e=>{if(e.target.closest('a'))setOpen(false);});
  document.addEventListener('click',e=>{if(!nav.contains(e.target))setOpen(false);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true')setOpen(false,true);});
  desktop.addEventListener('change',()=>setOpen(false));
})();
