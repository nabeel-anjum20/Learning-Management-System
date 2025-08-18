import mongoose from "mongoose";


const lectureSchemea = new mongoose.Schema({
    lectureId:String,
    viewed:Boolean,
    dateViewed:Date
})


const courseProgressSchema = new mongoose.Schema({
    courseId:String,
    userId:String,
    completed:Boolean,
    completionDate:Date,
    lectureProgress:[lectureSchemea],
})

const courseProgress = mongoose.model("CourseProgress" , courseProgressSchema)

export default courseProgress