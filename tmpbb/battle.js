(function(){
  document.documentElement.classList.add('js');
  var open=Date.parse('2026-12-06T18:00:00+01:00'), close=Date.parse('2027-01-03T23:59:00+01:00');
  function txt(){
    var n=Date.now();
    if(n<open){
      var m=Math.round((open-n)/60000), h=Math.floor(m/60), d=Math.floor(h/24);
      var left = d>=2 ? 'over '+d+' dagen' : h>=1 ? 'over '+h+' uur' : 'over '+Math.max(1,m)+' min';
      return 'Aanmelden opent <b>zo 6 dec 18.00</b>, '+left;
    }
    if(n<=close) return '<b>Aanmelden is open</b> t/m zo 3 jan 23.59';
    return '<b>Aanmelden is gesloten</b>';
  }
  function upd(){var t=txt();document.querySelectorAll('[data-when]').forEach(function(e){e.innerHTML=t;});}
  upd(); setInterval(upd,60000);
  var g=document.querySelectorAll('.genres > .g');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.2});
    g.forEach(function(x){io.observe(x);});
    var s=document.querySelector('.stick'), hero=document.querySelector('.hero .cta');
    new IntersectionObserver(function(es){s.classList.toggle('on',!es[0].isIntersecting);}).observe(hero);
  } else g.forEach(function(x){x.classList.add('in');});
})();
