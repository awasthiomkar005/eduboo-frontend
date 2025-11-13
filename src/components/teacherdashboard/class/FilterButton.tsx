import { Sliders } from "lucide-react"

export default function FilterButton() {
  return (
    <button className="w-10 h-10 rounded-lg bg-gray-900 text-white flex items-center justify-center hover:bg-gray-800 transition-colors">
      <Sliders className="w-5 h-5" />
    </button>
  )
}