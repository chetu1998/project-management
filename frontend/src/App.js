import React from 'react'
import {Routes,Route,Navigate} from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import ProjectDetail from './pages/ProjectDetail'
import {AuthProvider, useAuth} from './state/auth'
const Protected = ({children})=>{
  const {user} = useAuth()
  return user? children : <Navigate to='/login'/>
}
export default function App(){
  return (
    <AuthProvider>
      <Routes>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/' element={<Protected><Dashboard/></Protected>}/>
        <Route path='/projects/:id' element={<Protected><ProjectDetail/></Protected>}/>
      </Routes>
    </AuthProvider>
  )
}
