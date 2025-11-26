import React, {useEffect, useState} from 'react'
import {useParams, useNavigate} from 'react-router-dom'
import {Container, Typography, Box, TextField, Button, List, ListItem, ListItemText, Stack, Paper} from '@mui/material'
import api from '../api'
import {useAuth} from '../state/auth'

export default function ProjectDetail(){
  const {id}=useParams()
  const {logout}=useAuth()
  const [project,setProject]=useState(null)
  const [title,setTitle]=useState('')
  const [err,setErr]=useState(null)
  const nav = useNavigate()

  useEffect(()=>{
    const load=async()=>{
      try{
        const r=await api.get('/projects/'+id)
        setProject(r.data)
      }catch(e){
        if(e.response?.status===401) logout()
        if(e.response?.data?.error) setErr(e.response.data.error)
      }
    }
    load()
  },[id])

  const addTask = async e=>{
    e.preventDefault()
    try{
      const r = await api.post('/projects/'+id+'/tasks',{title})
      setProject(r.data)
      setTitle('')
    }catch(e){
      setErr(e.response?.data?.error||'Failed')
    }
  }

  const changeStatus = async (taskId,status)=>{
    try{
      const r = await api.patch('/projects/'+id+'/tasks/'+taskId,{status})
      setProject(r.data)
    }catch(e){
      setErr(e.response?.data?.error||'Failed')
    }
  }

  const remove = async taskId=>{
    try{
      const r = await api.deleteItem(id, taskId)
      setProject(r.data)
    }catch(e){
      setErr(e.response?.data?.error||'Failed')
    }
  }

  if(!project) return <Container sx={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center'}}>Loading...</Container>

  return (
    <Box sx={{minHeight:'100vh',bgcolor:'background.default',py:4}}>
      <Container maxWidth="md">
        <Button onClick={()=>nav('/')} sx={{mb:2}}>Back to Projects</Button>
        <Paper sx={{p:3}}>
          <Typography variant='h4' sx={{mb:1}}>{project.title}</Typography>
          <Typography variant='body1' sx={{mb:3}}>{project.description}</Typography>
          <Typography variant='h6'>Tasks</Typography>
          <Box component='form' onSubmit={addTask} sx={{display:'flex',gap:1,mt:1,mb:2}}>
            <TextField label='Task title' value={title} onChange={e=>setTitle(e.target.value)} fullWidth/>
            <Button type='submit'>Add</Button>
          </Box>
          {err&&<Typography color='error' sx={{mb:2}}>{err}</Typography>}
          <List>
            {project.tasks.map(t=>(
              <ListItem key={t._id} secondaryAction={
                <Stack direction='row' spacing={1}>
                  <Button size="small" onClick={()=>changeStatus(t._id,'TODO')}>TODO</Button>
                  <Button size="small" onClick={()=>changeStatus(t._id,'IN_PROGRESS')}>IN PROGRESS</Button>
                  <Button size="small" onClick={()=>changeStatus(t._id,'DONE')}>DONE</Button>
                  <Button size="small" onClick={()=>remove(t._id)}>Delete</Button>
                </Stack>
              }>
                <ListItemText primary={t.title} secondary={t.status}/>
              </ListItem>
            ))}
            {project.tasks.length===0 && (
              <Typography variant='body2'>No tasks yet. Add your first task.</Typography>
            )}
          </List>
        </Paper>
      </Container>
    </Box>
  )
}
