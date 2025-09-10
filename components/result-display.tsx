"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check, Copy, CopyCheck, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"

interface ResultDisplayProps {
  result: any
  onReset?: () => void
}

export default function ResultDisplay({ result, onReset }: ResultDisplayProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null)
  const [copiedAll, setCopiedAll] = useState(false)

  const formattedResult = {
    result: "0",
    appid: result.appid,
    ticket: result.ticket,
    randstr: result.randstr,
    // 只显示必要的攻击检测字段
    ...(result.attackDetection && {
      sig: result.sig,
      _wv: result._wv,
      _wwv: result._wwv,
      attackDetection: result.attackDetection,
      timestamp: result.timestamp
    })
  }

  const copyToClipboard = async (text: string, field?: string) => {
    try {
      await navigator.clipboard.writeText(text)
      if (field) {
        setCopiedField(field)
        setTimeout(() => setCopiedField(null), 2000)
      } else {
        setCopiedAll(true)
        setTimeout(() => setCopiedAll(false), 2000)
      }
    } catch (err) {
      console.error("Failed to copy: ", err)
    }
  }

  return (
    <div className="space-y-4">
      <div className={`p-4 rounded-md ${result.attackDetection ? 'bg-orange-500' : 'bg-green-500'}`}>
        <h2 className="text-white font-medium flex items-center">
          <Check className="mr-2 h-5 w-5" />
          {result.attackDetection ? '身份验证滑块ticket数据获取成功' : '验证成功'}
        </h2>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800">验证结果</h3>
          <div className="flex space-x-2">
            {onReset && (
              <Button variant="outline" size="sm" className="text-xs" onClick={onReset}>
                <RotateCcw className="h-3.5 w-3.5 mr-1" />
                重新验证
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              className={cn("text-xs transition-all", copiedAll && "bg-green-50 text-green-600 border-green-200")}
              onClick={() => copyToClipboard(JSON.stringify(formattedResult, null, 2))}
            >
              {copiedAll ? (
                <>
                  <CopyCheck className="h-3.5 w-3.5 mr-1" />
                  已复制
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 mr-1" />
                  复制全部
                </>
              )}
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          {Object.entries(formattedResult).map(([key, value]) => (
            <div key={key} className="bg-gray-50 p-3 rounded-md">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-gray-500">{key}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  className={cn("h-7 px-2 text-xs transition-all", copiedField === key && "text-green-600")}
                  onClick={() => copyToClipboard(String(value), key)}
                >
                  {copiedField === key ? (
                    <>
                      <CopyCheck className="h-3.5 w-3.5 mr-1" />
                      已复制
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 mr-1" />
                      复制
                    </>
                  )}
                </Button>
              </div>
              <div className="font-mono text-sm bg-white p-2 rounded border border-gray-200 break-all">
                {String(value)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
