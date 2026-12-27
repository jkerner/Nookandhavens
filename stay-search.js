(() => {
  const form=document.querySelector('#stay-search'); if(!form)return;
  const checkIn=form.elements.checkIn,checkOut=form.elements.checkOut,guests=form.elements.guests;
  const cards=[...document.querySelectorAll('.listings-grid .stay[data-max-guests]')];
  const status=document.querySelector('#stay-search-status'),reset=document.querySelector('#stay-search-reset');
  const label=document.querySelector('#featured-stays-title'),empty=document.querySelector('#stay-search-empty');
  const defaultMessage='Live availability and pricing are confirmed on each property page.';
  const dayFormat=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'});
  const todayParts=Object.fromEntries(dayFormat.formatToParts(new Date()).map(p=>[p.type,p.value]));
  const today=todayParts.year+'-'+todayParts.month+'-'+todayParts.day;
  const dateText=d=>new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(d+'T12:00:00Z'));
  const nextDay=d=>{const t=new Date(d+'T12:00:00Z');t.setUTCDate(t.getUTCDate()+1);return t.toISOString().slice(0,10);};
  const validDate=d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&!Number.isNaN(Date.parse(d))&&new Date(d+'T12:00:00Z').toISOString().slice(0,10)===d;
  checkIn.min=today;checkOut.min=nextDay(today);
  function updateMinimum(){checkOut.min=validDate(checkIn.value)?nextDay(checkIn.value):nextDay(today);if(checkOut.value&&checkOut.value<checkOut.min)checkOut.value='';}
  checkIn.addEventListener('change',updateMinimum);
  const original=new Map(cards.flatMap(card=>[...card.querySelectorAll('a[href^="/stays/"]')].map(a=>[a,a.getAttribute('href')])));
  function linkDates(params){
    original.forEach((href,a)=>{const url=new URL(href,location.href);if(params)for(const [k,v] of params)url.searchParams.set(k,v);a.setAttribute('href',url.pathname+url.search+url.hash);});
  }
  function applySearch({replace=true,scroll=false}={}){
    if(!form.checkValidity()){form.reportValidity();return;}
    const a=checkIn.value,b=checkOut.value,g=Number(guests.value);
    if(!validDate(a)||!validDate(b)||a<today||b<=a||!Number.isInteger(g)||g<1||g>16)return;
    const params=new URLSearchParams({checkIn:a,checkOut:b,guests:String(g)});
    const count=cards.reduce((n,card)=>{card.hidden=Number(card.dataset.maxGuests)<g;return n+(!card.hidden?1:0);},0);
    label.textContent='Stays for your group';empty.hidden=count!==0;reset.hidden=false;
    status.textContent=(count===1?'1 home fits':' '+count+' homes fit').trim()+' your group of '+g+' '+(g===1?'guest':'guests')+' · '+dateText(a)+' – '+dateText(b)+'. Check each home to confirm live availability and rates.';
    linkDates(params);
    if(replace)history.replaceState(null,'',location.pathname+'?'+params+'#availability');
    if(scroll){document.dispatchEvent(new CustomEvent('nh_stay_search'));document.querySelector('#availability').scrollIntoView({behavior:'smooth',block:'start'});}
  }
  form.addEventListener('submit',e=>{e.preventDefault();applySearch({scroll:true});});
  reset.addEventListener('click',()=>{form.reset();updateMinimum();cards.forEach(card=>card.hidden=false);label.textContent='Featured stays';status.textContent=defaultMessage;empty.hidden=true;reset.hidden=true;linkDates(null);history.replaceState(null,'',location.pathname+'#availability');checkIn.focus();});
  const q=new URLSearchParams(location.search);
  if(validDate(q.get('checkIn')||'')&&validDate(q.get('checkOut')||'')&&q.get('checkIn')>=today&&q.get('checkOut')>q.get('checkIn')&&Number.isInteger(Number(q.get('guests')))&&Number(q.get('guests'))>=1&&Number(q.get('guests'))<=16){
    checkIn.value=q.get('checkIn');updateMinimum();checkOut.value=q.get('checkOut');guests.value=q.get('guests');applySearch({replace:false});
  }
})();
