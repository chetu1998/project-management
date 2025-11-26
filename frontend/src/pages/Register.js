import React, {useState} from 'react'
import {TextField, Button, Container, Typography, Box, Alert, Paper} from '@mui/material'
import api from '../api'
import {useNavigate} from 'react-router-dom'

export default function Register(){
  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [err,setErr] = useState(null)
  const [emailError,setEmailError] = useState('')
  const [success,setSuccess] = useState('')
  const nav = useNavigate()

  const validateEmail = value => {
    if (!value) return 'Email is required'
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!pattern.test(value)) return 'Enter a valid email'
    return ''
  }

  const handleEmailChange = e => {
    const value = e.target.value
    setEmail(value)
    setEmailError(validateEmail(value))
  }

  const submit = async e => {
    e.preventDefault()
    setErr('')
    setSuccess('')
    const emailMsg = validateEmail(email)
    if (emailMsg) {
      setEmailError(emailMsg)
      return
    }
    try{
      await api.post('/auth/register',{name,email,password})
      setSuccess('Registered successfully, please login.')
      setName('')
      setEmail('')
      setPassword('')
      nav('/login')
    }catch(e){
      setErr(e.response?.data?.error || 'Failed')
    }
  }

  return (
    <Container maxWidth="sm" sx={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center'}}>
      <Paper elevation={3} sx={{p:4,width:'100%'}}>
        <Box component="form" onSubmit={submit} sx={{display:'flex',flexDirection:'column',gap:2}}>
          <Typography variant='h4' align='center'>Create Account</Typography>
          {err && <Alert severity='error'>{err}</Alert>}
          {success && <Alert severity='success'>{success}</Alert>}
          <TextField
            label='Name'
            value={name}
            onChange={e=>setName(e.target.value)}
            fullWidth
            required
          />
          <TextField
            label='Email'
            type='email'
            value={email}
            onChange={handleEmailChange}
            fullWidth
            required
            error={!!emailError}
            helperText={emailError}
          />
          <TextField
            label='Password'
            type='password'
            value={password}
            onChange={e=>setPassword(e.target.value)}
            fullWidth
            required
          />
          <Button type='submit' size='large' disabled={!name || !email || !password || !!emailError}>
            Register
          </Button>
        </Box>
      </Paper>
    </Container>
  )
}
