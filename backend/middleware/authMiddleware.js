const jwt = require('jsonwebtoken')
const User = require('../models/User')
const protect = async (req,res,next)=>{
  const header = req.headers.authorization
  if(!header) return res.status(401).json({error:'Unauthorized'})
  const token = header.split(' ')[1]
  try{
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(decoded.id)
    if(!user) return res.status(401).json({error:'Unauthorized'})
    req.user = {id:user._id.toString(), role:user.role}
    next()
  }catch(e){
    res.status(401).json({error:'Unauthorized'})
  }
}
module.exports = {protect}
