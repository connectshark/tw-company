<template>
  <article class="prose prose-headings:font-title mx-auto">
    <LicenseContent />
  </article>
</template>

<script setup>
import { useSeoMeta } from '@unhead/vue'
import LicenseContent from '@/content/privacy-policy.md'

useSeoMeta({
  title: '隱私權保護政策'
})
</script>
