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


/* Shared Haven Community signup. Independent of navigation and hero/media behavior.
   Home has the full membership form; every other public page receives one compact form. */
(() => {
  if (document.getElementById('the-haven') || document.querySelector('.haven-site-signup')) return;
  const footer = document.querySelector('footer');
  if (!footer) return;
  const section = document.createElement('section');
  section.className = 'haven-site-signup';
  section.id = 'the-haven';
  section.setAttribute('aria-labelledby', 'haven-site-title');
  section.innerHTML = `
    <div class="haven-site-signup__inner">
      <div class="haven-site-signup__copy">
        <h2 id="haven-site-title">The Haven Community</h2>
        <p class="haven-site-signup__tagline">More reasons to escape.</p>
        <p>Become a complimentary member and enjoy 10% off eligible future direct stays, exclusive promotions, surprise last-minute escapes, opportunities for complimentary stays, referral rewards and special experiences.</p>
        <p class="haven-site-signup__terms">Offers and rewards are subject to availability, eligibility and individual offer terms. Discounts cannot be combined.</p>
      </div>
      <form class="haven-site-signup__form" action="https://highlandlakeestate.us2.list-manage.com/subscribe/post?u=f7ba25d369e5cdabd6569ae80&amp;id=2d396c9c0c&amp;f_id=00c70ee1f0" method="post" target="_blank" rel="noopener" aria-label="Join The Haven Community">
        <div class="haven-site-signup__controls">
          <label for="haven-site-first">First name<input id="haven-site-first" type="text" name="FNAME" autocomplete="given-name" required pattern=".*\\S.*"></label>
          <label for="haven-site-last">Last name<input id="haven-site-last" type="text" name="LNAME" autocomplete="family-name" required pattern=".*\\S.*"></label>
          <label class="haven-site-signup__email" for="haven-site-email">Email address<input id="haven-site-email" type="email" name="EMAIL" autocomplete="email" required></label>
        </div>
        <button type="submit" name="subscribe" class="haven-site-signup__submit">Join The Haven</button>
        <div aria-hidden="true" style="position:absolute;left:-5000px"><input type="text" name="b_f7ba25d369e5cdabd6569ae80_2d396c9c0c" tabindex="-1" value=""></div>
        <p class="haven-site-signup__terms">By joining, you agree to receive marketing emails from Nook &amp; Haven. Unsubscribe anytime. <a href="/faq.html#privacy">Privacy questions</a>. Confirmation opens in a new tab.</p>
      </form>
    </div>`;
  footer.before(section);
})();

