import React, { useContext, useEffect } from 'react';
import banner from '../../../public/banner.png';
import { courseCategories } from '@/config';
import { useNavigate } from 'react-router-dom';
import { StudentStates } from '@/Context/StudentContext';
import { AuthState } from '@/Context/AuthContext';

function HomePage() {
  const { courses, fetchAllCourses, checkIfCourseIsBoughtOrNot } = useContext(StudentStates);
  const { auth } = useContext(AuthState);
  const navigate = useNavigate();

  const handleFilterToNavigate = (getSectionId) => {
    sessionStorage.removeItem('Filters');
    const currentFilter = { category: [getSectionId] };
    sessionStorage.setItem('Filters', JSON.stringify(currentFilter));
    navigate('/courses');
  };

  useEffect(() => {
    fetchAllCourses();
  }, []);

  return (
    <div className="min-h-screen w-full bg-white">
      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row justify-between items-center p-8 bg-gradient-to-r from-white via-gray-100 to-white">
        <div className="lg:w-1/2 lg:pr-12 mb-6 lg:mb-0 text-center lg:text-left">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-gray-800 mb-6">
            Learning that <span className="text-purple-600">gets you</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 font-medium mb-4">
            Skills for your present and your future. Get started with us today and unlock your potential.
          </p>
          <button
            className="mt-4 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white text-base font-semibold rounded-lg transition duration-300"
            onClick={() => navigate('/courses')}
          >
            Browse Courses
          </button>
        </div>

        <div className="lg:w-1/2">
          <img
            src={banner}
            alt="Banner"
            className="w-full h-[400px] object-cover rounded-lg shadow-lg"
          />
        </div>
      </div>

      {/* Course Categories */}
      <section className="bg-gray-100 p-5">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">Course Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {courseCategories &&
            courseCategories.map((item) => (
              <div
                key={item.id}
                className="bg-black text-white p-2 rounded-md shadow h-12 flex items-center justify-center cursor-pointer hover:bg-gray-800 transition-colors"
                onClick={() => handleFilterToNavigate(item.id)}
              >
                <h3 className="text-sm font-medium">{item.label}</h3>
              </div>
            ))}
        </div>
      </section>

      {/* Popular Courses */}
      <section className="p-5">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">Popular Courses</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {courses &&
            courses.map((course) => (
              <div
                key={course._id}
                className="border rounded-lg overflow-hidden shadow cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => checkIfCourseIsBoughtOrNot(course._id, auth.user?._id)}
              >
                <div className="aspect-w-16 aspect-h-9">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-2 line-clamp-2">{course.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{course.instructorName}</p>
                  <div className="flex justify-between items-center">
                    <p className="font-bold text-[16px]">$ {course.pricing}</p>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
