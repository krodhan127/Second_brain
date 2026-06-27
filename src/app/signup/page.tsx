import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { signup } from "../auth-actions"

export default function SignupPage({
  searchParams,
}: {
  searchParams: { message: string, error: string }
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold tracking-tighter">Create an account</h1>
          <p className="text-zinc-500 dark:text-zinc-400">
            Enter your email below to create your account
          </p>
        </div>
        
        {searchParams?.message && (
          <div className="bg-emerald-50 text-emerald-600 p-4 rounded-md text-sm text-center font-medium border border-emerald-200">
            {searchParams.message}
          </div>
        )}
        {searchParams?.error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-md text-sm text-center font-medium border border-red-200">
            {searchParams.error}
          </div>
        )}
        
        {/* We will handle the message via URL params client-side or server-side. Since this is a server component by default, we can read searchParams */}
        <form className="space-y-4" action={signup}>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" placeholder="m@example.com" required type="email" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" required type="password" />
          </div>
          <Button className="w-full" type="submit">
            Sign Up
          </Button>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-zinc-50 dark:bg-zinc-950 px-2 text-zinc-500">
                Or continue with
              </span>
            </div>
          </div>
          <Button variant="outline" className="w-full" type="button">
            Google
          </Button>
        </form>
        <div className="text-center text-sm">
          Already have an account?{" "}
          <Link href="/login" className="underline underline-offset-4">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  )
}
