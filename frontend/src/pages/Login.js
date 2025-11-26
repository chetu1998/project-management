import React, {useState} from 'react'
import {TextField, Button, Container, Typography, Box, Alert, Link as MuiLink, Paper} from '@mui/material'
import api from '../api'
import {useAuth} from '../state/auth'
import {useNavigate, Link} from 'react-router-dom'

export default function Login(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [err,setErr]=useState(null)
  const {login}=useAuth()
  const nav = useNavigate()

  const submit = async e=>{
    e.preventDefault()
    try{
      const r = await api.post('/auth/login',{email,password})
      login(r.data)
      nav('/')
    }catch(e){
      setErr(e.response?.data?.error||'Failed')
    }
  }

  return (
    <Container maxWidth="sm" sx={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center'}}>
      <Paper elevation={3} sx={{p:4,width:'100%'}}>
        <Box component="form" onSubmit={submit} sx={{display:'flex',flexDirection:'column',gap:2}}>
          <Typography variant='h4' align='center'>Welcome Back</Typography>
          <Typography variant='body2' align='center'>Login to manage your projects</Typography>
          {err&&<Alert severity='error'>{err}</Alert>}
          <TextField label='Email' value={email} onChange={e=>setEmail(e.target.value)} fullWidth/>
          <TextField label='Password' type='password' value={password} onChange={e=>setPassword(e.target.value)} fullWidth/>
          <Button type="submit" size="large">Login</Button>
          <Typography variant="body2" align="center">
            Don&apos;t have an account? <MuiLink component={Link} to='/register'>Register</MuiLink>
          </Typography>
        </Box>
      </Paper>
    </Container>
  )
}
