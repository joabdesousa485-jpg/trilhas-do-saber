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

/* Projetos por ano e aba ativa visível no celular */
(function(){
  document.querySelectorAll('.ts-anos-btns').forEach(function(g){
    var box=g.parentNode;
    g.addEventListener('click',function(e){
      var b=e.target.closest('button[data-ano]'); if(!b)return;
      g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
      box.querySelectorAll('.ts-ano-grupo').forEach(function(d){d.hidden=d.getAttribute('data-ano')!==b.getAttribute('data-ano');});
    });
  });
  function ver(tl){
    var a=tl.querySelector('[aria-selected="true"]');
    if(a&&tl.scrollWidth>tl.clientWidth){var l=a.offsetLeft-tl.offsetLeft-16;tl.scrollTo?tl.scrollTo({left:l,behavior:'smooth'}):(tl.scrollLeft=l);}
  }
  document.querySelectorAll('[role="tablist"]').forEach(function(tl){
    tl.addEventListener('click',function(){setTimeout(function(){ver(tl);},40);});
  });
})();
