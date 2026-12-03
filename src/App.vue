<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useHead, useSeoMeta } from '@unhead/vue'
import SearchBar from '@/components/SearchBar.vue'

const route = useRoute()
const siteName = import.meta.env.VITE_SITE_NAME
const isHome = computed(() => route.path === '/')

const canonical = computed(() => import.meta.env.VITE_SITE_URL + route.path)

useHead({
  titleTemplate: (title) => (title ? `${title}｜${siteName}` : siteName),
  link: () => [{ rel: 'canonical', href: canonical.value }]
})
useSeoMeta({
  description: import.meta.env.VITE_SITE_DESCRIPTION,
  ogSiteName: siteName,
  ogType: 'website',
  ogTitle: siteName,
  ogDescription: import.meta.env.VITE_SITE_DESCRIPTION,
  ogLocale: 'zh_TW',
  ogUrl: canonical,
  twitterCard: 'summary'
})

const FOOTER_PAGES = [
  { title: '使用條款', link: '/terms' },
  { title: '聯絡我們', link: '/contact' },
  { title: '隱私權條款', link: '/privacy-policy' },
]

const brands = ref([])
// 只接受 https 連結，避免試算表內容被改成 javascript: 等網址
const isSafeUrl = (url) => {
  try {
    return new URL(url).protocol === 'https:'
  } catch {
    return false
  }
}

const getBrands = async () => {
  try {
    const response = await fetch('https://opensheet.elk.sh/1ugNqY_23nVDGBme01MQvLCAEJ26pgB0-55XGDu4crA4/brands')
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const data = await response.json()
    brands.value = Array.isArray(data) ? data.filter((brand) => brand?.name && isSafeUrl(brand.url)) : []
  } catch (e) {
    // 頁尾連結非必要內容，讀取失敗就不顯示
    console.warn('品牌清單讀取失敗', e)
  }
}
getBrands()
</script>

<template>
  <header class="sticky top-0 border-b border-primary/20 z-10 backdrop-blur-md">
    <div class="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3">
      <router-link to="/" class="flex shrink-0 items-center gap-2 font-bold">
        <i aria-hidden="true" class="bx bx-buildings text-2xl text-primary"></i>
        <span class="sr-only sm:not-sr-only font-title">{{ siteName }}</span>
      </router-link>
      <SearchBar v-if="!isHome" compact />
    </div>
  </header>
  <main id="main" tabindex="-1" class="mx-auto max-w-4xl px-4 py-8 outline-none">
    <router-view />
  </main>
  <footer class="py-10 text-sm text-primary/80 border-t border-primary/20">
    <div class="flex md:justify-center mb-10 w-5/6 mx-auto">
      <router-link to="/" class="flex shrink-0 items-center gap-2 font-bold">
        <i aria-hidden="true" class="bx bx-buildings text-2xl text-primary"></i>
        <span class="font-title">{{ siteName }}</span>
      </router-link>
    </div>
    <div class="w-5/6 mx-auto grid md:grid-cols-2 gap-8 mb-10 max-w-4xl">
      <ul>
        <li class="not-last:mb-4" v-for="page in FOOTER_PAGES" :key="page.link">
          <router-link :to="page.link" class="hover:underline">
            {{ page.title }}
          </router-link>
        </li>
      </ul>
      <ul>
        <li class="not-last:mb-4" v-for="brand in brands" :key="brand.id">
          <a class="hover:underline" :href="brand.url" target="_blank" rel="noopener noreferrer">{{ brand.name }}<i aria-hidden="true" class="bx bx-arrow-up-right" /></a>
        </li>
      </ul>
    </div>
    <div class="text-center text-primary/80 border-t border-primary/20 pt-10">
      <p class="mb-4">Copyright <i aria-hidden="true" class="bx bx-copyright" /> <router-link class="underline" to="/">{{ siteName }}</router-link> 2026版權所有</p>
      <p>資料來源：<a class="underline" href="https://company.g0v.ronny.tw" target="_blank" rel="noopener">g0v 台灣公司資料<i aria-hidden="true" class="bx bx-arrow-up-right" /></a>
      </p>
    </div>
    
  </footer>
</template>
