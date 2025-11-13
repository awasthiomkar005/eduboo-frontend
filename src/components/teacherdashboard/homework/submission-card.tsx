export default function SubmissionCard({
  name,
  initials,
  submittedOn,
}: {
  name: string
  initials: string
  submittedOn: string
}) {
  return (
    <div className="flex items-center justify-between p-6 bg-white border border-gray-200 rounded-xl hover:shadow-sm transition-shadow">
      {/* Left Content */}
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="w-12 h-12 rounded-full bg-gray-600 text-white flex items-center justify-center font-semibold text-base flex-shrink-0">
          {initials}
        </div>

        {/* Info */}
        <div>
          <h3 className="text-gray-800 font-semibold text-base">{name}</h3>
          <p className="text-sm text-gray-600">Submitted on: {submittedOn}</p>
        </div>
      </div>

      {/* Review Button */}
      <button className="px-6 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-colors flex-shrink-0 text-sm">
        Review Now
      </button>
    </div>
  )
}
