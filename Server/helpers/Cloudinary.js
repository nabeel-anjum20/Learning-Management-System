import cloudinary from 'cloudinary'
const cloudinaryV2 = cloudinary.v2
import dotenv from 'dotenv'
dotenv.config()

cloudinaryV2.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET,
})


const uploadMediaCloudinary = async(filePath) => {
    try {
        const responce = cloudinaryV2.uploader.upload(filePath , {
            resource_type:"auto"
        }) 
        return responce
    } catch (error) {
        console.log(error.message)
    }
}


const deleteMediaCloudinary = async(PulicId) => {
    try {
        await cloudinaryV2.uploader.destroy(PulicId)
    } catch (error) {
        console.log(error.message)
    }
}


export {uploadMediaCloudinary , deleteMediaCloudinary}