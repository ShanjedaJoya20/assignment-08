"use client";

import { useState } from "react";
import Link from "next/link";
import { courses, filterCoursesByTitle } from "@/lib/course-data";
import Loader from "@/components/Loader";

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filtered, setFiltered] = useState(courses);
  const [loading, setLoading] = useState(false);

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    setLoading(true);
    setTimeout(() => {
      setFiltered(filterCoursesByTitle(value));
      setLoading(false);
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">All Courses</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our comprehensive collection of courses and start learning today
          </p>
        </div>

        {/* Search */}
        <div className="max-w-xl mx-auto mb-10">
          <div className="relative">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search courses by title..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => handleSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Course Grid */}
        {loading ? (
          <Loader />
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No courses found matching &ldquo;{searchQuery}&rdquo;</p>
            <button
              onClick={() => handleSearch("")}
              className="mt-4 text-indigo-600 font-medium hover:text-indigo-700"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group"
              >
                <div className="relative overflow-hidden h-44">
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
                  <div className="flex items-center gap-1 mb-2">
                    <span className="text-xs px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-full font-medium">
                      {course.category}
                    </span>
                    <span className="text-xs text-gray-400">|</span>
                    <span className="text-xs text-gray-500">{course.duration}</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">{course.title}</h3>
                  <p className="text-xs text-gray-500 mb-2">by {course.instructor}</p>
                  <p className="text-xs text-gray-600 mb-3 line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-yellow-500">★</span>
                    <span className="text-sm font-semibold text-gray-800">{course.rating}</span>
                    <span className="text-xs text-gray-400">({course.price})</span>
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
        )}
      </div>
    </div>
  );
}
