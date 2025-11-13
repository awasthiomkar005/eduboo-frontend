
import Wrapperlayout from "@/components/layout/WrapperLayout";
import Achievements from "@/components/studentdashboardcomponents/achievement/Achievement";
import AIPredictions from "@/components/studentdashboardcomponents/aiprediction/AiPrediction";
import DailyTasks from "@/components/studentdashboardcomponents/dailytask/DailyTasks";
import HomeworkOverview from "@/components/studentdashboardcomponents/homeworks/HomeworkOverview";


function AssignmentPage() {
    return (
        <div className="flex min-h-screen bg-[#F4FAFC]">

            <Wrapperlayout>
                <HomeworkOverview />
                <div className="w-80 lg:w-80 flex-shrink-0">
                    <div className="h-full overflow-y-auto py-6 px-3 space-y-8">
                        <DailyTasks />
                        <Achievements />
                        <AIPredictions />
                    </div>
                </div>
            </Wrapperlayout>

        </div>
    );
}
export default AssignmentPage;