"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import CaptchaVerification from "@/components/captcha-verification"
import ResultDisplay from "@/components/result-display"

export default function Home() {
  const [verificationResult, setVerificationResult] = useState<any>(null)

  const handleVerificationComplete = (result: any) => {
    setVerificationResult(result)
  }

  const handleReset = () => {
    setVerificationResult(null)
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="w-full max-w-md">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">安全验证</h1>

            {verificationResult ? (
              <ResultDisplay result={verificationResult} onReset={handleReset} />
            ) : (
              <div className="h-[400px] w-full">
                <CaptchaVerification onComplete={handleVerificationComplete} />
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
