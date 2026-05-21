"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { getCourseById } from "@/lib/course-data";
import AuthGuard from "@/components/AuthGuard";
import Loader from "@/components/Loader";
import toast from "react-hot-toast";

function CourseDetailsContent() {
  const params = useParams();
  const course = getCourseById(Number(params.id));

  if (!course) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <div className="text-6xl mb-4">📚</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Course Not Found</h2>
        <p className="text-gray-600 mb-6">The course you are looking for does not exist.</p>
        <Link
          href="/courses"
          className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
        >
          Browse Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs px-2.5 py-1 bg-white/20 rounded-full font-medium">{course.category}</span>
                <span className="text-xs px-2.5 py-1 bg-white/20 rounded-full font-medium">{course.level}</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">{course.title}</h1>
              <p className="text-white/80 mb-4 text-lg">{course.description}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-white/70">
                <span>👨‍🏫 {course.instructor}</span>
                <span>⏱ {course.duration}</span>
                <span>⭐ {course.rating}</span>
                <span>👥 {course.students?.toLocaleString()} enrolled</span>
              </div>
            </div>
            <div className="w-full md:w-96 bg-white/10 rounded-xl p-6 backdrop-blur-sm">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <div className="text-2xl font-bold mb-4">{course.price}</div>
              <button
                onClick={() => toast.success("Enrolled successfully! Check your dashboard.")}
                className="w-full bg-white text-indigo-600 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Enroll Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Curriculum */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Curriculum</h2>
            <div className="space-y-3">
              {course.curriculum?.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:border-indigo-200 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{item}</p>
                    <p className="text-xs text-gray-500">Lesson {index + 1}</p>
                  </div>
                  <div className="ml-auto text-gray-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Course Info</h2>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Instructor</p>
                <p className="font-medium text-gray-900">{course.instructor}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Duration</p>
                <p className="font-medium text-gray-900">{course.duration}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Rating</p>
                <p className="font-medium text-gray-900">⭐ {course.rating} / 5.0</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Level</p>
                <p className="font-medium text-gray-900">{course.level}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Students</p>
                <p className="font-medium text-gray-900">{course.students?.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Category</p>
                <p className="font-medium text-gray-900">{course.category}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CourseDetailsPage() {
  return (
    <AuthGuard>
      <CourseDetailsContent />
    </AuthGuard>
  );
}
