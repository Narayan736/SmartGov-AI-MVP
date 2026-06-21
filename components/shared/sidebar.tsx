import Link from 'next/link'
import { Home, List, FolderUp } from 'lucide-react'

export function Sidebar() {
  return (
    <aside className="w-64 bg-zinc-900 text-white min-h-screen flex flex-col">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-emerald-400">SmartGov AI</h2>
        <p className="text-zinc-400 text-sm mt-1">Farmer Decision Support</p>
      </div>
      <nav className="flex-1 px-4 space-y-2">
        <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-zinc-800 text-emerald-300">
          <Home className="w-5 h-5" />
          <span>Dashboard</span>
        </Link>
        <Link href="/schemes" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300">
          <List className="w-5 h-5" />
          <span>Scheme Explorer</span>
        </Link>
        <Link href="/applications" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-zinc-800 text-zinc-300">
          <FolderUp className="w-5 h-5" />
          <span>My Applications</span>
        </Link>
      </nav>
      <div className="p-4 border-t border-zinc-800">
        <p className="text-xs text-zinc-500">MVP Hackathon Edition</p>
      </div>
    </aside>
  )
}
