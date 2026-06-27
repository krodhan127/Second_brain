"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar, Clock, Target, Sparkles, BookOpen, AlertCircle } from "lucide-react"
import { useState } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"

export default function StudyPlannerPage() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [planGenerated, setPlanGenerated] = useState(false)

  const handleGeneratePlan = (e: React.FormEvent) => {
    e.preventDefault()
    setIsGenerating(true)
    // Simulate AI generation time
    setTimeout(() => {
      setIsGenerating(false)
      setPlanGenerated(true)
    }, 2500)
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto w-full h-full pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Smart Study Planner</h1>
          <p className="text-muted-foreground text-lg mt-2">
            Let AI optimize your study schedule based on your exams and free time.
          </p>
        </div>
        {planGenerated && (
          <Button onClick={() => setPlanGenerated(false)} variant="outline">
            Edit Constraints
          </Button>
        )}
      </div>

      {!planGenerated ? (
        <div className="mt-8 bg-white dark:bg-zinc-950 border rounded-2xl shadow-sm p-8 max-w-2xl">
          <form onSubmit={handleGeneratePlan} className="space-y-8">
            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="text-base font-semibold flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-blue-600" />
                  Next Major Exam Date
                </Label>
                <Input type="date" required className="h-12 text-lg" />
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold flex items-center gap-2">
                  <Clock className="h-4 w-4 text-blue-600" />
                  Available Hours Per Day
                </Label>
                <Input type="number" min="1" max="16" placeholder="e.g. 4" required className="h-12 text-lg" />
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold flex items-center gap-2">
                  <Target className="h-4 w-4 text-blue-600" />
                  Target Score / Grade
                </Label>
                <Input type="text" placeholder="e.g. 90% or A+" required className="h-12 text-lg" />
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full h-14 text-lg font-medium bg-blue-600 hover:bg-blue-700 transition-all duration-300 relative overflow-hidden group"
              disabled={isGenerating}
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
              <span className="relative flex items-center gap-2 justify-center">
                {isGenerating ? (
                  <>
                    <Sparkles className="h-5 w-5 animate-pulse" />
                    Generating Optimal Plan...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    Generate AI Study Plan
                  </>
                )}
              </span>
            </Button>
          </form>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Main Schedule */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Calendar className="h-6 w-6 text-blue-600" />
              Your Optimized Schedule
            </h2>
            
            <div className="space-y-4">
              {/* Day 1 */}
              <div className="bg-white dark:bg-zinc-950 border rounded-xl p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-blue-600" />
                <h3 className="font-semibold text-lg mb-4">Today</h3>
                <div className="space-y-4">
                  <div className="flex gap-4 items-start">
                    <div className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded text-sm font-medium whitespace-nowrap">
                      17:00 - 19:00
                    </div>
                    <div>
                      <p className="font-medium text-zinc-900 dark:text-zinc-100">Deep Work: Database Systems Ch 4</p>
                      <p className="text-sm text-zinc-500 mt-1">Focus on normalization and indexing. High priority based on your recent quiz scores.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <div className="px-3 py-1 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 rounded text-sm font-medium whitespace-nowrap">
                      19:00 - 19:30
                    </div>
                    <div>
                      <p className="font-medium text-zinc-900 dark:text-zinc-100">Spaced Repetition Review</p>
                      <p className="text-sm text-zinc-500 mt-1">Review 20 flashcards generated from last week's materials.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Day 2 */}
              <div className="bg-white dark:bg-zinc-950 border rounded-xl p-6 relative overflow-hidden opacity-75">
                <div className="absolute top-0 left-0 w-1 h-full bg-zinc-300 dark:bg-zinc-700" />
                <h3 className="font-semibold text-lg mb-4">Tomorrow</h3>
                <div className="space-y-4">
                  <div className="flex gap-4 items-start">
                    <div className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 rounded text-sm font-medium whitespace-nowrap">
                      16:00 - 18:00
                    </div>
                    <div>
                      <p className="font-medium text-zinc-900 dark:text-zinc-100">Deep Work: Operating Systems</p>
                      <p className="text-sm text-zinc-500 mt-1">Process scheduling algorithms.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Plan Summary Sidebar */}
          <div className="space-y-6">
            <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 rounded-xl p-6">
              <h3 className="font-semibold text-lg mb-4 text-blue-900 dark:text-blue-100">Plan Insights</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    To reach your target of 90%, you need to maintain exactly 4 hours of focused study every day until the exam.
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <BookOpen className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    Your plan automatically includes 30-minute revision buffers to prevent the forgetting curve.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
