const products = [
  {name:'Fragrance No. 01',number:'01',description:'Golden light, captured in a moment.',notes:'Bergamot · Amber · Cedar',price:'₹4,800',tone:'amber',mood:'A warm, luminous beginning.'},
  {name:'Fragrance No. 02',number:'02',description:'A little mystery after the sun goes down.',notes:'Black pepper · Violet · Vetiver',price:'₹5,200',tone:'smoke',mood:'Deep, quiet and magnetic.'},
  {name:'Fragrance No. 03',number:'03',description:'A quiet warmth, softened by light.',notes:'Amber · Iris · Woods',price:'₹4,800',tone:'clear',mood:'An intimate kind of elegance.'},
  {name:'Fragrance No. 04',number:'04',description:'Soft petals with a confident heart.',notes:'Rose · Peony · Musk',price:'₹4,600',tone:'rose',mood:'A floral story with depth.'},
  {name:'Fragrance No. 05',number:'05',description:'The beautiful stillness of the unknown.',notes:'Incense · Leather · Patchouli',price:'₹5,400',tone:'dark',mood:'A bold, lasting impression.'}
];
const cabinet = document.querySelector('.cabinet');
const intro = document.getElementById('intro');
const modal = document.getElementById('productModal');
let selected = 2;
let cartCount = 0;
let toastTimer;
function openCabinet(){cabinet.classList.add('open');document.getElementById('closeCabinet').classList.remove('is-hidden')}
function closeCabinet(){cabinet.classList.remove('open')}
function chooseProduct(index){selected=index;const p=products[index];document.getElementById('productNumber').textContent=`ELORA — NO. ${p.number}`;document.getElementById('productName').textContent=p.name;document.getElementById('productDescription').textContent=p.description;document.getElementById('productNotes').textContent=p.notes;document.getElementById('productPrice').textContent=p.price;document.getElementById('storyNumber').textContent=p.number;document.getElementById('storyLead').textContent=p.description;document.getElementById('productVisual').innerHTML=`<div class="large-bottle ${p.tone}"><span></span></div>`;modal.classList.add('visible');modal.setAttribute('aria-hidden','false')}
function closeModal(){modal.classList.remove('visible');modal.setAttribute('aria-hidden','true')}
function renderCollection(){const grid=document.getElementById('collectionGrid');grid.innerHTML=products.map((p,i)=>`<button class="collection-item" data-product="${i}"><div class="collection-bottle"><span class="bottle bottle-${p.tone}"><i></i></span></div><h3>${p.name}</h3><p>${p.notes}</p><strong>${p.price}</strong></button>`).join('');grid.querySelectorAll('[data-product]').forEach(el=>el.addEventListener('click',()=>chooseProduct(Number(el.dataset.product))))}
document.querySelectorAll('#bottles [data-product]').forEach(el=>el.addEventListener('click',()=>chooseProduct(Number(el.dataset.product))));
document.getElementById('closeCabinet').addEventListener('click',closeCabinet);
document.getElementById('discoverButton').addEventListener('click',()=>document.getElementById('collection').scrollIntoView({behavior:'smooth'}));
document.getElementById('storyLink').addEventListener('click',()=>{closeModal();document.getElementById('story').scrollIntoView({behavior:'smooth'});});
document.getElementById('modalClose').addEventListener('click',closeModal);
document.getElementById('modalBackdrop').addEventListener('click',closeModal);
document.getElementById('addToCart').addEventListener('click',()=>{cartCount++;document.getElementById('cartCount').textContent=cartCount;const toast=document.getElementById('toast');toast.textContent=`${products[selected].name} added to your bag`;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200)});
document.getElementById('cartButton').addEventListener('click',()=>{const toast=document.getElementById('toast');toast.textContent=cartCount?`${cartCount} item${cartCount===1?'':'s'} in your bag`:'Your bag is currently empty';toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200)});
renderCollection();
window.addEventListener('load',()=>{setTimeout(()=>intro.classList.add('hidden'),2300);setTimeout(openCabinet,2900)});
