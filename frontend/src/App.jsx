import { Routes, Route, Navigate } from 'react-router-dom'

import CitizenRegister from './Pages/Login/CitizenRegister.jsx'
import AdminLogin from './Pages/Login/AdminLogin.jsx'
import { Toaster } from 'sonner'
const App = () => {
  return (
    <>
    <Toaster position="top-right" richColors closeButton />
     <Routes>
      <Route path="/" element={<CitizenRegister />} />
      <Route path="/user/registration" element={<CitizenRegister />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </>
   
  )
}

export default App