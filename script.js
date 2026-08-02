const btn=document.getElementById('menuBtn'),nav=document.getElementById('navMenu');
btn.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));