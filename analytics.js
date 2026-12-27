/* Nook & Haven | optional, first-party-consent-gated GA4 measurement.
 * Preview mode (?analytics-preview=1) never loads Google or sends events. */
(() => {
  const id='G-8EWZJPGSQG';
  const live=['thenookandhaven.com','www.thenookandhaven.com'].includes(location.hostname);
  const qa=!live&&new URLSearchParams(location.search).get('analytics-preview')==='1';
  if(!live&&!qa)return;
  const key='nh_analytics_consent_v1';
  const adsDenied={ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
  let preference=null,started=false,box;
  try{preference=localStorage.getItem(key)}catch{}
  const safePage=()=>location.origin+location.pathname;
  const referrer=()=>{try{return new URL(document.referrer).origin+'/'}catch{return ''}};
  const record=(event,params={})=>{
    if(preference!=='granted'||!started)return;
    window.gtag('event',event,{...params,page_location:safePage(),page_referrer:referrer()});
  };
  function start(){
    if(started)return;
    started=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
    window.gtag('consent','default',{...adsDenied,analytics_storage:'denied'});
    window.gtag('consent','update',{...adsDenied,analytics_storage:'granted'});
    window.gtag('js',new Date());
    window.gtag('config',id,{page_location:safePage(),page_referrer:referrer(),allow_google_signals:false,allow_ad_personalization_signals:false,send_page_view:true});
    if(live){
      const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(s);
    }
  }
  function store(value){
    const was=preference;
    preference=value;
    try{localStorage.setItem(key,value)}catch{}
    if(box)box.hidden=true;
    if(value==='granted'){start();return;}
    if(was==='granted'&&started){
      window['ga-disable-'+id]=true;
      window.gtag?.('consent','update',{...adsDenied,analytics_storage:'denied'});
      for(const cookie of document.cookie.split(';')){
        const k=cookie.split('=')[0].trim();
        if(k==='_ga'||k.startsWith('_ga_')){
          document.cookie=k+'=; Max-Age=0; Path=/; SameSite=Lax';
          document.cookie=k+'=; Max-Age=0; Path=/; Domain=.thenookandhaven.com; SameSite=Lax';
        }
      }
      location.reload();
    }
  }
  function display(){
    box.hidden=false;
    box.querySelector('button').focus({preventScroll:true});
  }
  function init(){
    box=document.createElement('aside');box.className='analytics-consent';box.hidden=preference==='granted'||preference==='denied';box.setAttribute('aria-label','Analytics preferences');
    box.innerHTML='<p>Help us improve your experience by allowing optional website analytics. <a href="/faq.html#privacy">Privacy details</a></p><div><button type="button" data-analytics-choice="denied">No thanks</button><button type="button" data-analytics-choice="granted">Allow analytics</button></div>';
    document.body.append(box);
    box.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>store(b.dataset.analyticsChoice)));
    const support=[...document.querySelectorAll('.footer__heading')].find(h=>h.textContent.trim().toLowerCase()==='support');
    if(support){
      const b=document.createElement('button');b.type='button';b.className='footer__link analytics-settings';b.textContent='Analytics preferences';b.addEventListener('click',display);support.parentElement.append(b);
    }
    document.querySelectorAll('[data-analytics-settings]').forEach(b=>b.addEventListener('click',display));
    if(preference==='granted')start();
    document.addEventListener('click',e=>{
      const a=e.target.closest('a[href]');if(!a)return;
      let u;try{u=new URL(a.href)}catch{return}
      const slug=(u.pathname.match(/^\/stays\/([a-z-]+)\.html$/)||[])[1];
      if(slug&&u.hash==='#book')record('booking_interest',{property_name:slug});
      else if(a.classList.contains('site-nav__book'))record('booking_interest',{placement:'navigation'});
      else if(u.hostname==='eepurl.com'||u.hostname.endsWith('.list-manage.com'))record('newsletter_interest');
      else if(u.protocol==='mailto:')record('contact_interest');
      else if(slug)record('property_interest',{property_name:slug});
      else if(/^\/explore\/(catskills|poconos)\.html$/.test(u.pathname))record('region_interest',{region:u.pathname.split('/').pop().replace('.html','')});
    });
    document.addEventListener('nh_stay_search',()=>record('stay_search'));
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
