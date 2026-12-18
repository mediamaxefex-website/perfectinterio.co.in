document.querySelector('.menu').onclick=()=>document.querySelector('nav').classList.toggle('open');const dlg=document.querySelector('dialog');document.querySelectorAll('[data-photo]').forEach(a=>a.onclick=e=>{e.preventDefault();dlg.querySelector('img').src=a.href;dlg.showModal()});dlg.querySelector('button').onclick=()=>dlg.close();document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));document.querySelector('#photos').hidden=b.dataset.filter==='videos';document.querySelector('#videos').hidden=b.dataset.filter==='photos'});document.querySelector('#enquiry')?.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);location.href='https://wa.me/919847733443?text='+encodeURIComponent(`Hi Perfect Interiors, I would like a quotation.\nName: ${f.get('name')}\nPhone: ${f.get('phone')}\nService: ${f.get('service')}\nDetails: ${f.get('details')}`)});

const pageFooter = document.querySelector('footer');
if (pageFooter && 'IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    document.body.classList.toggle('footer-visible', entry.isIntersecting);
  }, {rootMargin:'0px 0px 8px 0px'}).observe(pageFooter);
}
