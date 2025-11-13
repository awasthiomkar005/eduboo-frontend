import GameDescription from "@/app/gamecard/GameDescription";
import Header from "@/components/studentdashboardcomponents/header/HeaderBar";
import Sidebar from "@/components/studentdashboardcomponents/sidebar/Sidebar";

export default async function GamePage({
  params
}: {
  params: Promise<{ id: string }>
}) {
  // Await the params Promise
  const { id } = await params;

  return (
    <div className="min-h-screen bg-[#F4FAFC]">
      <Header className="ml-[240px] mr-2" />
      <Sidebar />
      <div className="py-4 p-4">
        <GameDescription gameId={id} />
      </div>
    </div>
  );
}