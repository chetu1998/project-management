const User = require('../models/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const register = async ({name,email,password})=>{
  const existing = await User.findOne({email})
  if(existing) throw new Error('Email exists')
  const hash = await bcrypt.hash(password,10)
  const firstAdmin = (await User.countDocuments({}))===0
  const role = firstAdmin? 'ADMIN':'USER'
  const user = await User.create({name,email,password:hash,role})
  const token = jwt.sign({id:user._id,role:user.role}, process.env.JWT_SECRET, {expiresIn:'7d'})
  return {user,token}
}
const login = async ({email,password})=>{
  const user = await User.findOne({email})
  if(!user) throw new Error('Invalid credentials')
  const ok = await bcrypt.compare(password, user.password)
  if(!ok) throw new Error('Invalid credentials')
  const token = jwt.sign({id:user._p,role:user.role,id:user._id}, process.env.JWT_SECRET, {expiresIn:'7d'})
  return {user,token}
}
module.exports = {register,login}
