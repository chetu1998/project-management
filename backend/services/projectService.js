const Project = require('../models/Project')
const createProject = async ({title,description,owner})=>{
  const p = await Project.create({title,description,owner})
  return p
}
const getProjectsForUser = async (user)=>{
  if(user.role==='ADMIN') return Project.find().populate('owner','name email')
  return Project.find({owner:user.id}).populate('owner','name email')
}
const getProjectById = async (id,user)=>{
  const p = await Project.findById(id).populate('owner','name email')
  if(!p) throw new Error('Not found')
  if(user.role!=='ADMIN' && p.owner._id.toString()!==user.id) throw new Error('Forbidden')
  return p
}
const createTask = async ({projectId,title,user})=>{
  const p = await Project.findById(projectId)
  if(!p) throw new Error('Not found')
  if(user.role!=='ADMIN' && p.owner.toString()!==user.id) throw new Error('Forbidden')
  p.tasks.push({title})
  await p.save()
  return p
}
const updateTaskStatus = async ({projectId,taskId,status,user})=>{
  const p = await Project.findById(projectId)
  if(!p) throw new Error('Not found')
  if(user.role!=='ADMIN' && p.owner.toString()!==user.id) throw new Error('Forbidden')
  const t = p.tasks.id(taskId)
  if(!t) throw new Error('Task not found')
  t.status = status
  await p.save()
  return p
}
const deleteTask = async ({projectId, taskId, user}) => {
  const p = await Project.findById(projectId)
  if (!p) throw new Error('Not found')
  if (user.role !== 'ADMIN' && p.owner.toString() !== user.id) throw new Error('Forbidden')
  const task = p.tasks.id(taskId)
  if (!task) throw new Error('Task not found')
  task.deleteOne()
  await p.save()
  return p
}

module.exports = {createProject,getProjectsForUser,getProjectById,createTask,updateTaskStatus,deleteTask}
