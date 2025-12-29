import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './Login'
import Dashboard from './Dashboard'
import TotalUsers from './TotalUsers'
import Orders from './Orders'
import Revenue from './Revenue'
import Logout from './Logout'

function App() {
  return (
    
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="/users" element={<TotalUsers />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/revenue" element={<Revenue />} />
        <Route path="/logout" element={<Logout />} />
      </Routes>
    
  )
}

export default App
