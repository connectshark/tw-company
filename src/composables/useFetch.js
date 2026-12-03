import { onScopeDispose, ref, toValue, watch } from "vue"

/**
 * @param {string | (() => string) | import('vue').Ref<string>} path
 */
export default (path, { immediate = true } = {}) => {
  const loading = ref(false)
  const result = ref(null)
  const error = ref(null)
  const URI = import.meta.env.VITE_API_URI

  // 只保留最新一次請求：發新請求時取消上一個，避免較慢的舊回應蓋掉新結果
  let controller = null

  const doFetch = async () => {
    controller?.abort()
    const current = new AbortController()
    controller = current

    loading.value = true
    result.value = null
    error.value = null
    try {
      const response = await fetch(URI + toValue(path), { signal: current.signal })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const json = await response.json()
      if (current.signal.aborted) return
      result.value = json
    } catch (e) {
      if (current.signal.aborted) return
      error.value = e
    } finally {
      if (controller === current) loading.value = false
    }
  }

  watch(() => toValue(path), doFetch, { immediate })

  onScopeDispose(() => controller?.abort())

  return {
    doFetch,
    loading,
    result,
    error
  }
}
