/* KHANS 3D effects - only touches #page-home; any error is swallowed so the site never breaks */
(function(){
  try{
    var home=document.getElementById('page-home');
    if(!home)return;
    var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    var touch=('ontouchstart' in window);

    var cards=home.querySelectorAll('[class*="card"],[class*="service"],[class*="tile"]');
    cards.forEach(function(c){
      c.classList.add('k3d-card','k3d-reveal');
      if(reduce||touch)return;
      c.addEventListener('mousemove',function(e){
        var r=c.getBoundingClientRect();
        var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        c.style.transform='translateY(-8px) rotateX('+(-y*8)+'deg) rotateY('+(x*8)+'deg)';
      });
      c.addEventListener('mouseleave',function(){c.style.transform='';});
    });

    var hero=home.firstElementChild;
    if(hero){
      hero.classList.add('k3d-hero');
      var layers=hero.querySelectorAll('img,h1,h2');
      layers.forEach(function(l){l.classList.add('k3d-layer');});
      if(!reduce){
        window.addEventListener('scroll',function(){
          var y=window.scrollY||0;
          layers.forEach(function(l,i){
            l.style.transform='translate3d(0,'+(y*(0.06+i*0.03))+'px,0)';
          });
        },{passive:true});
      }
    }

    if('IntersectionObserver' in window){
      var io=new IntersectionObserver(function(es){
        es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('k3d-in');io.unobserve(e.target);}});
      },{threshold:.12});
      home.querySelectorAll('.k3d-reveal').forEach(function(el){io.observe(el);});
    }else{
      home.querySelectorAll('.k3d-reveal').forEach(function(el){el.classList.add('k3d-in');});
    }
  }catch(err){console.warn('KHANS 3D skipped',err);}
})();
