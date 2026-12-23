const products = [
  {name:'Fragrance No. 01',number:'01',description:'Golden light, captured in a moment.',notes:'Bergamot · Amber · Cedar',price:'₹4,800',tone:'amber'},
  {name:'Fragrance No. 02',number:'02',description:'A little mystery after the sun goes down.',notes:'Black pepper · Violet · Vetiver',price:'₹5,200',tone:'smoke'},
  {name:'Fragrance No. 03',number:'03',description:'A quiet warmth, softened by light.',notes:'Amber · Iris · Woods',price:'₹4,800',tone:'clear'},
  {name:'Fragrance No. 04',number:'04',description:'Soft petals with a confident heart.',notes:'Rose · Peony · Musk',price:'₹4,600',tone:'rose'},
  {name:'Fragrance No. 05',number:'05',description:'The beautiful stillness of the unknown.',notes:'Incense · Leather · Patchouli',price:'₹5,400',tone:'dark'}
];
const chapters = [
  {scene:'origin',title:'The <em>origin.</em>',description:'Every fragrance begins with a feeling — a place, a memory, a moment worth keeping.'},
  {scene:'palette',title:'The <em>palette.</em>',description:'Rare materials and unexpected notes are gathered, each chosen for the character it brings.'},
  {scene:'composition',title:'The <em>composition.</em>',description:'The notes are layered, tested and patiently balanced until every element belongs.'},
  {scene:'finish',title:'The <em>final form.</em>',description:'The finished fragrance is rested, refined and carefully dressed in its signature bottle.'}
];
const cabinet = document.querySelector('.cabinet');
const intro = document.getElementById('intro');
const modal = document.getElementById('productModal');
let selected = 2, cartCount = 0, toastTimer, activeChapter = 0;
const cart = {};
const bagPanel = document.getElementById('bagPanel');
function openCabinet(){
  cabinet.classList.add('open');
  const toggle=document.getElementById('closeCabinet');
  toggle.innerHTML='Close cabinet <span>×</span>';
  toggle.setAttribute('aria-expanded','false');
  bagPanel.classList.remove('visible');bagPanel.setAttribute('aria-hidden','true');
}
function closeCabinet(){
  cabinet.classList.remove('open');
  const toggle=document.getElementById('closeCabinet');
  toggle.innerHTML='Open cabinet <span>↗</span>';
  toggle.setAttribute('aria-expanded','true');
  renderBag();
  bagPanel.classList.add('visible');bagPanel.setAttribute('aria-hidden','false');
}
function renderBag(){
  const entries=Object.entries(cart).filter(([,qty])=>qty>0);
  const items=document.getElementById('bagItems');
  items.innerHTML=entries.length?entries.map(([index,qty])=>{
    const p=products[Number(index)];
    return `<div class="bag-item"><div><b>${p.name}</b><small>NO. ${p.number} · ${p.price}</small></div><span>× ${qty}</span></div>`;
  }).join(''):'<p class="bag-empty">Your bag is waiting for its first fragrance.</p>';
  const total=entries.reduce((sum,[index,qty])=>sum+Number(products[Number(index)].price.replace(/[^0-9]/g,''))*qty,0);
  document.getElementById('bagSummary').textContent=`${cartCount} item${cartCount===1?'':'s'}`;
  document.getElementById('bagTotal').textContent='₹'+total.toLocaleString('en-IN');
}
function setChapter(index){
  activeChapter=Math.max(0,Math.min(3,index));
  const chapter=chapters[activeChapter];
  const visual=document.getElementById('storyVisual');
  visual.dataset.scene=chapter.scene;
  document.getElementById('storyTitle').innerHTML=chapter.title;
  document.getElementById('storyDescription').textContent=chapter.description;
  document.getElementById('sceneCounter').textContent=`0${activeChapter+1} / 04`;
  document.getElementById('storyProgress').style.width=`${(activeChapter+1)*25}%`;
  document.querySelectorAll('.story-step').forEach((button,i)=>button.classList.toggle('active',i===activeChapter));
}
function chooseProduct(index){
  selected=index;const p=products[index];
  document.getElementById('productNumber').textContent=`ELORA — NO. ${p.number}`;
  document.getElementById('productName').textContent=p.name;
  document.getElementById('productDescription').textContent=p.description;
  document.getElementById('productNotes').textContent=p.notes;
  document.getElementById('productPrice').textContent=p.price;
  document.getElementById('storyNumber').textContent=p.number;
  document.getElementById('productVisual').innerHTML=`<div class="large-bottle ${p.tone}"><span></span></div>`;
  modal.classList.add('visible');modal.setAttribute('aria-hidden','false');
}
function closeModal(){modal.classList.remove('visible');modal.setAttribute('aria-hidden','true')}
function renderCollection(){
  const grid=document.getElementById('collectionGrid');
  grid.innerHTML=products.map((p,i)=>`<button class="collection-item" data-product="${i}"><div class="collection-bottle"><span class="bottle bottle-${p.tone}"><i></i></span></div><h3>${p.name}</h3><p>${p.notes}</p><strong>${p.price}</strong></button>`).join('');
  grid.querySelectorAll('[data-product]').forEach(el=>el.addEventListener('click',()=>chooseProduct(Number(el.dataset.product))));
}
document.querySelectorAll('#bottles [data-product]').forEach(el=>el.addEventListener('click',()=>chooseProduct(Number(el.dataset.product))));
document.getElementById('closeCabinet').addEventListener('click',()=>cabinet.classList.contains('open')?closeCabinet():openCabinet());
document.getElementById('bagPanelClose').addEventListener('click',()=>{bagPanel.classList.remove('visible');bagPanel.setAttribute('aria-hidden','true')});
document.getElementById('discoverButton').addEventListener('click',()=>document.getElementById('collection').scrollIntoView({behavior:'smooth'}));
document.querySelectorAll('.story-step').forEach(button=>button.addEventListener('click',()=>setChapter(Number(button.dataset.step))));
document.getElementById('storyLink').addEventListener('click',()=>{closeModal();document.getElementById('story').scrollIntoView({behavior:'smooth'});setChapter(0)});
document.getElementById('modalClose').addEventListener('click',closeModal);
document.getElementById('modalBackdrop').addEventListener('click',closeModal);
document.getElementById('addToCart').addEventListener('click',()=>{cart[selected]=(cart[selected]||0)+1;cartCount++;document.getElementById('cartCount').textContent=cartCount;renderBag();const toast=document.getElementById('toast');toast.textContent=`${products[selected].name} added to your bag`;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200)});
document.getElementById('cartButton').addEventListener('click',()=>{renderBag();bagPanel.classList.toggle('visible');bagPanel.setAttribute('aria-hidden',bagPanel.classList.contains('visible')?'false':'true')});
// Mouse wheel over the cinematic scene advances through the four chapters.
document.getElementById('storyVisual').addEventListener('wheel',event=>{if(Math.abs(event.deltaY)<18)return;event.preventDefault();setChapter(activeChapter+(event.deltaY>0?1:-1))},{passive:false});
renderCollection();setChapter(0);
window.addEventListener('load',()=>{setTimeout(()=>intro.classList.add('hidden'),2300);setTimeout(openCabinet,2900)});
