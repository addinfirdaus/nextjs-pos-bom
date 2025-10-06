import '../styles/globals.css'
import { useEffect } from 'react'
import { initIfEmpty } from '../lib/storage'

export default function App({ Component, pageProps }) {
  useEffect(() => {
    initIfEmpty()
  }, [])
  return <Component {...pageProps} />
}
