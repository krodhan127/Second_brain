import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-zinc-50 dark:bg-zinc-950">
      {/* Sidebar */}
      <aside className="w-full md:w-64 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 flex flex-col">
        <div className="mb-8">
          <Link href="/dashboard" className="text-xl font-bold tracking-tight">
            Second Brain <span className="text-blue-600">OS</span>
          </Link>
        </div>
        
        <nav className="flex-1 space-y-2">
          <Link href="/dashboard">
            <Button variant="ghost" className="w-full justify-start">
              Dashboard
            </Button>
          </Link>
          <Link href="/dashboard/upload">
            <Button variant="ghost" className="w-full justify-start">
              Upload Material
            </Button>
          </Link>
          <Link href="/dashboard/study-planner">
            <Button variant="ghost" className="w-full justify-start">
              Study Planner
            </Button>
          </Link>
          <Link href="/dashboard/progress">
            <Button variant="ghost" className="w-full justify-start">
              Progress
            </Button>
          </Link>
          <Link href="/dashboard/teacher">
            <Button variant="ghost" className="w-full justify-start text-blue-600 bg-blue-50 dark:bg-blue-900/20 hover:text-blue-700 hover:bg-blue-100 dark:hover:bg-blue-900/40">
              AI Teacher Chat
            </Button>
          </Link>
        </nav>
        
        <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800 mt-auto">
          <Button variant="outline" className="w-full">
            Settings
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
