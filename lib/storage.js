// simple localStorage helpers + small event bus via storage event
export const STORAGE_KEYS = {
  INGREDIENTS: 'pos:ingredients',
  MENUS: 'pos:menus',
  ORDERS: 'pos:orders'
}

export function read(key){
  try{ const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : null }catch(e){return null}
}
export function write(key,val){
  localStorage.setItem(key, JSON.stringify(val))
  // localStorage setItem fires storage event only for other windows, so to notify same-tab listeners we dispatch a custom event
  window.dispatchEvent(new CustomEvent('pos:change',{detail:{key}}))
}

// helper to subscribe to changes (storage event + custom)
export function onChange(handler){
  const wrap = (e)=>{
    // storage event or custom
    handler(e)
  }
  window.addEventListener('storage',wrap)
  window.addEventListener('pos:change',wrap)
  return ()=>{ window.removeEventListener('storage',wrap); window.removeEventListener('pos:change',wrap) }
}

export function initIfEmpty(){
  if(!read(STORAGE_KEYS.INGREDIENTS)){
    write(STORAGE_KEYS.INGREDIENTS,[
      {id:'ing-1',name:'Gula',qty:20},
      {id:'ing-2',name:'Teh',qty:30},
      {id:'ing-3',name:'Kopi',qty:10}
    ])
  }
  if(!read(STORAGE_KEYS.MENUS)){
    write(STORAGE_KEYS.MENUS,[
      {id:'m-1',name:'Es Teh',price:3000,bom:[{ingredientId:'ing-2',qty:1},{ingredientId:'ing-1',qty:1}]},
      {id:'m-2',name:'Kopi Tubruk',price:7000,bom:[{ingredientId:'ing-3',qty:1},{ingredientId:'ing-1',qty:1}]}
    ])
  }
  if(!read(STORAGE_KEYS.ORDERS)) write(STORAGE_KEYS.ORDERS,[])
}