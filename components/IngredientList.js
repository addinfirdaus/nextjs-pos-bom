import React from 'react'
export default function IngredientList({items,onChange}){
  return (
    <div>
      {items.map(it=> (
        <div key={it.id} style={{display:'flex',gap:8,alignItems:'center',marginBottom:6}}>
          <div style={{flex:1}}>{it.name}</div>
          <input type="number" value={it.qty} onChange={(e)=>onChange(it.id,Number(e.target.value))} style={{width:100}} />
        </div>
      ))}
    </div>
  )
}