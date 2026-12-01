(() => {
  document.documentElement.classList.add('js-ready');
  const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
  const menu=document.getElementById('menu-button'),nav=document.getElementById('navigation');
  menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');}));
  const filters=document.querySelectorAll('.filter'),cards=document.querySelectorAll('.project');
  filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(x=>x.classList.toggle('active',x===btn));const f=btn.dataset.filter;cards.forEach(card=>{const cats=(card.dataset.category||'').split(' ');card.hidden=f!=='all'&&!cats.includes(f);});}));
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveal=document.querySelectorAll('.reveal');
  if(!reduce&&'IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){const group=e.target.parentElement;const siblings=group?[...group.querySelectorAll(':scope > .reveal')]:[];const index=Math.max(0,siblings.indexOf(e.target));e.target.style.transitionDelay=Math.min(index*65,390)+'ms';e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.12});reveal.forEach(el=>observer.observe(el));}else reveal.forEach(el=>el.classList.add('visible'));
  const canvas=document.getElementById('particles'),ctx=canvas?.getContext('2d');if(!canvas||!ctx||reduce)return;
  let w=0,h=0,points=[],raf=0,active=!document.hidden;
  function resize(){const dpr=Math.min(devicePixelRatio||1,1.5);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);const n=Math.min(58,Math.max(22,Math.floor(w*h/25000)));points=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.19,vy:(Math.random()-.5)*.19}));}
  function draw(){if(!active)return;ctx.clearRect(0,0,w,h);for(let i=0;i<points.length;i++){const p=points[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;ctx.beginPath();ctx.arc(p.x,p.y,1,0,Math.PI*2);ctx.fillStyle='rgba(154,230,195,.55)';ctx.fill();for(let j=i+1;j<points.length;j++){const q=points[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<115){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle='rgba(139,213,230,'+(0.10*(1-d/115))+')';ctx.lineWidth=.65;ctx.stroke();}}}raf=requestAnimationFrame(draw);}
  document.addEventListener('visibilitychange',()=>{active=!document.hidden;if(active){cancelAnimationFrame(raf);draw();}else cancelAnimationFrame(raf);});
  addEventListener('resize',resize,{passive:true});resize();draw();
})();