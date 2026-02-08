import CryptoJS from "crypto-js";
import { PHONE_SECRET } from "../../../../config/config.service.js";



export const encryptPhone =  (phone) => {
    return  CryptoJS.AES.encrypt(phone,PHONE_SECRET).toString()
}

export const decrypt = (encryptphone)=>{

    const phone =  CryptoJS.AES.decrypt(encryptphone,PHONE_SECRET).toString(CryptoJS.enc.Utf8)
    return phone
}

