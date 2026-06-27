"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { UploadCloud, Loader2, CheckCircle2 } from "lucide-react"
import { useState } from "react"
import { createClient } from "@/utils/supabase/client"

export default function UploadPage() {
  const [isUploading, setIsUploading] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const supabase = createClient()

  async function handleFileUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return

    setIsUploading(true)
    setError(null)
    setUploadSuccess(false)

    try {
      const { data: userData, error: userError } = await supabase.auth.getUser()
      if (userError || !userData.user) throw new Error("You must be logged in to upload files.")

      const fileExt = file.name.split('.').pop()
      const fileName = `${Math.random().toString(36).substring(2, 15)}.${fileExt}`
      const filePath = `${userData.user.id}/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('materials')
        .upload(filePath, file)

      if (uploadError) throw uploadError

      setUploadSuccess(true)
      // Reset the file input
      event.target.value = ''
      
    } catch (err: any) {
      console.error("Upload Error:", err)
      setError(err.message || "An error occurred during upload.")
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto w-full h-full">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Upload Material</h1>
        <p className="text-muted-foreground text-lg mt-2">
          Upload your notes, presentations, or PDFs to start learning.
        </p>
      </div>

      <div className={`mt-8 border-2 border-dashed rounded-xl p-12 text-center transition-colors flex flex-col items-center justify-center min-h-[400px] ${
        uploadSuccess 
          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20' 
          : error 
            ? 'border-red-500 bg-red-50 dark:bg-red-950/20'
            : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900/50'
      }`}>
        
        {isUploading ? (
          <div className="flex flex-col items-center">
            <Loader2 className="h-16 w-16 text-blue-600 animate-spin mb-6" />
            <h3 className="text-2xl font-semibold mb-2">Uploading your file...</h3>
            <p className="text-zinc-500 text-lg">Please do not close this window.</p>
          </div>
        ) : uploadSuccess ? (
          <div className="flex flex-col items-center">
            <CheckCircle2 className="h-20 w-20 text-emerald-500 mb-6" />
            <h3 className="text-2xl font-semibold text-emerald-700 dark:text-emerald-400 mb-2">Upload Complete!</h3>
            <p className="text-emerald-600 dark:text-emerald-500 mb-8 text-lg">Your material has been securely saved.</p>
            <Button onClick={() => setUploadSuccess(false)} variant="outline" className="px-8 py-6 text-lg">
              Upload Another File
            </Button>
          </div>
        ) : (
          <>
            <div className="h-20 w-20 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center mb-6">
              <UploadCloud className="h-10 w-10" />
            </div>
            <h3 className="text-2xl font-semibold mb-2">Click to upload or drag and drop</h3>
            <p className="text-zinc-500 mb-8 text-lg">Supports PDF, DOCX, and PPTX (Max 10MB)</p>
            
            {error && (
              <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg max-w-md w-full text-sm">
                {error}
                <p className="text-xs mt-2 opacity-70">Hint: Did you create the 'materials' bucket in Supabase and enable RLS?</p>
              </div>
            )}

            <div className="flex justify-center w-full">
              <Label htmlFor="file-upload" className="cursor-pointer">
                <Button className="pointer-events-none px-8 py-6 text-lg" size="lg">Select File</Button>
              </Label>
              <Input 
                type="file" 
                className="hidden" 
                id="file-upload" 
                accept=".pdf,.docx,.pptx"
                onChange={handleFileUpload}
                disabled={isUploading}
              />
            </div>
          </>
        )}
      </div>
    </div>
  )
}
