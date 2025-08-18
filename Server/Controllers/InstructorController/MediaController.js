import { deleteMediaCloudinary, uploadMediaCloudinary } from "../../helpers/Cloudinary.js"

const addMedia = async(req , res) => {
    try {
        const result = await uploadMediaCloudinary(req.file.path)
        if(result){
            return res.json({
                success:true,
                msg:"media uploaded successfully",
                data:result
            })
        } 
    } catch (error) {
        return res.json({
                success:false,
                msg:error.message
            })
    }
}

const addBulkMedia = async (req, res) => {
    try {
        const uploadPromises = req.files.map(item => uploadMediaCloudinary(item.path))
        const result = await Promise.all(uploadPromises)
        return res.json({
            success: true,
            msg: "all media uploaded successfully",
            data: result
        })
    } catch (error) {
        return res.json({
            success: false,
            msg: error.message
        })
    }
}


const deleteMedia = async(req , res) => {
    try {
        const {id} = req.params
        if(id){
            await deleteMediaCloudinary(id)
        }
         return res.json({
                success:true,
                msg:"media deleted successfully",
            })
    } catch (error) {
        return res.json({
                success:false,
                msg:error.message,
            })
    }
}

export {addMedia , addBulkMedia , deleteMedia}