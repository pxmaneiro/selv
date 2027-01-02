const body=document.body;
const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer=window.matchMedia("(pointer: fine)").matches;

window.addEventListener("load",()=>{
  window.setTimeout(()=>{
    document.querySelector(".loader")?.classList.add("is-done");
    body.classList.remove("is-loading");
  },reducedMotion?0:1050);
},{once:true});

document.getElementById("year").textContent=new Date().getFullYear();

const revealObserver=new IntersectionObserver((entries,observer)=>{
  entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  });
},{threshold:.12,rootMargin:"0px 0px -6% 0px"});
document.querySelectorAll(".reveal").forEach(element=>revealObserver.observe(element));

const progress=document.querySelector(".scroll-progress span");
const header=document.querySelector(".site-header");
let ticking=false;
const updateScroll=()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  if(progress)progress.style.width=`${max>0?(window.scrollY/max)*100:0}%`;
  header?.classList.toggle("scrolled",window.scrollY>32);
  if(!reducedMotion){
    document.querySelectorAll("[data-speed]").forEach(element=>{
      const speed=Number(element.dataset.speed)||0;
      element.style.transform=`translate3d(0,${window.scrollY*speed}px,0)`;
    });
  }
  ticking=false;
};
window.addEventListener("scroll",()=>{if(!ticking){window.requestAnimationFrame(updateScroll);ticking=true;}},{passive:true});
updateScroll();

const menuToggle=document.querySelector(".menu-toggle");
menuToggle?.addEventListener("click",()=>{
  const open=header.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded",String(open));
  document.querySelector(".mobile-menu")?.setAttribute("aria-hidden",String(!open));
});
document.querySelectorAll(".mobile-menu a").forEach(link=>link.addEventListener("click",()=>{
  header.classList.remove("menu-open");
  menuToggle?.setAttribute("aria-expanded","false");
  document.querySelector(".mobile-menu")?.setAttribute("aria-hidden","true");
}));

if(finePointer&&!reducedMotion){
  const root=document.documentElement;
  const glow=document.querySelector(".cursor-glow");
  window.addEventListener("pointermove",event=>{
    root.style.setProperty("--mouse-x",`${event.clientX}px`);
    root.style.setProperty("--mouse-y",`${event.clientY}px`);
  },{passive:true});
  document.querySelector(".hero")?.addEventListener("pointerenter",()=>glow?.classList.add("active"));
  document.querySelector(".hero")?.addEventListener("pointerleave",()=>glow?.classList.remove("active"));

  document.querySelectorAll(".magnetic").forEach(element=>{
    element.addEventListener("pointermove",event=>{
      const rect=element.getBoundingClientRect();
      const x=event.clientX-rect.left-rect.width/2;
      const y=event.clientY-rect.top-rect.height/2;
      element.style.transform=`translate3d(${x*.1}px,${y*.12}px,0)`;
    });
    element.addEventListener("pointerleave",()=>{element.style.transform="";});
  });

  document.querySelectorAll(".tilt-card").forEach(card=>{
    card.addEventListener("pointermove",event=>{
      const rect=card.getBoundingClientRect();
      const x=(event.clientX-rect.left)/rect.width-.5;
      const y=(event.clientY-rect.top)/rect.height-.5;
      card.style.transform=`perspective(1000px) rotateX(${y*-2.2}deg) rotateY(${x*2.2}deg)`;
    });
    card.addEventListener("pointerleave",()=>{card.style.transform="";});
  });
}

const whatsappNumber="5511933587733";
const message=encodeURIComponent("Olá! Conheci a SELV pelo portfólio e gostaria de pedir um orçamento para um projeto digital.");
const whatsapp=document.getElementById("whatsapp-link");
if(whatsapp)whatsapp.href=`https://wa.me/${whatsappNumber}?text=${message}`;
