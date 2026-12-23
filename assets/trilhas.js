/* Trilhas do Saber — acessibilidade das abas e ajustes comuns */
(function(){
  function ativo(b){
    return b.classList.contains('ativa')||b.classList.contains('active')||b.classList.contains('on')||
      b.getAttribute('aria-current')==='page'||b.getAttribute('aria-current')==='true'||b.getAttribute('aria-selected')==='true';
  }
  function marcar(nav){
    var bs=nav.querySelectorAll(':scope > button, :scope > a');
    bs.forEach(function(b){b.setAttribute('aria-selected',ativo(b)?'true':'false');});
    var a=nav.querySelector(':scope > [aria-selected="true"]');
    if(a&&a.scrollIntoView&&nav.scrollWidth>nav.clientWidth){
      var l=a.offsetLeft-nav.offsetLeft-16;nav.scrollTo?nav.scrollTo({left:l,behavior:'smooth'}):(nav.scrollLeft=l);
    }
  }
  document.querySelectorAll('nav.abas, nav.menu').forEach(function(nav){
    if(!nav.querySelector(':scope > button'))return;
    nav.setAttribute('role','tablist');
    nav.querySelectorAll(':scope > button').forEach(function(b){b.setAttribute('role','tab');});
    marcar(nav);
    nav.addEventListener('click',function(){setTimeout(function(){marcar(nav);},30);});
    if(window.MutationObserver){
      new MutationObserver(function(){marcar(nav);}).observe(nav,{subtree:true,attributes:true,attributeFilter:['class','aria-current']});
    }
  });
})();
