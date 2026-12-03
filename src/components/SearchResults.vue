<template>
  <section class="space-y-4">
    <h1 class="text-xl">
      <span class="mr-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-sm font-bold text-primary">{{ config.label }}</span>
      「<span class="font-bold">{{ keyword }}</span>」的搜尋結果
      <span v-if="found" class="text-sm text-gray-500">
        共 {{ found }} 筆<template v-if="totalPages > 1">，第 {{ page }} / {{ totalPages }} 頁</template>
      </span>
    </h1>

    <div v-if="loading" role="status" class="grid gap-4">
      <span class="sr-only">讀取中…</span>
      <div
        v-for="n in 3"
        :key="n"
        aria-hidden="true"
        class="rounded-2xl border border-white/60 bg-white/70 p-5 shadow-sm motion-safe:animate-pulse"
      >
        <div class="h-6 w-1/2 rounded-full bg-gray-200"></div>
        <div class="mt-2 h-4 w-32 rounded-full bg-gray-200"></div>
        <div class="mt-4 grid gap-2 sm:grid-cols-2">
          <div class="h-4 w-3/4 rounded-full bg-gray-200"></div>
          <div class="h-4 w-2/3 rounded-full bg-gray-200"></div>
          <div class="h-4 w-full rounded-full bg-gray-200 sm:col-span-2"></div>
        </div>
      </div>
    </div>

    <p v-else-if="error" class="py-20 text-center text-red-500">讀取失敗：{{ error.message }}</p>

    <p v-else-if="!list.length" class="py-20 text-center text-gray-500">查無符合的公司或行號</p>

    <template v-else>
      <div class="grid gap-4">
        <CompanyCard
          v-for="(company, i) in list"
          :key="company['統一編號']"
          :company="company"
          class="motion-safe:animate-enter"
          :style="{ '--enter-delay': `${i * 40}ms` }"
        />
      </div>
      <Pagination :page="page" :total="totalPages" />
    </template>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useSeoMeta } from '@unhead/vue'
import useFetch from '@/composables/useFetch'
import CompanyCard from '@/components/CompanyCard.vue'
import Pagination from '@/components/Pagination.vue'
import { SEARCH_TYPES } from '@/utils/company'

const props = defineProps({
  type: { type: String, required: true },
  keyword: { type: String, required: true }
})

// API 每頁固定回 10 筆
const PAGE_SIZE = 10

const route = useRoute()
const config = computed(() => SEARCH_TYPES[props.type])
const page = computed(() => Math.max(1, parseInt(route.query.page) || 1))

const {
  loading,
  result,
  error
} = useFetch(() => `${config.value.api}?q=${encodeURIComponent(props.keyword)}&page=${page.value}`)

const list = computed(() => result.value?.data ?? [])

// 換頁時 result 會先被清空，總筆數另外記住，避免標題閃爍
const found = ref(0)
watch(result, (r) => {
  if (r) found.value = r.found ?? r.data?.length ?? 0
})
watch(() => props.keyword, () => { found.value = 0 })

const totalPages = computed(() => Math.ceil(found.value / PAGE_SIZE))

// 搜尋結果頁不收錄，但讓爬蟲順著連結爬到公司詳細頁
useSeoMeta({
  title: () => `${config.value.label}「${props.keyword}」搜尋結果${page.value > 1 ? `（第 ${page.value} 頁）` : ''}`,
  robots: 'noindex, follow'
})
</script>
