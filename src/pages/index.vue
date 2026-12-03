<script setup>
import SearchBar from '@/components/SearchBar.vue'

const siteName = import.meta.env.VITE_SITE_NAME
</script>

<template>
<section class="flex flex-col items-center gap-6 pt-16 text-center sm:pt-24 mb-30">
  <i aria-hidden="true" class="bx bx-buildings text-6xl text-primary motion-safe:animate-enter"></i>
  <h1 class="text-3xl/loose font-bold font-title motion-safe:animate-enter stagger-1">{{ siteName }}</h1>
  <p class="text-gray-500 motion-safe:animate-enter stagger-2">輸入 8 碼統一編號，負責人名稱或公司、行號名稱關鍵字</p>
  <!-- 搜尋框不做進場動畫：它是主要操作，要立即可用，且換頁時會與頂部搜尋框做轉場 -->
  <SearchBar />
</section>
</template>
