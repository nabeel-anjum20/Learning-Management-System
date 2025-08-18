import mongoose from "mongoose";

const LectureSchema = new mongoose.Schema({
  title: String,
  videoUrl: String,
  freePreview: Boolean,
  public_id: String,
});

const StudentSchema = new mongoose.Schema({
  studentId: String,
  studentName: String,
  studentEmail: String,
  paidAmount: String,
});

const CourseSchema = new mongoose.Schema({
  instructorId: String,
  instructorName: String,
  date: Date,
  title: String,
  category: String,
  level: String,
  primaryLanguage: String,
  subtitle: String,
  description: String,
  pricing: Number,
  objectives: String,
  welcomeMessage: String,
  image: String,
  students: [StudentSchema],
  curriculam: [LectureSchema],
  isPublished:Boolean
});

const Course = mongoose.model("Course", CourseSchema);

export default Course;
