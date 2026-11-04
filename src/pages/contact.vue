<template>
  <article class="prose prose-headings:font-title mx-auto">
    <ContactContent />
  </article>
</template>

<script setup>
import { useSeoMeta } from '@unhead/vue'
import ContactContent from '@/content/contact.md'

useSeoMeta({
  title: '聯絡我們'
})
</script>
