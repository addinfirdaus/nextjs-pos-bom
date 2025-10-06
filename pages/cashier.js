import React, {useEffect,useState} from 'react'
import {read,write,STORAGE_KEYS,onChange} from '../lib/storage'

function canSell(menu, ingredients){
  for(const b of menu.bom){
    const ing = ingredients.find(i=>i.id===b.ingredientId)
    if(!ing || ing.qty < b.qty) return false
  }
  return true
}

export default function Cashier(){
  const [mounted, setMounted] = useState(false)
  const [ingredients,setIngredients] = useState([])
  const [menus,setMenus] = useState([])
  const [orders,setOrders] = useState([])
  const [notif,setNotif] = useState([])

  useEffect(()=>{
    setMounted(true)
    setIngredients(read(STORAGE_KEYS.INGREDIENTS)||[])
    setMenus(read(STORAGE_KEYS.MENUS)||[])
    setOrders(read(STORAGE_KEYS.ORDERS)||[])
    const unsub = onChange(()=>{
      setIngredients(read(STORAGE_KEYS.INGREDIENTS)||[])
      setMenus(read(STORAGE_KEYS.MENUS)||[])
      setOrders(read(STORAGE_KEYS.ORDERS)||[])
    })
    return unsub
  },[])

  useEffect(()=>{
    function onStorage(e){
      if(e?.key === STORAGE_KEYS.ORDERS || e?.detail?.key === STORAGE_KEYS.ORDERS){
        setNotif(n=>[...n, 'Ada pesanan baru'])
      }
    }
    window.addEventListener('storage', onStorage)
    window.addEventListener('pos:change', onStorage)
    return ()=>{ 
      window.removeEventListener('storage',onStorage) 
      window.removeEventListener('pos:change',onStorage)
    }
  },[])

  function makeOrder(menu){
    if(!canSell(menu,ingredients)) return alert('Tidak tersedia')
    const newIngs = ingredients.map(i=>{
      const bom = menu.bom.find(b=>b.ingredientId===i.id)
      return bom ? {...i, qty: i.qty - bom.qty} : i
    })
    write(STORAGE_KEYS.INGREDIENTS,newIngs)

    const newOrders = [
      ...orders,
      { 
        id: Date.now(), 
        menuName: menu.name, 
        price: menu.price, 
        createdAt: new Date().toLocaleString()
      }
    ]
    write(STORAGE_KEYS.ORDERS,newOrders)
    setNotif(n=>[...n, `Order diterima: ${menu.name}`])
  }

  if (!mounted) return null

  return (
    <div className="container">
      <h1 style={{marginBottom:16}}>💳 Kasir</h1>
      <div style={{display:'flex',gap:20}}>
        <div style={{flex:1}} className="card">
          <h3 style={{marginBottom:12}}>🍽 Menu</h3>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill, minmax(180px,1fr))',gap:16}}>
            {menus.map(m=>{
              const ok = canSell(m,ingredients)
              return (
                <div key={m.id} 
                     style={{
                       border:'1px solid #ddd',
                       borderRadius:12,
                       background:'#fff',
                       boxShadow:'0 2px 6px rgba(0,0,0,0.08)',
                       overflow:'hidden',
                       display:'flex',
                       flexDirection:'column',
                       justifyContent:'space-between',
                       cursor: ok ? 'pointer':'not-allowed',
                       transition:'transform 0.2s ease, box-shadow 0.2s ease'
                     }}
                     onMouseEnter={e=>{
                       e.currentTarget.style.transform = ok ? 'scale(1.03)' : 'none'
                       e.currentTarget.style.boxShadow = ok ? '0 6px 16px rgba(0,0,0,0.15)' : '0 2px 6px rgba(0,0,0,0.08)'
                     }}
                     onMouseLeave={e=>{
                       e.currentTarget.style.transform = 'none'
                       e.currentTarget.style.boxShadow = '0 2px 6px rgba(0,0,0,0.08)'
                     }}
                >
                  {m.image && (
                    <img 
                      src={m.image} 
                      alt={m.name} 
                      style={{width:'100%', height:120, objectFit:'cover'}} 
                    />
                  )}
                  <div style={{padding:12, flex:1}}>
                    <div style={{fontWeight:600, fontSize:16, marginBottom:6}}>{m.name}</div>
                    <div style={{fontSize:14, color:'#555'}}>Rp{m.price}</div>
                  </div>
                  <button 
                    className={`button ${ok? 'primary':''} ${!ok? 'disabled':''}`} 
                    onClick={()=>makeOrder(m)} 
                    disabled={!ok}
                    style={{
                      width:'100%',
                      borderTop:'1px solid #eee',
                      borderRadius:0,
                      padding:10
                    }}
                  >
                    {ok ? 'Order' : 'Tidak tersedia'}
                  </button>
                </div>
              )
            })}
          </div>
        </div>

        <div style={{width:320}} className="card">
          <h3>📦 Stok</h3>
          {ingredients.map(i=> (
            <div key={i.id} style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
              <div>{i.name}</div>
              <div style={{fontWeight:600}}>{i.qty}</div>
            </div>
          ))}

          <h4 style={{marginTop:16}}>🔔 Notifikasi</h4>
          {notif.slice().reverse().map((n,idx)=> 
            <div key={idx} className="small" style={{background:'#f9f9f9', padding:6, borderRadius:6, marginTop:4}}>
              {n}
            </div>
          )}
        </div>
      </div>

      <div className="card" style={{marginTop:20}}>
        <h3>🧾 Riwayat Pesanan</h3>
        {orders.length === 0 && <div className="small" style={{color:'#777'}}>Belum ada pesanan</div>}
        {orders.slice().reverse().map(o=> (
          <div key={o.id} 
               style={{display:'flex',justifyContent:'space-between',padding:8,borderBottom:'1px solid #eee'}}> 
            <div>{o.menuName}</div>
            <div className="small" style={{color:'#666'}}>{o.createdAt}</div>
          </div>
        ))}
      </div>

      <div style={{marginTop:20,textAlign:'center'}}>
        <a href="/" style={{marginRight:12}}>⬅️ Kembali ke Admin</a> 
        | 
        <a href="/customer" style={{marginLeft:12}}>👥 Customer view</a>
      </div>
    </div>
  )
}
