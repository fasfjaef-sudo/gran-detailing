(() => {
'use strict';
const services={polish:{name:'Полировка кузова',prices:[12000,15000,17000],time:['около 1 дня','1–2 дня','1–2 дня']},ceramic:{name:'Керамическое покрытие',prices:[19000,23000,26000],time:['около 2 дней','2–3 дня','2–3 дня']},interior:{name:'Химчистка салона',prices:[9000,11000,13500],time:['около 1 дня','около 1 дня','1–2 дня']}};
const sizes=['sedan','crossover','suv'], labels=['Седан','Кроссовер','Большой SUV'];
const $=id=>document.getElementById(id), form=$('form'),svc=$('svc'),fmt=new Intl.NumberFormat('ru-RU');
const picker=$('svc-picker'), trigger=$('svc-trigger'), popup=$('svc-options'), opts=popup?Array.from(popup.querySelectorAll('[data-choice]')):[];
const pickerReady=picker&&trigger&&popup&&opts.length===Object.keys(services).length;
let active=0,expanded=false;
function sizeIndex(){return Math.max(0,sizes.indexOf(form.querySelector('input[name="size"]:checked').value));}
function selectedIndex(){return Math.max(0,opts.findIndex(el=>el.dataset.choice===svc.value));}
function get(){const i=sizeIndex(),s=services[svc.value];return {name:s.name,size:labels[i],price:fmt.format(s.prices[i])+' ₽',time:s.time[i]};}
function syncPicker(){
  if(!pickerReady)return;
  const i=sizeIndex(),s=services[svc.value];
  $('svc-value').textContent=s.name;$('svc-price').textContent='от '+fmt.format(s.prices[i])+' ₽';
  $('svc-icon-use').setAttribute('href','#svc-'+svc.value);
  for(const opt of opts){
    opt.setAttribute('aria-selected',String(opt.dataset.choice===svc.value));
    opt.querySelector('[data-choice-price]').textContent='от '+fmt.format(services[opt.dataset.choice].prices[i])+' ₽';
  }
}
function update(){const s=get();$('price').textContent=s.price;$('desc').textContent=s.name+' · '+s.size;$('time').textContent=s.time;$('status').textContent='';syncPicker();}
function highlight(index){
  active=Math.max(0,Math.min(opts.length-1,index));
  opts.forEach((op,i)=>op.classList.toggle('is-active',expanded&&i===active));
  if(expanded)trigger.setAttribute('aria-activedescendant',opts[active].id);
}
function setOpen(value){
  if(!pickerReady)return;
  expanded=value;trigger.setAttribute('aria-expanded',String(value));popup.hidden=!value;
  if(value)highlight(selectedIndex());else{trigger.removeAttribute('aria-activedescendant');opts.forEach(o=>o.classList.remove('is-active'));}
}
function choose(key,returnFocus=false){
  if(!Object.prototype.hasOwnProperty.call(services,key))return;
  svc.value=key;update();setOpen(false);if(returnFocus&&pickerReady)trigger.focus();
}
form.addEventListener('change',update);
form.addEventListener('submit',e=>e.preventDefault());
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>choose(a.dataset.service)));
if(pickerReady){
  svc.hidden=true;$('svc-native-label').hidden=true;picker.hidden=false;
  trigger.addEventListener('click',()=>setOpen(!expanded));
  trigger.addEventListener('keydown',e=>{
    switch(e.key){
      case 'Tab':setOpen(false);return;
      case 'Escape':if(expanded){e.preventDefault();e.stopPropagation();setOpen(false);}return;
      case 'ArrowDown':case 'ArrowUp':
        e.preventDefault();if(!expanded)setOpen(true);else highlight(active+(e.key==='ArrowDown'?1:-1));return;
      case 'Home':case 'End':
        e.preventDefault();if(!expanded)setOpen(true);highlight(e.key==='Home'?0:opts.length-1);return;
      case 'Enter':case ' ':
        e.preventDefault();if(expanded)choose(opts[active].dataset.choice,true);else setOpen(true);return;
    }
  });
  popup.addEventListener('mousedown',e=>e.preventDefault());
  opts.forEach((op,i)=>{
    op.addEventListener('click',()=>choose(op.dataset.choice,true));
    op.addEventListener('pointerenter',()=>{if(expanded)highlight(i);});
  });
  document.addEventListener('pointerdown',e=>{if(expanded&&!picker.contains(e.target))setOpen(false);});
  picker.addEventListener('focusout',e=>{if(expanded&&e.relatedTarget&&!picker.contains(e.relatedTarget))setOpen(false);});
}
$('save').addEventListener('click',()=>{const s=get(), body=['ГРАНЬ / ДЕМО-РАСЧЁТ',s.name+' · '+s.size,'Ориентир: от '+s.price,'Время работы: '+s.time,'','Вымышленное ателье. Цены иллюстративные. Это не запись и не заявка.'].join('\r\n'),url=URL.createObjectURL(new Blob(['\uFEFF',body],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='gran-raschet.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);$('status').textContent='Файл подготовлен.';});
update();
const compare=$('compare'), stage=$('scan-stage');
function compareUpdate(){const v=Number(compare.value);stage.closest('.inspection').style.setProperty('--split',v+'%');$('scan-reading').textContent=v+'%';document.querySelectorAll('[data-compare]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.compare)===v)));}
compare.addEventListener('input',compareUpdate);
document.querySelectorAll('[data-compare]').forEach(b=>b.addEventListener('click',()=>{compare.value=b.dataset.compare;compareUpdate();}));
compareUpdate();
})();
;(() => {
  const menu=document.querySelector('.mobile-nav');
  if(!menu)return;
  menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>menu.open=false));
  menu.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.open=false;menu.querySelector('summary').focus();}});
})();
;(() => {
  const img=document.getElementById('hero-image'),source=document.getElementById('hero-render');
  if(!img||!source)return;
  function fallback(){if(source.parentNode){source.remove();img.src='./media/studio-coupe.webp';}}
  img.addEventListener('error',fallback,{once:true});
  if(img.complete&&img.naturalWidth===0)fallback();
})();

;(() => {
  document.querySelectorAll('img[data-fallback]').forEach(img=>{
    function fallback(){const source=img.dataset.fallback;if(source){delete img.dataset.fallback;img.src=source;}}
    img.addEventListener('error',fallback,{once:true});
    if(img.complete&&img.naturalWidth===0)fallback();
  });
  const clean=document.getElementById('diagnostic-base'),before=document.getElementById('diagnostic-before'),scratches=document.getElementById('diagnostic-scratches');
  if(!clean||!before||!scratches)return;
  let failed=false;
  function fallback(){if(failed)return;failed=true;clean.src='./media/panel.svg';before.src='./media/panel-defects.svg';scratches.hidden=true;}
  [clean,before,scratches].forEach(img=>img.addEventListener('error',fallback,{once:true}));
  if([clean,before,scratches].some(img=>img.complete&&img.naturalWidth===0))fallback();
})();
