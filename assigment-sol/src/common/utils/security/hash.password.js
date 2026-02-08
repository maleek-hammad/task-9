import bcrypt from 'bcrypt'
import { SALT_ROUND } from '../../../../config/config.service.js'
export const hashPassword = async (password) => {
    const hashed =await bcrypt.hash(password,SALT_ROUND)
    return hashed
}
export const comparePassword = async (password, hashedPassword) => {
    return await bcrypt.compare(password, hashedPassword)
}