import Index from "@/app/gamecard/Index";
import DailyTasks from "@/components/studentdashboardcomponents/dailytask/DailyTasks";
import Achievements from "@/components/studentdashboardcomponents/achievement/Achievement";
import AIPredictions from "@/components/studentdashboardcomponents/aiprediction/AiPrediction";

function CourseDetails() {
  return (
    <div className="flex min-h-screen bg-[#F4FAFC]">
      <div className="">{/* <Sidebar /> */}</div>

      <div className="flex-1 flex flex-col mt-2">
        {/* <Header /> */}

        <div className="flex gap-6 mr-6">
          {/* Left side (Game Index) */}
          <div className="flex-1">
            <Index />
          </div>

          {/* Right side (DailyTasks, Achievements, AIPredictions) */}
          <div className="w-[320px] flex flex-col items-end space-y-6 mt-8">
            <DailyTasks />
            <Achievements />
            <AIPredictions />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetails;
