const service = require('../services/projectService')
const createProject = async (req,res)=>{
  try{
    const p = await service.createProject({...req.body, owner:req.user.id})
    res.json(p)
  }catch(e){
    res.status(400).json({error:e.message})
  }
}
const listProjects = async (req,res)=>{
  try{
    const ps = await service.getProjectsForUser(req.user)
    res.json(ps)
  }catch(e){
    res.status(400).json({error:e.message})
  }
}
const getProject = async (req,res)=>{
  try{
    const p = await service.getProjectById(req.params.id, req.user)
    res.json(p)
  }catch(e){
    res.status(400).json({error:e.message})
  }
}
const addTask = async (req,res)=>{
  try{
    const p = await service.createTask({projectId:req.params.id, title:req.body.title, user:req.user})
    res.json(p)
  }catch(e){
    res.status(400).json({error:e.message})
  }
}
const updateTask = async (req,res)=>{
  try{
    const p = await service.updateTaskStatus({projectId:req.params.id, taskId:req.params.taskId, status:req.body.status, user:req.user})
    res.json(p)
  }catch(e){
    res.status(400).json({error:e.message})
  }
}
const removeTask = async (req,res)=>{
  try{
    const p = await service.deleteTask({projectId:req.params.id, taskId:req.params.taskId, user:req.user})
    res.json(p)
  }catch(e){
    res.status(400).json({error:e.message})
  }
}
module.exports = {createProject,listProjects,getProject,addTask,updateTask,removeTask}
