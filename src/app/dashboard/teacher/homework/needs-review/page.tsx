import SubmissionCard from "@/components/teacherdashboard/homework/submission-card";
import AlertBanner from "@/components/teacherdashboard/homework/alert-banner";

export default function SubmissionReviewPage() {
  const submissions = [
    {
      id: 1,
      name: "Garlic Potato",
      initials: "GS",
      submittedOn: "Oct 11,2025",
    },
    {
      id: 2,
      name: "Garlic Potato",
      initials: "GS",
      submittedOn: "Oct 11,2025",
    },
    {
      id: 3,
      name: "Garlic Potato",
      initials: "GS",
      submittedOn: "Oct 11,2025",
    },
    {
      id: 4,
      name: "Garlic Potato",
      initials: "GS",
      submittedOn: "Oct 11,2025",
    },
  ]

  return (
    <main className="min-h-screen bg-gray-50 px-12 py-8">
      <div className="max-w-6xl mx-auto relative">
        {/* Top Right Badge */}
        <div className="absolute top-0 right-0">
          <div className="border-2 border-red-500 rounded-full px-4 py-2 bg-white">
            <span className="text-red-500 font-semibold text-sm">4 Pending</span>
          </div>
        </div>

        {/* Alert Banner */}
        <AlertBanner pendingCount={4} />

        {/* Header Section */}
        <div className="mb-6 pt-2">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Quadratic Equations Practice</h1>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>Mathematics</span>
            <span>•</span>
            <span>Grade 10</span>
          </div>
        </div>

        {/* Submissions List */}
        <div className="space-y-3">
          {submissions.map((submission) => (
            <SubmissionCard
              key={submission.id}
              name={submission.name}
              initials={submission.initials}
              submittedOn={submission.submittedOn}
            />
          ))}
        </div>
      </div>
    </main>
  )
}
