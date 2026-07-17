const dialog=document.querySelector('#customizer');
document.querySelectorAll('[data-open-customizer]').forEach(btn=>btn.addEventListener('click',()=>dialog.showModal()));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});

const input=document.querySelector('#customText'),preview=document.querySelector('#previewText');
input.addEventListener('input',()=>preview.textContent=input.value.trim()||'Your Story');
document.querySelector('#customForm').addEventListener('submit',e=>{
  e.preventDefault(); const data=new FormData(e.currentTarget);
  const message=`Hello Mdhurm Resin Art! I'd like to request a custom piece.%0A%0AProduct: ${encodeURIComponent(data.get('product'))}%0AText: ${encodeURIComponent(data.get('text')||'None')}%0AColour: ${encodeURIComponent(data.get('colour'))}%0ANotes: ${encodeURIComponent(data.get('notes')||'None')}%0A%0APlease share the price and timeline.`;
  window.open(`https://wa.me/919815708614?text=${message}`,'_blank','noopener');
});

const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const isPhone=matchMedia('(max-width: 800px)').matches;
const cursor=document.querySelector('.cursor');
if(matchMedia('(pointer:fine)').matches&&!reduceMotion){
  window.addEventListener('pointermove',e=>{cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px'});
  document.querySelectorAll('.magnetic-image').forEach(el=>{
    el.addEventListener('mouseenter',()=>cursor.classList.add('active'));
    el.addEventListener('mouseleave',()=>cursor.classList.remove('active'));
  });
}

function fallbackMotion(){
  document.querySelector('.intro-loader').style.display='none';
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.1});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}

if(window.gsap&&window.ScrollTrigger&&!reduceMotion){
  gsap.registerPlugin(ScrollTrigger);
  gsap.set('.reveal',{opacity:1,y:0});

  const intro=gsap.timeline({defaults:{ease:'power4.out'}});
  intro.from('.loader-mark',{scale:.4,rotation:-100,opacity:0,duration:1})
    .from('.intro-loader p',{y:18,opacity:0,duration:.6},'-=.45')
    .from('.loader-line',{scaleX:0,duration:.8},'-=.55')
    .to('.intro-loader',{yPercent:-100,duration:1.1,ease:'expo.inOut',delay:.15})
    .from('.nav',{y:-90,duration:.8},'-=.45')
    .from('.hero h1 span',{yPercent:120,rotation:4,opacity:0,duration:1.1,stagger:.13},'-=.65')
    .from('.hero-text,.actions,.hero .eyebrow',{y:24,opacity:0,duration:.7,stagger:.08},'-=.65')
    .from('.photo-piece',{clipPath:'inset(100% 0 0 0 round 48% 48% 10px 10px)',scale:1.2,rotation:12,duration:1.25},'-=1.15');

  gsap.to('.scroll-progress',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.2}});
  gsap.timeline({scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}})
    .to('.photo-piece',{yPercent:38,rotation:18,scale:.72,ease:'none'},0)
    .to('.hero-copy',{yPercent:22,opacity:.12,ease:'none'},0)
    .to('.orb-one',{scale:1.45,rotation:90,ease:'none'},0)
    .to('.orb-two',{scale:.7,rotation:-70,ease:'none'},0);

  gsap.utils.toArray('.section-heading,.feature-copy,.artist-quote').forEach(block=>{
    gsap.from(block.children,{y:70,opacity:0,rotation:1.5,duration:1.15,stagger:.12,ease:'power4.out',scrollTrigger:{trigger:block,start:'top 85%',toggleActions:'play none none reverse'}});
  });

  gsap.utils.toArray('.product-card').forEach((card,i)=>{
    gsap.from(card,{y:isPhone?70:140,rotation:i%2?4:-4,scale:.88,opacity:0,duration:1.3,ease:'expo.out',scrollTrigger:{trigger:card,start:'top 91%',toggleActions:'play none none reverse'}});
    gsap.to(card.querySelector('img'),{yPercent:16,ease:'none',scrollTrigger:{trigger:card,start:'top bottom',end:'bottom top',scrub:1}});
  });

  const track=document.querySelector('#galleryTrack');
  const galleryTween=gsap.to(track,{x:()=>-(track.scrollWidth-innerWidth*(isPhone?.10:.54)),ease:'none',scrollTrigger:{trigger:'.scroll-gallery',start:'top top',end:'bottom bottom',scrub:isPhone?.65:1.1,invalidateOnRefresh:true}});
  gsap.from('.gallery-intro h2',{x:-80,opacity:0,scrollTrigger:{trigger:'.scroll-gallery',start:'top 80%',end:'top 20%',scrub:1}});
  gsap.utils.toArray('.gallery-card').forEach((card,i)=>{
    gsap.from(card,{rotation:i%2?7:-7,scale:.76,opacity:.15,ease:'none',scrollTrigger:{trigger:card,containerAnimation:galleryTween,start:'left 95%',end:'center 55%',scrub:true}});
  });

  const feature=gsap.timeline({scrollTrigger:{trigger:'.signature-scene',start:'top top',end:isPhone?'+=150%':'+=210%',pin:true,scrub:1,anticipatePin:1}});
  feature.from('.feature-art',{clipPath:'inset(48% 48% 48% 48% round 50%)',rotation:-8,scale:.7})
    .to('.feature-art img',{scale:1.2,yPercent:-8},0)
    .from('.feature-copy>*',{x:isPhone?0:100,y:isPhone?55:0,opacity:0,stagger:.16},.25);

  gsap.utils.toArray('.steps article').forEach((step,i)=>gsap.from(step,{y:80,opacity:0,duration:1,ease:'power3.out',delay:i*.08,scrollTrigger:{trigger:step,start:'top 88%',toggleActions:'play none none reverse'}}));
  gsap.from('.artist-image',{clipPath:'inset(0 0 100% 0)',scale:1.15,duration:1.5,ease:'expo.out',scrollTrigger:{trigger:'.artist',start:'top 65%',toggleActions:'play none none reverse'}});
  gsap.to('.maker-signature',{x:isPhone?80:220,rotation:2,ease:'none',scrollTrigger:{trigger:'.artist',start:'top bottom',end:'bottom top',scrub:1}});
  gsap.from('.cta h2',{scale:.6,opacity:0,letterSpacing:'-.08em',scrollTrigger:{trigger:'.cta',start:'top 85%',end:'center 55%',scrub:1}});
}else fallbackMotion();

window.addEventListener('load',()=>window.ScrollTrigger&&ScrollTrigger.refresh());
document.querySelector('#year').textContent=new Date().getFullYear();
