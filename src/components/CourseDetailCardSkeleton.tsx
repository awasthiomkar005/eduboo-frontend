export function CourseDetailCardSkeleton() {
  return (
    <div className="max-w-[95%] sm:max-w-[90%] lg:max-w-7xl p-4 sm:p-6 bg-white rounded-2xl sm:rounded-3xl shadow-lg flex flex-col lg:flex-row gap-6 lg:gap-8 mx-auto animate-pulse">
      {/* Left Content Skeleton */}
      <div className="flex-1 flex flex-col gap-6 lg:gap-8">
        {/* What will you learn section skeleton */}
        <div className="flex flex-col gap-4 sm:gap-6">
          <div className="h-7 sm:h-8 bg-gray-200 rounded-lg w-48 mx-auto"></div>
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4">
            {[...Array(6)].map((_, index) => (
              <div
                key={index}
                className="p-3 sm:p-4 rounded-lg sm:rounded-xl border border-gray-200 bg-white flex items-center justify-center gap-2 sm:gap-3"
              >
                <div className="flex items-center justify-center gap-2 sm:gap-3">
                  <div className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-gray-200 rounded-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-16 sm:w-20"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chapters section skeleton */}
        <div className="flex flex-col gap-3 sm:gap-4">
          <div className="h-7 sm:h-8 bg-gray-200 rounded-lg w-32"></div>
          <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-200 overflow-hidden">
            {[...Array(5)].map((_, index) => (
              <div
                key={index}
                className="p-3 sm:p-4 border-b border-gray-200 flex items-start gap-3 sm:gap-4"
              >
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-200 rounded flex-shrink-0 mt-0.5"></div>
                <div className="flex-1 min-w-0 space-y-2">
                  <div className="h-5 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
              </div>
            ))}
            <div className="p-4 text-center">
              <div className="h-5 bg-gray-200 rounded w-24 mx-auto"></div>
            </div>
          </div>
        </div>

        {/* Trial callout skeleton */}
        <div className="p-4 sm:p-6 bg-gray-100 rounded-xl sm:rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
          <div className="text-center sm:text-left space-y-2">
            <div className="h-5 bg-gray-200 rounded w-48"></div>
            <div className="h-6 bg-gray-200 rounded w-56"></div>
          </div>
          <div className="h-10 bg-gray-200 rounded-lg w-32"></div>
        </div>

        {/* Certificate section skeleton */}
        <div className="flex flex-col gap-3 sm:gap-4">
          <div className="h-7 sm:h-8 bg-gray-200 rounded-lg w-32"></div>
          <div className="h-auto min-h-[14rem] sm:h-56 p-4 sm:p-5 bg-white rounded-xl sm:rounded-2xl border border-gray-200 flex flex-col sm:flex-row gap-4 sm:gap-5">
            <div className="w-full sm:w-64 h-40 sm:h-48 bg-gray-200 rounded-lg"></div>
            <div className="flex-1 space-y-3 sm:space-y-5">
              <div className="space-y-2">
                <div className="h-7 bg-gray-200 rounded w-40"></div>
                <div className="space-y-1">
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                  <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                  <div className="h-4 bg-gray-200 rounded w-4/6"></div>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="h-6 bg-gray-200 rounded-full w-20"></div>
                <div className="h-6 bg-gray-200 rounded-full w-24"></div>
                <div className="h-6 bg-gray-200 rounded-full w-28"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right sidebar - Pricing card skeleton */}
      <div className="w-full lg:w-80 xl:w-96 flex-shrink-0 p-4 sm:p-6 bg-white rounded-xl sm:rounded-2xl border border-gray-200 shadow-sm">
        <div className="w-full aspect-video bg-gray-200 rounded-lg sm:rounded-xl mb-4 sm:mb-6"></div>

        <div className="p-2 sm:p-3 rounded-lg border border-gray-200 text-center mb-3 sm:mb-4">
          <div className="h-4 bg-gray-200 rounded w-32 mx-auto"></div>
        </div>

        <div className="flex flex-col gap-2 sm:gap-3">
          <div className="flex items-end gap-2">
            <div className="h-7 bg-gray-200 rounded w-20"></div>
            <div className="h-4 bg-gray-200 rounded w-16"></div>
          </div>

          <div className="space-y-1">
            <div className="flex items-end gap-2">
              <div className="h-5 bg-gray-200 rounded w-24"></div>
              <div className="h-4 bg-gray-200 rounded w-16"></div>
            </div>
            <div className="h-3 bg-gray-200 rounded w-28"></div>
          </div>

          <div className="space-y-3 sm:space-y-4 p-3 sm:p-4 bg-gray-50 rounded-lg border">
            <div className="flex items-center">
              <div className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-32"></div>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-36"></div>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-28"></div>
            </div>
          </div>

          <div className="w-full py-2 sm:py-3 bg-gray-200 rounded-full mt-1 sm:mt-2"></div>
        </div>
      </div>
    </div>
  );
}