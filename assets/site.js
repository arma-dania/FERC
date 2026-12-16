{
  const b=document.querySelector('.burger'),m=document.querySelector('.menu');
  if(b&&m){b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
  // generisk fane-/fasevælger: [data-tabs] med knapper [data-t] og paneler [data-p]
  document.querySelectorAll('[data-tabs]').forEach(g=>{
    const btns=[...g.querySelectorAll('[data-t]')],pans=[...g.querySelectorAll('[data-p]')];
    const show=id=>{btns.forEach(x=>x.setAttribute('aria-selected',x.dataset.t===id));pans.forEach(p=>p.hidden=p.dataset.p!==id);g.dataset.cur=id};
    btns.forEach(x=>x.addEventListener('click',()=>show(x.dataset.t)));
    g.querySelectorAll('[data-go]').forEach(x=>x.addEventListener('click',()=>{const i=btns.findIndex(y=>y.dataset.t===g.dataset.cur)+(+x.dataset.go);if(btns[i])show(btns[i].dataset.t)}));
    show(btns[0].dataset.t);
  });
  // links ud af sitet åbner i en ny fane
  const ext=a=>{if(a.href&&/^https?:$/.test(a.protocol)&&a.host!==location.host){a.target='_blank';a.rel='noopener'}};
  document.querySelectorAll('a[href]').forEach(ext);
  document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a)ext(a)},true);
}
