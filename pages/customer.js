import React, {useEffect,useState} from 'react'
import {read,write,STORAGE_KEYS,onChange} from '../lib/storage'

function canSell(menu, ingredients){
  for(const b of menu.bom){
    const ing = ingredients.find(i=>i.id===b.ingredientId)
    if(!ing || ing.qty < b.qty) return false
  }
  return true
}

export default function Customer(){
  const [mounted, setMounted] = useState(false)
  const [ingredients,setIngredients] = useState([])
  const [menus,setMenus] = useState([])
  const [orders,setOrders] = useState([])
  const [message,setMessage] = useState('')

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

  function submitOrder(menu){
    if(!canSell(menu,ingredients)) return setMessage('Maaf, pesanan tidak tersedia saat ini')
    const newIngs = ingredients.map(i=>{
      const bom = menu.bom.find(b=>b.ingredientId===i.id)
      return bom ? {...i, qty: i.qty - bom.qty} : i
    })
    write(STORAGE_KEYS.INGREDIENTS,newIngs)
    const newOrders = [...orders, {id:Date.now(),menuName:menu.name, price:menu.price, createdAt: new Date()}]
    write(STORAGE_KEYS.ORDERS,newOrders)
    setMessage(`Pesanan "${menu.name}" terkirim!`)
  }

  if (!mounted) return null

  return (
    <div className="container">
      <h1 style={{marginBottom:16}}>👥 Customer</h1>
      <div className="card">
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
                     transition:'transform 0.2s ease, box-shadow 0.2s ease',
                     position:'relative'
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
                  <div style={{position:'relative'}}>
                    <img 
                      src={m.image} 
                      alt={m.name} 
                      style={{width:'100%', height:140, objectFit:'cover'}} 
                    />
                    {!ok && (
                      <div style={{
                        position:'absolute',
                        top:8,
                        left:8,
                        background:'rgba(220,0,0,0.85)',
                        color:'#fff',
                        padding:'4px 8px',
                        borderRadius:6,
                        fontSize:12,
                        fontWeight:600
                      }}>
                        Stok Habis
                      </div>
                    )}
                  </div>
                )}
                <div style={{padding:12, flex:1}}>
                  <div style={{fontWeight:600, fontSize:16, marginBottom:6}}>{m.name}</div>
                  <div style={{fontSize:14, color:'#555'}}>Rp{m.price}</div>
                </div>
                <button 
                  className={`button ${ok? 'primary':''} ${!ok? 'disabled':''}`} 
                  onClick={()=>submitOrder(m)} 
                  disabled={!ok}
                  style={{
                    width:'100%',
                    borderTop:'1px solid #eee',
                    borderRadius:0,
                    padding:10
                  }}
                >
                  {ok? 'Order' : 'Tidak tersedia'}
                </button>
              </div>
            )
          })}
        </div>
        {message && <div style={{marginTop:10}} className="card">{message}</div>}
      </div>

      <div style={{marginTop:16,textAlign:'center'}}>
        <a href="/" style={{marginRight:12}}>⬅️ Kembali ke Admin</a> | <a href="/cashier" style={{marginLeft:12}}>💳 Kasir</a>
      </div>
    </div>
  )
}
