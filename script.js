const toggle=document.querySelector('.nav-toggle');const menu=document.querySelector('.menu');if(toggle&&menu){toggle.addEventListener('click',()=>menu.classList.toggle('open'));menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.classList.remove('open')))}
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}})},{threshold:.14});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

document.querySelectorAll('.aud-cta').forEach(a=>a.addEventListener('click',()=>{const s=document.getElementById('audience');if(s){s.value=a.dataset.aud}}));
