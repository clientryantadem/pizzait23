const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

// 1. Responsive navigation toggle
const toggle=$('.nav-toggle'),nav=$('#nav');
toggle.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded',open);
});

// 2. Menu category filter
const filterBtns=$$('.filters button');
filterBtns.forEach(btn=>btn.addEventListener('click',()=>{
  filterBtns.forEach(b=>b.setAttribute('aria-pressed',b===btn));
  $$('.dish').forEach(d=>{
    d.hidden=btn.dataset.f!=='all'&&d.dataset.category!==btn.dataset.f;
  });
}));

// 3. Gallery lightbox (Esc closes natively; arrows move; focus returns to the thumbnail)
const box=$('#lightbox');
if(box){
  const thumbs=$$('.thumb'),img=$('img',box),cap=$('figcaption',box);
  let i=0;
  const show=k=>{
    i=(k+thumbs.length)%thumbs.length;
    const s=$('img',thumbs[i]);
    img.src=s.src;img.alt=s.alt;cap.textContent=s.alt;
  };
  thumbs.forEach((t,k)=>t.addEventListener('click',()=>{show(k);box.showModal();}));
  $('.prev',box).addEventListener('click',()=>show(i-1));
  $('.next',box).addEventListener('click',()=>show(i+1));
  $('.close',box).addEventListener('click',()=>box.close());
  box.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft')show(i-1);
    if(e.key==='ArrowRight')show(i+1);
  });
  box.addEventListener('click',e=>{if(e.target===box)box.close();});
}

// 4. Reservation form validation
const form=$('#reserve');
if(form){
  const el=form.elements;
  const today=new Date().toISOString().slice(0,10);
  el.date.min=today;
  const rules={
    name:v=>v.trim().length>=2||'Enter your full name, at least 2 letters.',
    phone:v=>/^(09|\+639)\d{9}$/.test(v.replace(/[\s-]/g,''))||'Enter a PH mobile number like 09171234567.',
    date:v=>(v!==''&&v>=today)||'Choose today or a future date.',
    time:v=>(v>='10:00'&&v<='20:30')||'Pick a time between 10:00 AM and 8:30 PM.',
    guests:v=>(v!==''&&Number(v)>=1&&Number(v)<=20)||'Enter a number of guests from 1 to 20.'
  };
  const check=k=>{
    const r=rules[k](el[k].value),ok=r===true;
    $('#e-'+k).textContent=ok?'':r;
    el[k].setAttribute('aria-invalid',!ok);
    return ok;
  };
  Object.keys(rules).forEach(k=>el[k].addEventListener('blur',()=>check(k)));
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const bad=Object.keys(rules).filter(k=>!check(k)),msg=$('#msg');
    if(bad.length){
      el[bad[0]].focus();
      msg.textContent='Fix the fields marked in red, then request your table again.';
      msg.className='msg bad';
    }else{
      msg.textContent=`Thanks, ${el.name.value.trim()}! We received your request for ${el.guests.value} on ${el.date.value} at ${el.time.value}. We will text you to confirm.`;
      msg.className='msg ok';
      form.reset();
    }
  });
}