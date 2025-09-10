"use client"

import { useEffect, useRef } from "react"

interface CaptchaVerificationProps {
  onComplete: (result: any) => void
}

export default function CaptchaVerification({ onComplete }: CaptchaVerificationProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const scriptLoaded = useRef<boolean>(false)

  useEffect(() => {
    // Create a container for the captcha
    const captchaContainer = document.createElement("div")
    captchaContainer.className = "captcha-page"
    containerRef.current?.appendChild(captchaContainer)

    // Define the captchaCallback function in the global scope
    window.captchaCallback = (res: any) => {
      // 检查是否为攻击检测模式
      const envfrom = window.getQueryParam("envfrom")
      const isAttackDetection = envfrom === "diff-protect"
      
      const result = {
        result: "0",
        appid: res.appid,
        ticket: res.ticket,
        randstr: res.randstr,
        // 添加攻击检测相关信息
        ...(isAttackDetection && {
          sig: decodeURIComponent(window.getQueryParam("sig") || ""),
          _wv: window.getQueryParam("_wv"),
          _wwv: window.getQueryParam("_wwv"),
          attackDetection: true,
          timestamp: new Date().toISOString()
        })
      }
      
      console.log(result)
      onComplete(result)
    }

    // Define helper functions
    window.ajax = (url: string, method: string, para: any, cb: Function, type?: any) => {
      const xhr = new XMLHttpRequest()
      xhr.open(method, url)
      xhr.onreadystatechange = () => {
        if (xhr.readyState == 4) {
          if (
            (xhr.status >= 200 && xhr.status < 300) ||
            xhr.status === 304 ||
            xhr.status === 1223 ||
            xhr.status === 0
          ) {
            if (typeof type == "undefined" && xhr.responseText) {
              cb(eval("(" + xhr.responseText + ")"))
            } else {
              cb(xhr.responseText)
            }
          }
        }
      }
      xhr.send(para)
      return xhr
    }

    window.getQueryParam = (param: string) => {
      const url = window.location.href || ""
      const reg = new RegExp("[?&]" + param + "=([^&#]*)", "i")
      const value = reg.exec(url)
      return value ? value[1] : null
    }

    window.reportError = (errorType: string, errorMessage?: string) => {
      let urlStr = "https://ti.qq.com/safe/tools/captcha/" + errorType
      if (errorMessage) {
        urlStr = urlStr + "?m=" + encodeURIComponent(errorMessage)
      }
      window.ajax(urlStr, "get", null, () => {})
    }

    window.loadErrorCallback = () => {
      const appid = ""
      const ticket = "terror_1001_" + appid + "_" + Math.floor(new Date().getTime() / 1000)
      const result = {
        ret: 0,
        randstr: "@" + Math.random().toString(36).substr(2),
        ticket: ticket,
        errorCode: 1001,
        errorMessage: "jsload_error",
      }
      console.log(result)
      window.captchaCallback(result)
    }

    window.loadScript = (src: string, callback: Function, err: Function) => {
      const tag = document.createElement("script")
      tag.onload = tag.onreadystatechange = function () {
        if (!this.readyState || this.readyState === "loaded" || this.readyState === "complete") {
          if (typeof callback == "function") {
            callback()
          }
          tag.onload = tag.onreadystatechange = null
          if (tag.parentNode) {
            tag.parentNode.removeChild(tag)
          }
        }
      }
      tag.onerror = err as any
      tag.src = src
      document.getElementsByTagName("head")[0].appendChild(tag)
    }

    window.initCaptcha = () => {
      try {
        // 解析URL参数
        const uin = window.getQueryParam("uin")
        const sid = window.getQueryParam("sid")
        const aid = window.getQueryParam("aid")
        const loginAppId = window.getQueryParam("login_appid")
        const fromOldPC = window.getQueryParam("fromOldPc")
        const envfrom = window.getQueryParam("envfrom")
        const sig = window.getQueryParam("sig")
        const _wv = window.getQueryParam("_wv")
        const _wwv = window.getQueryParam("_wwv")
        
        // 检测是否为攻击检测模式
        const isAttackDetection = envfrom === "diff-protect"
        
        const appid = aid || (fromOldPC ? "1" : "2081081773")
        const isSupportRem = window.addEventListener && document.querySelector

        const userAgent = window.navigator.userAgent
        const options = {
          type: "full",
          showHeader: false,
          login_appid: loginAppId,
          uin: uin,
          sid: sid,
          enableAged: true,
          // 添加攻击检测相关参数
          ...(isAttackDetection && {
            envfrom: envfrom,
            sig: sig,
            _wv: _wv,
            _wwv: _wwv,
            attackDetection: true
          })
        }

        if (fromOldPC) {
          options.type = isSupportRem ? "inline" : "embed"
          options.captchaWidth = 236
          if (window.oldPcCallNative) window.oldPcCallNative("NotifyPageLoaded")
        }

        if (userAgent.indexOf("CurrentMode/3") > -1) {
          options.enableAged = "force"
        }

        const captcha = new window.TencentCaptcha(
          appid,
          (res: any) => {
            try {
              window.captchaCallback(res)
            } catch (error) {
              window.reportError("callbackError")
            }
          },
          options,
        )

        captcha.show()
      } catch (error) {
        window.reportError("initError")
        const appid = "2081081773"
        const res = {
          ret: 0,
          randstr: "@" + Math.random().toString(36).substr(2),
          ticket: "terror_1001_" + appid + "_" + Math.floor(new Date().getTime() / 1000),
          errorCode: 1001,
          errorMessage: "jsload_error",
        }
        window.captchaCallback(res)
      }
    }

    // Load the captcha script
    if (!scriptLoaded.current) {
      window.loadScript(
        "https://captcha.gtimg.com/TCaptcha.js",
        () => {
          window.initCaptcha()
        },
        () => {
          window.reportError("jsLoadError")
          window.loadScript(
            "https://ssl.captcha.qq.com/TCaptcha.js",
            () => {
              window.initCaptcha()
            },
            () => {
              window.loadErrorCallback()
            },
          )
        },
      )
      scriptLoaded.current = true
    }

    // Cleanup function
    return () => {
      if (containerRef.current) {
        containerRef.current.innerHTML = ""
      }
    }
  }, [onComplete])

  return <div ref={containerRef} className="w-full h-full" />
}
