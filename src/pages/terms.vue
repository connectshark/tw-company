<template>
  <article class="prose prose-headings:font-title mx-auto">
    <TermsContent />
  </article>
</template>

<script setup>
import { useSeoMeta } from '@unhead/vue'
import TermsContent from '@/content/terms.md'

useSeoMeta({
  title: '使用條款'
})
</script>
