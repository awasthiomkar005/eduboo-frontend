import QuickQuizzes from "@/components/studentdashboardcomponents/quickquiz/QuickQuizzes";
import Leaderboard from "@/components/studentdashboardcomponents/leaderboard/Leaderboard";
import Achievements from "@/components/studentdashboardcomponents/achievement/Achievement";
export default function QuizPage() {
  return (
    // <div className="flex bg-[#F4FAFC]">
    //     <div className="bg-[#F4FAFC] flex-1 ml-[249px]">
    //         <div className="pr-4 py-6">
    //             <QuickQuizzes variant="full" />
    //         </div>
    //     </div>
    // </div>
    <div className="min-h-screen bg-[#F4FAFC]">
      {/* Main Content Container */}
      <div className="mr-4 mt-4">
        <div className="flex gap-6">
          {/* Quiz Component - 70% width */}
          <div className="w-[80%]  rounded-3xl">
            <QuickQuizzes />
          </div>

          {/* Quiz Results Component - 30% width */}
          <div className="w-[30%] h-full">
            <Leaderboard />
            <div className="mt-6">
              <Achievements />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
