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


/* Shared Haven Community signup. Same approved home layout and copy.
   Real Estate (homes.html) is intentionally excluded; the home has its own static form. */
(() => {
  const canonical = document.querySelector('link[rel="canonical"]');
  const page = (canonical ? new URL(canonical.href).pathname : location.pathname).replace(/\/+$/, '');
  if (/^\/homes(?:\.html)?$/i.test(page) || document.getElementById('the-haven')) return;
  const footer = document.querySelector('footer');
  if (!footer) return;
  const section = document.createElement('section');
  section.className = 'haven-membership haven-membership--shared';
  section.id = 'the-haven';
  section.setAttribute('aria-labelledby', 'haven-title');
  section.innerHTML = `
    <div class="haven-membership__grid">
      <div class="haven-membership__copy">
        <div class="haven-membership__intro">
          <h2 id="haven-title">The Haven Community</h2>
          <div class="haven-membership__tagline">More reasons to escape.</div>
          <p>Become a complimentary member of The Haven and enjoy more of what Nook &amp; Haven has to offer. Friends and family are welcome, too.</p>
        </div>
        <ul class="haven-membership__benefits">
          <li><strong>10% off eligible future direct stays</strong>Member-exclusive savings on eligible stays.</li>
          <li><strong>Exclusive offers &amp; giveaways</strong>Exclusive promotions, surprise last-minute escapes, opportunities for complimentary stays and referral rewards.</li>
          <li><strong>Discover your next escape</strong>Special experiences, seasonal inspiration and new destinations.</li>
        </ul>
      </div>
      <form class="haven-membership__form" action="https://highlandlakeestate.us2.list-manage.com/subscribe/post?u=f7ba25d369e5cdabd6569ae80&amp;id=2d396c9c0c&amp;f_id=00c70ee1f0" method="post" target="_blank" rel="noopener" aria-label="Join The Haven Community">
        <div class="haven-membership__controls">
          <label for="haven-first">First name<input id="haven-first" type="text" name="FNAME" autocomplete="given-name" required pattern=".*\\S.*"></label>
          <label for="haven-last">Last name<input id="haven-last" type="text" name="LNAME" autocomplete="family-name" required pattern=".*\\S.*"></label>
          <label class="haven-membership__email" for="haven-email">Email address<input id="haven-email" type="email" name="EMAIL" autocomplete="email" required></label>
        </div>
        <div aria-hidden="true" style="position:absolute;left:-5000px"><input type="text" name="b_f7ba25d369e5cdabd6569ae80_2d396c9c0c" tabindex="-1" value=""></div>
        <p class="haven-membership__fine">By joining, you agree to receive marketing emails from Nook &amp; Haven. Complimentary, optional membership. Unsubscribe anytime. <a href="/faq.html#privacy">Privacy questions</a>. Confirmation opens in a new tab.</p>
        <button class="haven-membership__submit" type="submit" name="subscribe">Join The Haven</button>
        <p class="haven-membership__fine">Offers and rewards are subject to availability, eligibility and individual offer terms. Discounts cannot be combined.</p>
      </form>
    </div>`;
  footer.before(section);
})();
