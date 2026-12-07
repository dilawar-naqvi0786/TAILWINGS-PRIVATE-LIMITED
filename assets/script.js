
document.addEventListener('DOMContentLoaded',()=>{
 const menuBtn=document.querySelector('.menu'),nav=document.querySelector('nav');
 if(menuBtn&&nav)menuBtn.addEventListener('click',()=>{nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',nav.classList.contains('open'))});
 document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>nav?.classList.remove('open')));
 document.querySelectorAll('[data-trip]').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('[data-trip]').forEach(x=>x.classList.remove('active'));btn.classList.add('active');
  const r=document.querySelector('#return-date');if(r){r.closest('.field').style.display=btn.dataset.trip==='oneway'?'none':'block';r.required=btn.dataset.trip!=='oneway'}
 }));
 const search=document.querySelector('#flight-search');
 if(search)search.addEventListener('submit',e=>{
  e.preventDefault();
  const from=document.querySelector('#from')?.value.trim()||'';
  const to=document.querySelector('#to')?.value.trim()||'';
  if(!from||!to){search.reportValidity();return}
  const params=new URLSearchParams({from,to});
  window.location.href='contact.html?'+params.toString();
 });
 const params=new URLSearchParams(window.location.search);
 const fromField=document.querySelector('#contact-from'),toField=document.querySelector('#contact-to');
 if(fromField&&params.has('from'))fromField.value=params.get('from');
 if(toField&&params.has('to'))toField.value=params.get('to');
 const form=document.querySelector('#enquiry-form');
 if(form)form.addEventListener('submit',e=>{
  e.preventDefault();if(!form.reportValidity())return;
  const d=Object.fromEntries(new FormData(form).entries());
  const subject=encodeURIComponent('Flight Enquiry - TAILWINGS PRIVATE LIMITED');
  const body=encodeURIComponent(`Name: ${d.name}\nPhone No: ${d.phone}\nEmail: ${d.email}\nFrom: ${d.from}\nTo: ${d.to}\nMessage: ${d.message}`);
  const notice=document.querySelector('#form-notice');
  if(notice)notice.textContent='Opening your email app with your enquiry details. For direct website delivery, connect a verified form backend.';
  window.location.href=`mailto:enquiries@tailwings.example?subject=${subject}&body=${body}`;
 });
 document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());
});
