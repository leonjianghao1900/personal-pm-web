<template>
  <img
    :src="APP_LOGO_SRC"
    :alt="alt"
    :class="imgClass"
    width="512"
    height="512"
    decoding="async"
  />
</template>

<script setup lang="ts">
import { APP_LOGO_SRC } from '@/brand'

withDefaults(defineProps<{
  alt?: string
  imgClass?: string
}>(), {
  alt: '应龙·云',
  imgClass: 'h-8 w-8 rounded-[10px]'
})
</script>
