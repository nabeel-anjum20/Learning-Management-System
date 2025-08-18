import { Skeleton } from "@/components/ui/skeleton"

function CourseDetailsSkeleton() {
  return (
    <div className='mx-auto p-4'>
      {/* Header Section */}
      <div className='bg-gray-900 text-white p-8 rounded-t-lg'>
        <Skeleton className='h-9 w-3/4 mb-4' /> {/* Title - matches text-3xl */}
        <Skeleton className='h-6 w-2/3 mb-4' />  {/* Subtitle - matches text-xl */}
        <div className='flex flex-wrap items-center gap-4 mt-2 text-sm'>
          <Skeleton className='h-4 w-40' />
          <Skeleton className='h-4 w-32' />
          <div className='flex items-center'>
            <Skeleton className='h-4 w-4 mr-1 rounded-full' /> {/* Globe icon */}
            <Skeleton className='h-4 w-20' />
          </div>
          <Skeleton className='h-4 w-28' />
        </div>
      </div>

      {/* Body Section */}
      <div className='flex flex-col md:flex-row gap-8 mt-8'>
        {/* Left Main Content */}
        <main className='flex-grow space-y-8'>
          {/* What You'll Learn Card */}
          <div className="border rounded-lg overflow-hidden w-140 h-42">
            <div className="p-6 border-b">
              <Skeleton className='h-6 w-48' /> {/* CardTitle */}
            </div>
            <div className='p-6'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                {[...Array(4)].map((_, i) => (
                  <div key={i} className='flex items-start'>
                    <Skeleton className='h-5 w-5 mr-2 rounded-full flex-shrink-0' /> {/* CheckCircle */}
                    <Skeleton className='h-5 w-full' /> {/* Objective text */}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Course Description Card */}
          <div className="border rounded-lg overflow-hidden w-140 h-42">
            <div className="p-6 border-b">
              <Skeleton className='h-6 w-48' /> {/* CardTitle */}
            </div>
            <div className='p-6 space-y-2'>
              <Skeleton className='h-4 w-full' />
              <Skeleton className='h-4 w-11/12' />
              <Skeleton className='h-4 w-3/4' />
              <Skeleton className='h-4 w-5/6' />
              <Skeleton className='h-4 w-2/3' />
            </div>
          </div>

          {/* Course Curriculum Card */}
          <div className="border rounded-lg overflow-hidden w-140 h-47">
            <div className="p-6 border-b">
              <Skeleton className='h-6 w-48' /> {/* CardTitle */}
            </div>
            <div className='p-6'>
              <div className='space-y-4'>
                {[...Array(5)].map((_, i) => (
                  <div key={i} className='flex items-center'>
                    <Skeleton className='h-4 w-4 mr-2' /> {/* PlayCircle/Lock */}
                    <Skeleton className='h-4 w-64' /> {/* Curriculum title */}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className='w-full md:w-80 flex-shrink-0 '>
          <div className="border rounded-lg overflow-hidden w-180 left-150 absolute h-140">
            <div className="p-2">
              <Skeleton className='aspect-video  rounded-md' /> {/* VideoPlayer */}
            </div>
            <div className='p-6 space-y-4'>
              <Skeleton className='h-8 w-24' /> {/* Price */}
              <Skeleton className='h-10 w-full rounded-md' /> {/* Button */}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default CourseDetailsSkeleton