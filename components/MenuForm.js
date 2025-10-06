import React, { useState } from 'react'

export default function MenuForm({ ingredients, onSave, initial }) {
  const [name, setName] = useState(initial?.name || '')
  const [price, setPrice] = useState(initial?.price || 0)
  const [bom, setBom] = useState(initial?.bom || [])
  const [image, setImage] = useState(initial?.image || '')
  const [previewError, setPreviewError] = useState(false)

  function addBom() {
    setBom([...bom, { ingredientId: ingredients[0]?.id || '', qty: 1 }])
  }

  function updateBom(idx, key, val) {
    const copy = [...bom]
    copy[idx] = { ...copy[idx], [key]: val }
    setBom(copy)
  }

  function removeBom(idx) {
    const copy = [...bom]
    copy.splice(idx, 1)
    setBom(copy)
  }

  function handleFileUpload(e) {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => {
        setImage(reader.result) // hasil base64
        setPreviewError(false)
      }
      reader.readAsDataURL(file)
    }
  }

  function submit(e) {
    e.preventDefault()
    onSave({ name, price: Number(price), bom, image })
  }

  return (
    <form
      onSubmit={submit}
      style={{
        display: 'grid',
        gap: 16,
        padding: 20,
        maxWidth: 500,
        margin: 'auto',
        background: '#fff',
        borderRadius: 12,
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      }}
    >
      <h2 style={{ textAlign: 'center' }}>Tambah / Edit Menu</h2>

      {/* Gambar Preview */}
      <div style={{ textAlign: 'center' }}>
        {image && !previewError ? (
          <img
            src={image}
            alt="Preview"
            onError={() => setPreviewError(true)}
            style={{
              width: '100%',
              maxHeight: 200,
              objectFit: 'cover',
              borderRadius: 10,
            }}
          />
        ) : (
          <div
            style={{
              height: 200,
              border: '2px dashed #ccc',
              borderRadius: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#999',
              fontSize: 14,
            }}
          >
            {previewError ? 'Gagal memuat gambar' : 'Belum ada gambar'}
          </div>
        )}

        {/* Upload file */}
        <input
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          style={{
            marginTop: 8,
            width: '100%',
          }}
        />
      </div>

      {/* Nama dan Harga */}
      <input
        placeholder="Nama menu"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          padding: '10px 14px',
          borderRadius: 8,
          border: '1px solid #ccc',
        }}
      />
      <input
        type="number"
        placeholder="Harga"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        style={{
          padding: '10px 14px',
          borderRadius: 8,
          border: '1px solid #ccc',
        }}
      />

      {/* BOM Section */}
      <div>
        <div style={{ fontWeight: 600, marginBottom: 6 }}>Bahan (BOM)</div>
        {bom.map((b, idx) => (
          <div
            key={idx}
            style={{
              display: 'flex',
              gap: 8,
              alignItems: 'center',
              marginBottom: 8,
            }}
          >
            <select
              value={b.ingredientId}
              onChange={(e) => updateBom(idx, 'ingredientId', e.target.value)}
              style={{
                flex: 1,
                padding: '8px',
                borderRadius: 8,
                border: '1px solid #ccc',
              }}
            >
              {ingredients.map((ing) => (
                <option key={ing.id} value={ing.id}>
                  {ing.name}
                </option>
              ))}
            </select>
            <input
              type="number"
              value={b.qty}
              onChange={(e) => updateBom(idx, 'qty', Number(e.target.value))}
              style={{
                width: 80,
                padding: '8px',
                borderRadius: 8,
                border: '1px solid #ccc',
              }}
            />
            <button
              type="button"
              onClick={() => removeBom(idx)}
              style={{
                background: '#ff4d4f',
                color: 'white',
                border: 'none',
                borderRadius: 6,
                padding: '6px 10px',
                cursor: 'pointer',
              }}
            >
              ✕
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={addBom}
          style={{
            background: '#1890ff',
            color: 'white',
            border: 'none',
            borderRadius: 8,
            padding: '8px 12px',
            cursor: 'pointer',
          }}
        >
          + Tambah bahan
        </button>
      </div>

      {/* Tombol Simpan */}
      <button
        type="submit"
        style={{
          background: '#52c41a',
          color: 'white',
          fontWeight: 600,
          border: 'none',
          borderRadius: 8,
          padding: '12px 16px',
          cursor: 'pointer',
        }}
      >
        💾 Simpan Menu
      </button>
    </form>
  )
}
