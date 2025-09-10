interface Window {
  TencentCaptcha: any
  captchaCallback: (res: any) => void
  ajax: (url: string, method: string, para: any, cb: Function, type?: any) => XMLHttpRequest
  getQueryParam: (param: string) => string | null
  reportError: (errorType: string, errorMessage?: string) => void
  loadErrorCallback: () => void
  loadScript: (src: string, callback: Function, err: Function) => void
  initCaptcha: () => void
  oldPcCallNative?: (t: string, e?: any) => void
  mqq?: any
}
