import {reactive, watch} from 'vue'
import seed from './data.json'
const key='upbike-store-v1'
const initial=()=>JSON.parse(JSON.stringify(seed))
let saved
try {saved=JSON.parse(localStorage.getItem(key))}catch{}
export const db=reactive(saved?{...initial(),...saved}:initial())
export const session=reactive({cart:JSON.parse(localStorage.getItem('upbike-cart')||'[]'),wishlist:JSON.parse(localStorage.getItem('upbike-wishlist')||'[]')})
watch(db,()=>localStorage.setItem(key,JSON.stringify(db)),{deep:true})
watch(session,()=>{localStorage.setItem('upbike-cart',JSON.stringify(session.cart));localStorage.setItem('upbike-wishlist',JSON.stringify(session.wishlist))},{deep:true})
export const money=n=>new Intl.NumberFormat('mn-MN').format(Number(n)||0)+' ₮'
export const id=()=>Date.now()+Math.floor(Math.random()*1000)
export function reset(){Object.assign(db,initial());session.cart=[];session.wishlist=[]}
export function track(page){db.pageViews[page]=(db.pageViews[page]||0)+1;const d=db.daily[(new Date().getDay()+6)%7];if(d)d.views++}
export function addCart(p,qty=1){const line=session.cart.find(x=>x.id===p.id);let count=(line?.qty||0)+qty;if(count>p.stock)return false;if(line)line.qty=count;else session.cart.push({id:p.id,qty});return true}
export function toggleWish(pid){const i=session.wishlist.indexOf(pid);i<0?session.wishlist.push(pid):session.wishlist.splice(i,1)}
export const statuses=['Шинэ','Бэлтгэж буй','Хүргэлтэд','Хүргэгдсэн','Цуцлагдсан']

export function tileStyle(t){
 const p=typeof t==='object'?t:null, n=Number(p?p.tile:t)||0
 if(p?.image)return {backgroundImage:'url("'+p.image.replace(/"/g,'%22')+'")',backgroundSize:p.image.startsWith('/images/journal')?'cover':'contain',backgroundPosition:'center'}
 const tile=n%9
 return {backgroundImage:n>=9?"url('/images/tools.png')":"url('/images/products.png')",backgroundPosition:(tile%3)*50+'% '+Math.floor(tile/3)*50+'%'}
}
