import Course from "../../Models/CourseModel.js";
import courseProgress from "../../Models/ProgressModel.js";


const getCurrentProgress = async (request, response) => {
  try {
    const { courseId, userId } = request.params;

    const course = await Course.findById(courseId).lean();
    const progress = await courseProgress.findOne({ userId, courseId }).lean();

    if (!progress) {
      const progressDetails = course.curriculam.map((lecture) => ({
        _id: lecture._id,
        title: lecture.title,
        videoUrl: lecture.videoUrl,
        freePreview: lecture.freePreview,
        public_id: lecture.public_id,
        completed: false,
      }));

      return response.status(200).json({
        course,
        progressDetails,
        completed: false,
      });
    }

    const progressDetails = course.curriculam.map((lecture) => {
      const viewedLecture = progress.lectureProgress.find(
        (lp) =>
          lp.lectureId.toString() === lecture._id.toString() &&
          lp.viewed === true
      );

      return {
        _id: lecture._id,
        title: lecture.title,
        videoUrl: lecture.videoUrl,
        freePreview: lecture.freePreview,
        public_id: lecture.public_id,
        completed: !!viewedLecture,
      };
    });

    const allLecturesCompleted = progressDetails.every(
      (lecture) => lecture.completed
    );

    return response.status(200).json({
      course,
      progressDetails,
      completed: allLecturesCompleted,
    });
  } catch (error) {
    console.error(error.message);
    return response.status(500).json({
      message: "Something went wrong while fetching progress",
    });
  }
};

const markLectureAsCompleted = async (request, response) => {
  try {
    const { courseId, userId, lectureId } = request.params;

    let progress = await courseProgress.findOne({ courseId, userId });

    if (!progress) {
      progress = await courseProgress.create({
        userId,
        courseId,
        completed: false,
        lectureProgress: [
          {
            lectureId,
            viewed: true,
            dateViewed: new Date(),
          },
        ],
      });
    } else {
      const alreadyViewed = progress.lectureProgress.some(
        (lp) => lp.lectureId.toString() === lectureId && lp.viewed === true
      );

      if (!alreadyViewed) {
        progress.lectureProgress.push({
          lectureId,
          viewed: true,
          dateViewed: new Date(),
        });
      }

      const viewedCount = [
        ...new Set(
          progress.lectureProgress
            .filter((lp) => lp.viewed)
            .map((lp) => lp.lectureId.toString())
        ),
      ];

      const course = await Course.findById(courseId).lean();
      if (viewedCount.length === course.curriculam.length) {
        progress.completed = true;
        progress.completionDate = new Date();
      }

      await progress.save();
    }

    return response.json({
      success: true,
      msg: "Lecture marked as completed",
    });
  } catch (error) {
    return response.json({ success: false, msg: error.message });
  }
};

const rewatchProgress = async (request, response) => {
  try {
    const { courseId, userId } = request.params

    const progress = await courseProgress.findOne({ courseId, userId })
    if (progress) {
      progress.lectureProgress = []
      progress.completed = false
      progress.completionDate = null
      await progress.save()
    }

    return response.json({ success: true, msg: 'Progress reset successfully' });

  } catch (error) {
    return response.json({ success: false, msg: error.message });
  }
}


export { getCurrentProgress, markLectureAsCompleted, rewatchProgress };
