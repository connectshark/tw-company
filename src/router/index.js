import { nextTick } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { routes, handleHotUpdate } from 'vue-router/auto-routes'

export const router = createRouter({
  history: createWebHistory(),
  routes,
  // 上一頁／下一頁還原原本的捲動位置，其餘導覽回到頂部
  scrollBehavior (to, from, savedPosition) {
    return savedPosition ?? { top: 0 }
  }
})

// 換頁轉場：用 View Transitions API 在換頁前拍下舊畫面，等新頁面渲染完再交給瀏覽器做轉場。
// 不支援的瀏覽器直接換頁；動畫長度與 reduced motion 設定在 index.css。
let finishUpdate = null

router.beforeResolve((to, from) => {
  finishUpdate?.()
  finishUpdate = null
  // 首次載入、只換 query（分頁）時不做轉場
  if (!from.matched.length || to.path === from.path || !document.startViewTransition) return

  return new Promise((resolve) => {
    const transition = document.startViewTransition(() => new Promise((done) => {
      finishUpdate = done
      resolve()
    }))
    // 轉場被略過（例如連續快速換頁）時 ready 會 reject，不需要處理
    transition.ready.catch(() => {})
  })
})

router.afterEach(async (to, from, failure) => {
  await nextTick()
  finishUpdate?.()
  finishUpdate = null
  // 換頁後把焦點移到主要內容，讓鍵盤與螢幕閱讀器使用者從新頁面開頭繼續
  if (!failure && from.matched.length) {
    document.getElementById('main')?.focus({ preventScroll: true })
  }
})

export default router

if (import.meta.hot) {
  handleHotUpdate(router)
}
