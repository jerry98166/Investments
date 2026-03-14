import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './stores/authStore'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Trading from './pages/Trading'
import Market from './pages/Market'
import Portfolio from './pages/Portfolio'
import Strategy from './pages/Strategy'
import Orders from './pages/Orders'
import Alerts from './pages/Alerts'
import News from './pages/News'
import Settings from './pages/Settings'

function App() {
  // 開發模式：移除登入驗證，直接進入應用
  // const isAuthenticated = useAuthStore(state => state.isAuthenticated)

  return (
    <Routes>
      {/* 登入頁面（保留但不使用） */}
      <Route path="/login" element={<Login />} />
      
      {/* 直接開放所有路由（無需登入） */}
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/trading" element={<Trading />} />
        <Route path="/market" element={<Market />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/strategy" element={<Strategy />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/news" element={<News />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
      
      {/* 404 */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}

export default App
