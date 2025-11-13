import { AlertCircle } from "lucide-react"

export default function AlertBanner({ pendingCount }: { pendingCount: number }) {
  return (
    <div className="mb-6 inline-flex items-center gap-3 border-2 border-red-500 rounded-full px-4 py-2 bg-white">
      <AlertCircle size={18} className="text-red-500 flex-shrink-0" />
      <span className="text-red-500 font-semibold text-sm whitespace-nowrap">
        {pendingCount} Pending Submissions Needing Review
      </span>
    </div>
  )
}
