import axios from 'axios'
const api = axios.create({baseURL:'http://localhost:5000/api'})
api.interceptors.request.use(cfg=>{
  const raw = localStorage.getItem('auth')
  if(raw){
    const token = JSON.parse(raw).token
    cfg.headers.Authorization = 'Bearer '+token
  }
  return cfg;
})

api.deleteItem = async (projectId, taskId) => {
  return api.delete(`/projects/${projectId}/tasks/${taskId}`)
}
export default api
