import { Routes, Route } from 'react-router-dom'

import CitizenRegister from './Pages/Login/CitizenRegister.jsx'
import AdminLogin from './Pages/Login/AdminLogin.jsx'
import StaffLogin from './Pages/Login/StaffLogin.jsx'

const App = () => {
  return (
    <Routes>
      <Route path="/user/registration" element={<CitizenRegister />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/staff/login" element={<StaffLogin />} />
    </Routes>
  )
}

export default App