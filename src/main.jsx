import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import './globalStyle.css'
import Login from './page/login.jsx'
import SignUp from './page/signUp.jsx'
import Home from './page/home.jsx'
import Query from './page/query.jsx'
import Lanquery from './page/lanquery.jsx'
import HomeAdmin from './admin/homeAdmin.jsx'
import { registerSW } from 'virtual:pwa-register'

// Register service worker
const updateSW = registerSW({
  immediate: true,
  onNeedRefresh() {
    if (confirm('Nova versão disponível. Recarregar?')) {
      updateSW(true)
    }
  },
  onOfflineReady() {
    console.log('App pronto para funcionar offline!')
  },
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signUp" element={<SignUp />} />
          <Route path="/home" element={<Home/>} />
          <Route path="/query" element={<Query/>} />
          <Route path="/lanquery" element={<Lanquery/>} />
          <Route path="/homeAdmin" element={<HomeAdmin/>} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
