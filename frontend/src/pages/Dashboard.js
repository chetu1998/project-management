import React, {useEffect, useState} from 'react'
import {Container, Typography, Box, TextField, Button, AppBar, Toolbar, IconButton, List, ListItem, ListItemText, Divider, Paper} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import api from '../api'
import {useAuth} from '../state/auth'
import {useNavigate, Link} from 'react-router-dom'

export default function Dashboard(){
  const {user,logout}=useAuth()
  const [projects,setProjects]=useState([])
  const [title,setTitle]=useState('')
  const [description,setDescription]=useState('')
  const [err,setErr]=useState(null)
  const nav = useNavigate()

  useEffect(()=>{
    const load=async()=>{
      try{
        const r=await api.get('/projects')
        setProjects(r.data)
      }catch(e){
        if(e.response?.status===401) logout()
      }
    }
    load()
  },[])

  const create = async e=>{
    e.preventDefault()
    try{
      const r = await api.post('/projects',{title,description})
      setProjects(prev=>[r.data,...prev])
      setTitle('')
      setDescription('')
    }catch(e){
      setErr(e.response?.data?.error||'Failed')
    }
  }

  const open = id=>nav('/projects/'+id)

  return (
    <Box sx={{minHeight:'100vh',display:'flex',flexDirection:'column',bgcolor:'background.default'}}>
      <AppBar position='static'>
        <Toolbar>
          <IconButton edge='start' color='inherit' aria-label='menu' sx={{mr:2}}>
            <MenuIcon/>
          </IconButton>
          <Typography variant='h6' sx={{flexGrow:1}}>Project Manager</Typography>
          <Typography sx={{mr:2}}>{user?.name}</Typography>
          <Button color='inherit' onClick={logout}>Logout</Button>
        </Toolbar>
      </AppBar>
      <Container sx={{flex:1,py:4}}>
        <Box sx={{display:'flex',gap:3,flexWrap:'wrap'}}>
          <Paper sx={{flex:1,minWidth:280,p:3}}>
            <Typography variant='h6' gutterBottom>Create Project</Typography>
            <Box component='form' onSubmit={create} sx={{display:'flex',flexDirection:'column',gap:2}}>
              <TextField label='Title' value={title} onChange={e=>setTitle(e.target.value)} fullWidth/>
              <TextField label='Description' value={description} onChange={e=>setDescription(e.target.value)} fullWidth multiline minRows={2}/>
              <Button type='submit' size='large'>Create</Button>
              {err && <Typography color='error'>{err}</Typography>}
            </Box>
          </Paper>
          <Paper sx={{width:360,p:3,flexShrink:0}}>
            <Typography variant='h6' gutterBottom>Your Projects</Typography>
            <List sx={{maxHeight:'60vh',overflow:'auto'}}>
              {projects.map(p=>(
                <React.Fragment key={p._id}>
                  <ListItem
                    component={Link}
                    to={'/projects/'+p._id}
                    button
                    secondaryAction={<Button onClick={()=>open(p._id)}>Open</Button>}
                  >
                    <ListItemText
                      primary={p.title}
                      secondary={p.owner?.name ? 'by '+p.owner.name : p.description}
                    />
                  </ListItem>
                  <Divider/>
                </React.Fragment>
              ))}
              {projects.length===0 && (
                <Typography variant='body2' sx={{mt:1}}>No projects yet. Create one to get started.</Typography>
              )}
            </List>
          </Paper>
        </Box>
      </Container>
    </Box>
  )
}
