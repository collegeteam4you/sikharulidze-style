const d={en:{shop:"SHOP",collections:"COLLECTIONS",about:"ABOUT",journal:"JOURNAL",signature:"SIGNATURE COLLECTION / 2026",headline:"A STUDY IN FORM AND FEMININITY.",copy:"Signature silhouettes, considered details and essentials designed for the modern woman.",discover:"Discover the collection",new:"NEW COLLECTION",view:"VIEW ALL",aboutText:"Quiet confidence. Distinct silhouette. Made to be remembered.",bag:"SHOPPING BAG",total:"TOTAL",checkout:"CHECKOUT",add:"ADD TO BAG"},ka:{shop:"მაღაზია",collections:"კოლექციები",about:"ჩვენ შესახებ",journal:"ჟურნალი",signature:"SIGNATURE კოლექცია / 2026",headline:"ფორმისა და ქალურობის ახალი ხედვა.",copy:"გამორჩეული სილუეტები, გააზრებული დეტალები და თანამედროვე ქალისთვის შექმნილი სამოსი.",discover:"აღმოაჩინე კოლექცია",new:"ახალი კოლექცია",view:"ყველას ნახვა",aboutText:"თავდაჯერებული სიმშვიდე. გამორჩეული სილუეტი. შექმნილი დასამახსოვრებლად.",bag:"კალათა",total:"ჯამი",checkout:"შეკვეთის გაფორმება",add:"კალათაში დამატება"},ru:{shop:"МАГАЗИН",collections:"КОЛЛЕКЦИИ",about:"О НАС",journal:"ЖУРНАЛ",signature:"SIGNATURE КОЛЛЕКЦИЯ / 2026",headline:"ИССЛЕДОВАНИЕ ФОРМЫ И ЖЕНСТВЕННОСТИ.",copy:"Выразительные силуэты, продуманные детали и одежда для современной женщины.",discover:"Смотреть коллекцию",new:"НОВАЯ КОЛЛЕКЦИЯ",view:"СМОТРЕТЬ ВСЕ",aboutText:"Спокойная уверенность. Выразительный силуэт. Создано, чтобы запомниться.",bag:"КОРЗИНА",total:"ИТОГО",checkout:"ОФОРМИТЬ ЗАКАЗ",add:"ДОБАВИТЬ В КОРЗИНУ"}};
const fallbackProducts=[{"id":1,"name":"SCULPTED DRESS","price":420,"photos":[]},{"id":2,"name":"SIGNATURE JACKET","price":590,"photos":[]},{"id":3,"name":"COLUMN SKIRT","price":310,"photos":[]},{"id":4,"name":"MONO TOP","price":240,"photos":[]},{"id":5,"name":"TAILORED TROUSERS","price":360,"photos":[]},{"id":6,"name":"EVENING DRESS","price":680,"photos":[]},{"id":7,"name":"NEW PIECE","price":null,"photos":[]}];
let products=fallbackProducts,lang="en",cart=[],activeProduct=null,photoIndex=0;
const e=id=>document.getElementById(id);
const labels={en:{photos:"Photos",prev:"Previous photo",next:"Next photo",close:"Close",soon:"Price to be announced",placeholder:"PRODUCT PHOTO",enlarge:"Enlarge photo",zoomIn:"Zoom in",zoomOut:"Zoom out",reset:"Reset zoom"},ka:{photos:"ფოტოები",prev:"წინა ფოტო",next:"შემდეგი ფოტო",close:"დახურვა",soon:"ფასი დაზუსტდება",placeholder:"პროდუქტის ფოტო",enlarge:"ფოტოს გადიდება",zoomIn:"გადიდება",zoomOut:"დაპატარავება",reset:"საწყისი ზომა"},ru:{photos:"Фотографии",prev:"Предыдущее фото",next:"Следующее фото",close:"Закрыть",soon:"Цена уточняется",placeholder:"ФОТО ТОВАРА",enlarge:"Увеличить фото",zoomIn:"Увеличить",zoomOut:"Уменьшить",reset:"Исходный размер"}};
function validProducts(data){return Array.isArray(data)&&data.length===7&&data.every((p,i)=>p.id===i+1&&typeof p.name==="string"&&(p.price===null||(typeof p.price==="number"&&Number.isFinite(p.price)&&p.price>=0))&&Array.isArray(p.photos)&&p.photos.length<=10&&p.photos.every(x=>typeof x==="string"&&/^images\/[a-zA-Z0-9_./-]+\.(jpg|jpeg|png|webp)$/i.test(x)&&!x.includes("..")))}
function node(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
function photoInto(parent,src,alt){const placeholder=node("div","placeholder");placeholder.append(node("span","",labels[lang].placeholder));parent.append(placeholder);if(src){const img=node("img");img.alt=alt;img.onerror=()=>img.remove();img.onload=()=>{placeholder.hidden=true};img.src=src;parent.append(img)}}
function priceText(p){return p.price===null?labels[lang].soon:"₾"+p.price}
function render(){const grid=e("products");grid.replaceChildren();for(const p of products){const card=node("article","product");const image=node("button","product-image");image.type="button";image.setAttribute("aria-label",p.name+" — "+labels[lang].photos);image.onclick=()=>openProduct(p.id);photoInto(image,p.photos[0],p.name);if(p.photos.length>1){const count=node("span","photo-count",String(p.photos.length)+" "+labels[lang].photos);image.append(count)}const info=node("div","product-info");info.append(node("span","",p.name),node("b","",priceText(p)));const addButton=node("button","add-product",d[lang].add);addButton.disabled=p.price===null;addButton.onclick=()=>add(p.id);card.append(image,info,addButton);grid.append(card)}}
function setLang(l){lang=l;document.documentElement.lang=l;document.querySelectorAll("[data-i18n]").forEach(x=>{if(d[l][x.dataset.i18n])x.textContent=d[l][x.dataset.i18n]});render();cartRender();if(activeProduct)renderGallery()}
function openProduct(id){activeProduct=products.find(p=>p.id===id);photoIndex=0;renderGallery();e("productDialog").showModal()}
function movePhoto(offset){if(!activeProduct||activeProduct.photos.length<2)return;photoIndex=(photoIndex+offset+activeProduct.photos.length)%activeProduct.photos.length;renderGallery()}
function renderGallery(){const p=activeProduct;if(!p)return;e("galleryTitle").textContent=p.name;e("galleryPrice").textContent=priceText(p);e("galleryMain").replaceChildren();photoInto(e("galleryMain"),p.photos[photoIndex],p.name+" "+(photoIndex+1));e("galleryMain").disabled=!p.photos[photoIndex];e("galleryMain").ariaLabel=labels[lang].enlarge;e("galleryZoomHint").hidden=!p.photos[photoIndex];e("galleryPrev").ariaLabel=labels[lang].prev;e("galleryNext").ariaLabel=labels[lang].next;e("galleryClose").ariaLabel=labels[lang].close;e("galleryPrev").hidden=e("galleryNext").hidden=p.photos.length<2;e("galleryPosition").textContent=p.photos.length? (photoIndex+1)+" / "+p.photos.length:"";const thumbs=e("galleryThumbs");thumbs.replaceChildren();p.photos.forEach((src,i)=>{const btn=node("button","gallery-thumb");btn.type="button";btn.setAttribute("aria-label",labels[lang].photos+" "+(i+1));btn.setAttribute("aria-pressed",String(i===photoIndex));photoInto(btn,src,p.name+" "+(i+1));btn.onclick=()=>{photoIndex=i;renderGallery()};thumbs.append(btn)});e("galleryAdd").textContent=d[lang].add;e("galleryAdd").disabled=p.price===null}
function add(id){const p=products.find(p=>p.id===id);if(!p||p.price===null)return;cart.push(p);cartRender();openCart()}
function cartRender(){e("count").textContent=cart.length;e("cartItems").replaceChildren();cart.forEach((p,i)=>{const row=node("div","cart-row"),end=node("span","","₾"+p.price+" "),remove=node("button","","×");remove.onclick=()=>removeItem(i);end.append(remove);row.append(node("span","",p.name),end);e("cartItems").append(row)});e("total").textContent="₾"+cart.reduce((s,p)=>s+p.price,0)}
function removeItem(i){cart.splice(i,1);cartRender()}
function openCart(){e("cart").classList.add("open");e("shade").classList.add("on")}
function closeCart(){e("cart").classList.remove("open");e("shade").classList.remove("on")}
e("lang").onchange=x=>setLang(x.target.value);e("cartBtn").onclick=openCart;e("closeCart").onclick=closeCart;e("shade").onclick=closeCart;e("galleryClose").onclick=()=>e("productDialog").close();e("galleryPrev").onclick=()=>movePhoto(-1);e("galleryNext").onclick=()=>movePhoto(1);e("galleryAdd").onclick=()=>{const id=activeProduct.id;e("productDialog").close();add(id)};e("productDialog").addEventListener("close",()=>{activeProduct=null});e("productDialog").addEventListener("keydown",x=>{if(x.key==="ArrowLeft")movePhoto(-1);if(x.key==="ArrowRight")movePhoto(1)});e("productDialog").addEventListener("click",x=>{if(x.target===e("productDialog"))e("productDialog").close()});render();
fetch("products.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("Catalog unavailable");return r.json()}).then(data=>{if(validProducts(data)){products=data;render()}}).catch(()=>{});

/* Full-screen product image viewer, using the original image without recompression. */
let zoomLevel=1,drag=null;
const zoomDialog=e("zoomDialog"),zoomViewport=e("zoomViewport"),zoomImage=e("zoomImage");
function updateZoom(level,keepCenter=true){
  if(!zoomImage.naturalWidth||!zoomViewport.clientWidth)return;
  const oldW=zoomImage.offsetWidth,oldH=zoomImage.offsetHeight;
  const cx=oldW? (zoomViewport.scrollLeft+zoomViewport.clientWidth/2)/Math.max(oldW,zoomViewport.clientWidth):.5;
  const cy=oldH? (zoomViewport.scrollTop+zoomViewport.clientHeight/2)/Math.max(oldH,zoomViewport.clientHeight):.5;
  zoomLevel=Math.min(4,Math.max(1,level));
  const fit=Math.min(zoomViewport.clientWidth/zoomImage.naturalWidth,zoomViewport.clientHeight/zoomImage.naturalHeight,1);
  zoomImage.style.width=Math.round(zoomImage.naturalWidth*fit*zoomLevel)+"px";
  zoomImage.style.height=Math.round(zoomImage.naturalHeight*fit*zoomLevel)+"px";
  e("zoomReset").textContent=Math.round(zoomLevel*100)+"%";
  e("zoomOut").disabled=zoomLevel===1;e("zoomIn").disabled=zoomLevel===4;
  zoomViewport.classList.toggle("is-zoomed",zoomLevel>1);
  zoomViewport.scrollLeft=(keepCenter?cx:.5)*Math.max(zoomImage.offsetWidth,zoomViewport.clientWidth)-zoomViewport.clientWidth/2;
  zoomViewport.scrollTop=(keepCenter?cy:.5)*Math.max(zoomImage.offsetHeight,zoomViewport.clientHeight)-zoomViewport.clientHeight/2;
}
function openZoom(){
  const src=activeProduct?.photos[photoIndex];if(!src)return;
  zoomLevel=1;zoomImage.alt=activeProduct.name+" "+(photoIndex+1);
  zoomDialog.ariaLabel=labels[lang].enlarge;
  e("zoomIn").ariaLabel=labels[lang].zoomIn;e("zoomOut").ariaLabel=labels[lang].zoomOut;
  e("zoomReset").ariaLabel=labels[lang].reset;e("zoomClose").ariaLabel=labels[lang].close;
  zoomImage.style.width="";zoomImage.style.height="";
  zoomDialog.showModal();zoomImage.src=src;
  if(zoomImage.complete&&zoomImage.naturalWidth)updateZoom(1,false);
}
zoomImage.onload=()=>{if(zoomDialog.open)updateZoom(1,false)};
e("galleryMain").onclick=openZoom;
e("zoomIn").onclick=()=>updateZoom(zoomLevel+.5);
e("zoomOut").onclick=()=>updateZoom(zoomLevel-.5);
e("zoomReset").onclick=()=>updateZoom(1,false);
e("zoomClose").onclick=()=>zoomDialog.close();
zoomDialog.addEventListener("close",()=>{drag=null;zoomViewport.classList.remove("dragging");zoomImage.removeAttribute("src");if(e("productDialog").open)e("galleryMain").focus()});
zoomViewport.addEventListener("dblclick",()=>updateZoom(zoomLevel===1?2:1,false));
zoomViewport.addEventListener("pointerdown",x=>{if(x.pointerType!=="mouse"||x.button!==0||zoomLevel===1)return;drag={id:x.pointerId,x:x.clientX,y:x.clientY,left:zoomViewport.scrollLeft,top:zoomViewport.scrollTop};zoomViewport.setPointerCapture(x.pointerId);zoomViewport.classList.add("dragging")});
zoomViewport.addEventListener("pointermove",x=>{if(!drag||x.pointerId!==drag.id)return;zoomViewport.scrollLeft=drag.left+drag.x-x.clientX;zoomViewport.scrollTop=drag.top+drag.y-x.clientY});
function endDrag(){drag=null;zoomViewport.classList.remove("dragging")}
zoomViewport.addEventListener("pointerup",endDrag);zoomViewport.addEventListener("pointercancel",endDrag);zoomViewport.addEventListener("lostpointercapture",endDrag);
zoomDialog.addEventListener("keydown",x=>{if(x.key==="+"||x.key==="="){x.preventDefault();updateZoom(zoomLevel+.5)}else if(x.key==="-"){x.preventDefault();updateZoom(zoomLevel-.5)}else if(x.key==="0"){x.preventDefault();updateZoom(1,false)}});
window.addEventListener("resize",()=>{if(zoomDialog.open)updateZoom(zoomLevel,false)});
