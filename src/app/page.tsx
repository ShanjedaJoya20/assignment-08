"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { getPopularCourses, instructors, learningTips, getTrendingCourses } from "@/lib/course-data";
import toast from "react-hot-toast";

export default function HomePage() {
  const popularCourses = getPopularCourses();
  const trendingCourses = getTrendingCourses();

  const heroSlides = [
    {
      title: "Upgrade Your Skills Today 🚀",
      subtitle: "Learn from Industry Experts",
      desc: "Access 100+ courses taught by top instructors worldwide.",
      bg: "from-indigo-600 via-purple-600 to-pink-500",
    },
    {
      title: "Learn at Your Own Pace 📚",
      subtitle: "Flexible Online Learning",
      desc: "Study anytime, anywhere with lifetime access to course materials.",
      bg: "from-blue-600 via-cyan-500 to-teal-400",
    },
    {
      title: "Build Your Dream Career 💼",
      subtitle: "Job-Ready Skills",
      desc: "Get practical skills that employers are looking for right now.",
      bg: "from-orange-500 via-red-500 to-pink-600",
    },
  ];

  return (
    <div>
      {/* Hero Section with Swiper */}
      <section>
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop={true}
          className="w-full"
        >
          {heroSlides.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className={`bg-gradient-to-r ${slide.bg} py-20 md:py-28 px-4`}>
                <div className="max-w-4xl mx-auto text-center text-white">
                  <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl font-semibold mb-3 text-white/90">
                    {slide.subtitle}
                  </p>
                  <p className="text-base md:text-lg text-white/80 mb-8 max-w-2xl mx-auto">
                    {slide.desc}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                      href="/courses"
                      className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
                    >
                      Browse Courses
                    </Link>
                    <Link
                      href="/register"
                      className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
                    >
                      Get Started Free
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Popular Courses Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              🔥 Popular Courses
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Top-rated courses chosen by our community of learners worldwide
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {popularCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 bg-indigo-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                    {course.level}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-1 mb-1">
                    <span className="text-xs px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-full font-medium">
                      {course.category}
                    </span>
                    <span className="text-xs text-gray-400">|</span>
                    <span className="text-xs text-gray-500">{course.duration}</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">
                    {course.title}
                  </h3>
                  <p className="text-xs text-gray-500 mb-3">by {course.instructor}</p>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-yellow-500">★</span>
                    <span className="text-sm font-semibold text-gray-800">{course.rating}</span>
                    <span className="text-xs text-gray-400">({course.students?.toLocaleString()} students)</span>
                  </div>
                  <Link
                    href={`/courses/${course.id}`}
                    className="block w-full text-center bg-indigo-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-700 transition-colors"
            >
              View All Courses
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Courses Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              📈 Trending Courses
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Most popular courses among our students this month
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
              >
                <div className="relative overflow-hidden h-40">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-white text-sm font-semibold line-clamp-1">{course.title}</span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-xs text-gray-500 mb-1">{course.instructor}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500 text-xs">★</span>
                      <span className="text-xs font-semibold">{course.rating}</span>
                    </div>
                    <span className="text-xs text-gray-400">{course.students?.toLocaleString()} students</span>
                  </div>
                  <Link
                    href={`/courses/${course.id}`}
                    onClick={() => toast.success("Redirecting to course details!")}
                    className="mt-3 block w-full text-center bg-gray-50 text-indigo-600 py-1.5 rounded-lg text-xs font-medium hover:bg-indigo-50 transition-colors border border-indigo-100"
                  >
                    Learn More →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Tips Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              💡 Learning Tips
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Proven strategies to accelerate your learning journey
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {learningTips.map((tip, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-100"
              >
                <div className="text-4xl mb-4">{tip.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{tip.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Instructors Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              🏆 Top Instructors
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Learn from industry experts with years of practical experience
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {instructors.map((instructor, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow border border-gray-100"
              >
                <div className="relative mx-auto w-24 h-24 mb-4">
                  <img
                    src={instructor.image}
                    alt={instructor.name}
                    className="w-full h-full rounded-full object-cover border-4 border-indigo-100"
                  />
                </div>
                <h3 className="font-semibold text-gray-900">{instructor.name}</h3>
                <p className="text-sm text-indigo-600 font-medium mb-2">{instructor.role}</p>
                <p className="text-xs text-gray-500 mb-4 leading-relaxed">{instructor.bio}</p>
                <div className="flex justify-center gap-4 text-xs text-gray-500 border-t border-gray-100 pt-4">
                  <span>🎓 {instructor.courses} courses</span>
                  <span>👥 {instructor.students.toLocaleString()}+</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Learning?
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Join thousands of learners and transform your career today. 
            Get started with a free account.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
            >
              Create Free Account
            </Link>
            <Link
              href="/courses"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Explore Courses
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
