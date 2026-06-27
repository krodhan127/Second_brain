import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { completeProfileSetup } from "./actions"

// In a real app, you would submit this to a server action to update the user's profile in the database
export default function SetupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-4">
      <div className="w-full max-w-xl bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border p-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tighter">Set up your profile</h1>
          <p className="text-zinc-500 dark:text-zinc-400">
            Tell us a bit about yourself so we can personalize your learning experience.
          </p>
        </div>
        
        <form className="space-y-6" action={completeProfileSetup}>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" placeholder="John" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" placeholder="Doe" required />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="college">College / University</Label>
            <Input id="college" placeholder="Engineering Institute of Technology" required />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="branch">Branch</Label>
              <Input id="branch" placeholder="Computer Science" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="semester">Semester</Label>
              <Input id="semester" placeholder="e.g. 3rd Semester" required />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="goal">Primary Learning Goal</Label>
            <Input id="goal" placeholder="e.g. Prepare for finals, Learn a new skill..." required />
          </div>

          <div className="pt-4">
            <Button className="w-full text-md h-12" type="submit">
              Complete Setup
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
