import React, { useEffect, useState } from 'react'
import { read, write, STORAGE_KEYS, onChange } from '../lib/storage'
import IngredientList from '../components/IngredientList'
import MenuForm from '../components/MenuForm'
import { v4 as uuidv4 } from 'uuid'

function useLocal(key) {
  const [state, setState] = useState([])

  useEffect(() => {
    const value = read(key) || []
    setState(value)

    const unsub = onChange(() => setState(read(key) || []))
    return unsub
  }, [key])

  function setLocal(val) {
    write(key, val)
    setState(val)
  }

  return [state, setLocal]
}

export default function Admin() {
  const [ingredients, setIngredients] = useLocal(STORAGE_KEYS.INGREDIENTS)
  const [menus, setMenus] = useLocal(STORAGE_KEYS.MENUS)
  const [editing, setEditing] = useState(null)

  function updateIngredient(id, qty) {
    const copy = ingredients.map(i => i.id === id ? { ...i, qty } : i)
    setIngredients(copy)
  }

  function saveMenu(payload) {
    if (editing) {
      const copy = menus.map(m => m.id === editing.id ? { ...m, ...payload } : m)
      setMenus(copy)
      setEditing(null)
    } else {
      const newMenu = { id: uuidv4(), ...payload }
      setMenus([...menus, newMenu])
    }
  }

  function editMenu(id) {
    const m = menus.find(x => x.id === id)
    setEditing(m)
  }

  function delMenu(id) {
    setMenus(menus.filter(x => x.id !== id))
  }

  return (
    <div className="container">
      <h1>Admin - Ingredients & Menus</h1>

      <div className="card">
        <h3>Ingredients (stok)</h3>
        <IngredientList items={ingredients} onChange={updateIngredient} />
      </div>

      <div className="card">
        <h3>Menus</h3>
        <div style={{ display: 'grid', gap: 8 }}>
          {menus.map(m => (
            <div key={m.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 700 }}>{m.name} — Rp{m.price}</div>
                <div className="small">
                  BOM: {m.bom.map(b => (ingredients.find(i => i.id === b.ingredientId)?.name || '?') + `(${b.qty})`).join(', ')}
                </div>
              </div>
              <div>
                <button onClick={() => editMenu(m.id)} className="button">Edit</button>
                <button onClick={() => delMenu(m.id)} className="button">Hapus</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>{editing ? 'Edit Menu' : 'Tambah Menu'}</h3>
        <MenuForm ingredients={ingredients} initial={editing} onSave={saveMenu} />
      </div>

      <div style={{ marginTop: 12 }}>
        <a href="/cashier">Buka Kasir</a> | <a href="/customer">Buka Customer</a>
      </div>
    </div>
  )
}
