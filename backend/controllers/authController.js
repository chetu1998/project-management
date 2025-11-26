const service = require('../services/authService')
const register = async (req,res)=>{
  try{
    const result = await service.register(req.body)
    res.json(result)
  }catch(e){
    res.status(400).json({error:e.message})
  }
}
const login = async (req,res)=>{
  try{
    const result = await service.login(req.body)
    res.json(result)
  }catch(e){
    res.status(400).json({error:e.message})
  }
}
module.exports = {register,login}
