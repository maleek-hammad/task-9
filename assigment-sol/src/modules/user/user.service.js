import { encryptPhone } from "../../common/utils/security/encrypt.phone.js"
import { comparePassword, hashPassword } from "../../common/utils/security/hash.password.js"
import { createToken } from "../../common/utils/security/JWT.js"
import { UserModel } from "../../DB/model/index.js"

export const signup = async (inputs) => {

    const {name,email,password,phone,age} = inputs
    const findUser = await UserModel.findOne({email:email})
    if (findUser) {
        throw new Error(`fail to signup email conflict`)
    }
    const hashedpass = await hashPassword(password)
    const encrypedPhone = encryptPhone(phone)

    const user = await UserModel.create({name,email,password : hashedpass ,phone : encrypedPhone,age})
    return user
}


export const login =async (inputs)=>{
    const {email,password} = inputs
    const findUser = await UserModel.findOne({ email })
    if (!findUser) {
        throw new Error("invalid email or password")
    }

    const isMatch = await comparePassword(password, findUser.password)
    if (!isMatch) {
        throw new Error("invalid email or password")
    }

    const token = createToken({ userId: findUser._id })

    return token
}


export const updateUser = async (userId,inputs) => {
    const {name,email,phone,age} = inputs
    const findUser = await UserModel.findById( userId )
    if (!findUser) {
        throw new Error("user not found")
    }
    const emailExist = await UserModel.findOne({email})
    if (emailExist) {
        throw new Error("conflict email ")
    }

    const updatedData = await UserModel.updateOne({_id: userId},{$set:{
        name:name,
        age:age,
        email:email,
        phone:phone
    }})
    return updatedData
}

export const deleteUser = async (userId) => {
    const findUser = await UserModel.findById( userId )
    if (!findUser) {
        throw new Error("user not found")
        
    }
    await UserModel.deleteOne({_id: userId})
}
export const getUser = async (userId) => {
    const findUser = await UserModel.findById( userId )
    if (!findUser) {
        throw new Error("user not found")
        
    }
    return findUser 
}