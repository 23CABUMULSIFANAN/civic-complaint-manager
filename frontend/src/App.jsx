import { Routes, Route, Navigate } from 'react-router-dom'

import CitizenRegister from './Pages/Login/CitizenRegister.jsx'
import AdminLogin from './Pages/Login/AdminLogin.jsx'
import { Toaster } from 'sonner'
import { Citizen_Complaint, Citizen_Dashboard, Citizen_Login } from './helper/frontend_urlHepler.jsx'
import CitizenLogin from './Pages/Login/CitizenLogin.jsx'
import UserDashboard from './Pages/Login/Dashboard/UserDashboard.jsx'
import Complaint_AllPage from './Pages/Complaint/Complaint_AllPage.jsx'



const App = () => {
  return (
    <>
    <Toaster position="top-right" richColors closeButton />
     <Routes>
      <Route path="/" element={<CitizenRegister />} />
      <Route path="/user/registration" element={<CitizenRegister />} />
      <Route path={Citizen_Login} element={<CitizenLogin />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="*" element={<Navigate to="/" replace />} />
      <Route path={Citizen_Dashboard} element={<UserDashboard/>}/>
      <Route path ={Citizen_Complaint} element={<Complaint_AllPage/>}/>
    </Routes>
    </>
   
  )
}

export default App