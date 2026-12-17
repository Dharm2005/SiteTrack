
import React from "react";
import { useSelector } from "react-redux";

const SkeletonBox = ({ className = "" }) => (
  <div className={`bg-gray-200 animate-pulse ${className}`} />
);

// Reusable Card Heading Skeleton
const SkeletonHeading = ({ className = "", titleWidth = "w-24" }) => (
  <div className={`flex items-center ${className}`}>
    <SkeletonBox className="w-7 h-7 rounded-lg mr-2 shrink-0" />
    <SkeletonBox className={`h-4 rounded ${titleWidth}`} />
  </div>
);

const SiteDetailSkeleton = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header Bar Skeleton */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">

            {/* Back to Sites */}
            <div className="flex items-center space-x-2">
              <SkeletonBox className="w-5 h-5 rounded" />
              <SkeletonBox className="w-24 h-5 rounded" />
            </div>

            <div className="flex items-center space-x-4">

              {/* Status Badge */}
              <div className="flex items-center space-x-2 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg">
                <SkeletonBox className="w-2 h-2 rounded-full" />
                <div className="h-5 flex items-center">
                  <SkeletonBox className="w-10 h-4 rounded" />
                </div>
              </div>

              {/* Recycle Bin - Manager Only */}
              {user?.role === "manager" && (
                <div className="flex items-center space-x-2 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg">
                  <SkeletonBox className="w-4 h-4 rounded" />
                  <div className="h-5 flex items-center">
                    <SkeletonBox className="w-20 h-4 rounded" />
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* Upper Section */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 p-6">

            {/* LEFT SIDE - Site Image */}
            <div className="lg:col-span-2">
              <div className="relative h-66 rounded-xl overflow-hidden bg-gray-200">

                {/* Image Placeholder */}
                <SkeletonBox className="absolute inset-0" />

                {/* Site Name and Location Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-gray-300/70 to-transparent">

                  {/* Site Name */}
                  <div className="h-8 flex items-center mb-1">
                    <SkeletonBox className="w-44 h-6 rounded bg-gray-100" />
                  </div>

                  {/* Site Location */}
                  <div className="flex items-center h-5">
                    <SkeletonBox className="w-4 h-4 rounded mr-1 bg-gray-100" />
                    <SkeletonBox className="w-20 h-4 rounded bg-gray-100" />
                  </div>

                </div>
              </div>
            </div>

            {/* RIGHT SIDE - Three Detail Cards */}
            <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-4">

              {/* Site Details Card */}
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-sm p-3 border border-gray-100 h-full">

                <SkeletonHeading
                  className="mb-2"
                  titleWidth="w-20"
                />

                <div className="space-y-1.5">
                  {[0, 1, 2].map((item) => (
                    <div
                      key={item}
                      className="bg-white rounded-lg p-2 border border-gray-100"
                    >
                      {/* Field Label */}
                      <div className="h-4 flex items-center mb-0.5">
                        <SkeletonBox className="w-12 h-3 rounded" />
                      </div>

                      {/* Field Value */}
                      <div className="h-5 flex items-center">
                        <SkeletonBox
                          className={`h-4 rounded ${
                            item === 0
                              ? "w-16"
                              : item === 1
                              ? "w-28"
                              : "w-12"
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Manager Details Card */}
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-sm p-4 border border-gray-100 h-full">

                <SkeletonHeading
                  className="mb-3"
                  titleWidth="w-16"
                />

                <div className="space-y-2">

                  {/* Manager Image and Name */}
                  <div className="bg-white rounded-lg p-3 border border-gray-100">
                    <div className="flex items-center space-x-2">
                      <SkeletonBox className="w-10 h-10 rounded-full shrink-0" />

                      <div className="flex-1 min-w-0">
                        <SkeletonBox className="w-full max-w-28 h-4 rounded" />
                      </div>
                    </div>
                  </div>

                  {/* Manager Gender */}
                  <div className="bg-white rounded-lg p-3 border border-gray-100">
                    <div className="h-4 flex items-center mb-1">
                      <SkeletonBox className="w-12 h-3 rounded" />
                    </div>

                    <div className="h-5 flex items-center">
                      <SkeletonBox className="w-10 h-4 rounded" />
                    </div>
                  </div>

                  {/* Manager Phone Number */}
                  <div className="bg-white rounded-lg p-3 border border-gray-100">
                    <div className="flex items-center">
                      <SkeletonBox className="w-5 h-5 rounded-md mr-2 shrink-0" />
                      <SkeletonBox className="w-24 h-3 rounded" />
                    </div>
                  </div>

                </div>
              </div>

              {/* Quick Actions Card */}
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-sm p-4 border border-gray-100 h-full flex flex-col">

                <SkeletonHeading
                  className="mb-3"
                  titleWidth="w-24"
                />

                <div className="space-y-2 flex-1">

                  {/* Workers and Expenses */}
                  {[0, 1].map((item) => (
                    <div
                      key={item}
                      className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <SkeletonBox className="w-8 h-8 rounded-lg shrink-0" />

                        <SkeletonBox
                          className={`h-4 rounded ${
                            item === 0 ? "w-14" : "w-16"
                          }`}
                        />
                      </div>

                      <SkeletonBox className="w-4 h-4 rounded shrink-0" />
                    </div>
                  ))}

                  {/* Generate Report */}
                  <div className="w-full flex items-center justify-center space-x-2 bg-white border border-gray-200 px-4 py-3 rounded-lg mt-auto">
                    <SkeletonBox className="w-8 h-8 rounded-lg shrink-0" />
                    <SkeletonBox className="w-24 h-4 rounded" />
                  </div>

                </div>
              </div>

            </div>
          </div>
        </div>

        {/* LOWER SECTION - Notes & Reminders */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">

          {/* Section Heading */}
          <div className="p-6 border-b border-gray-100">

            <div className="flex items-center h-7">
              <SkeletonBox className="w-5 h-5 rounded mr-2" />
              <SkeletonBox className="w-48 h-5 rounded" />
            </div>

            {/* Section Subtitle */}
            <div className="h-5 flex items-center mt-1">
              <SkeletonBox className="w-44 h-4 rounded" />
            </div>

          </div>

          {/* Notes Content Placeholder */}
          <div className="p-6">
            <SkeletonBox className="w-full h-24 rounded-xl" />
          </div>

        </div>

      </div>
    </div>
  );
};

export default SiteDetailSkeleton;
