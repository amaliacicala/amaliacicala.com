<script setup lang="ts">
// Email address with a Copy button, used in every contact section.
import { ref } from 'vue';

const props = defineProps<{ subject?: string }>();
const EMAIL = 'info@amaliacicala.com';
const href = props.subject ? `mailto:${EMAIL}?subject=${encodeURIComponent(props.subject)}` : `mailto:${EMAIL}`;
const addr = ref<HTMLAnchorElement | null>(null);
const label = ref('Copy');

function selectAddress() {
  if (!addr.value) return;
  const range = document.createRange();
  range.selectNodeContents(addr.value);
  const sel = window.getSelection();
  sel?.removeAllRanges();
  sel?.addRange(range);
  label.value = 'Selected';
}

async function copy() {
  try {
    await navigator.clipboard.writeText(EMAIL);
    label.value = 'Copied';
    setTimeout(() => (label.value = 'Copy'), 1600);
  } catch {
    selectAddress();
  }
}
</script>

<template>
  <div class="mail">
    <a ref="addr" class="addr" :href="href">{{ EMAIL }}</a>
    <button class="copy" type="button" @click="copy">{{ label }}</button>
  </div>
</template>
