(function(){
function q(s,r){return (r||document).querySelectorAll(s)}
function fb(el,ok,t){el.classList.remove('ok','no');el.classList.add('fb',ok?'ok':'no');el.textContent=t}
/* escolha: cada item tem botões .o, um com data-ok="1" */
q('.ia[data-tipo="escolha"]').forEach(function(card){
  q('.it',card).forEach(function(it){
    q('button.o',it).forEach(function(b){b.addEventListener('click',function(){
      q('button.o',it).forEach(function(x){x.setAttribute('aria-pressed','false');x.classList.remove('ok','no')});
      b.setAttribute('aria-pressed','true');var ok=b.dataset.ok==='1';b.classList.add(ok?'ok':'no');
      var w=it.querySelector('.why');if(w)w.hidden=false;
      var f=it.querySelector('.fb');if(f)fb(f,ok,ok?'Certo!':'Ainda não. Leia a explicação e tente de novo.');
    })});
  });
});
/* selects: cada select tem data-c com o valor certo */
q('.ia[data-tipo="selects"]').forEach(function(card){
  var btn=card.querySelector('.conferir'),out=card.querySelector('.fb.total');
  if(!btn)return;
  btn.addEventListener('click',function(){
    var s=q('select',card),a=0;
    s.forEach(function(x){var ok=x.value===x.dataset.c;x.classList.remove('ok','no');x.classList.add(ok?'ok':'no');if(ok)a++});
    fb(out,a===s.length,a===s.length?'Tudo certo: '+a+' de '+s.length+'.':'Você acertou '+a+' de '+s.length+'. Os campos em vermelho podem ser revistos.');
    q('.why',card).forEach(function(w){w.hidden=false});
  });
  var lim=card.querySelector('.limpar');if(lim)lim.addEventListener('click',function(){q('select',card).forEach(function(x){x.value='';x.classList.remove('ok','no')});out.textContent='';out.classList.remove('ok','no');q('.why',card).forEach(function(w){w.hidden=true})});
});
/* linhas da ficha de observação */
q('tbody[data-rows]').forEach(function(tb){var n=+tb.dataset.rows||16,c=+tb.dataset.cols||6,h='';for(var i=0;i<n;i++){h+='<tr><td>&nbsp;</td>';for(var j=0;j<c;j++)h+='<td></td>';h+='</tr>'}tb.innerHTML=h});
q('.imprimir').forEach(function(b){b.addEventListener('click',function(){window.print()})});
})();
