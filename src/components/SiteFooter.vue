<script setup lang="ts">
const year = new Date().getFullYear();

const socials = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/amaliacicala/',
    icon: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor"/>'
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/amaliacicala/',
    icon: '<path fill="currentColor" d="M13.4 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.7v3h2.6V21h3.1z"/>'
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/amaliacicala/',
    icon: '<rect x="3" y="3" width="18" height="18" rx="3" fill="currentColor"/><path fill="var(--paper)" d="M7 10h2.3v7H7zM8.15 6.6a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6zM10.8 10h2.2v1c.3-.6 1.1-1.2 2.3-1.2 2.4 0 2.8 1.5 2.8 3.5V17h-2.3v-3.3c0-.8 0-1.8-1.1-1.8s-1.3.9-1.3 1.8V17h-2.3z"/>'
  }
];
</script>

<template>
  <footer>
    <div class="wrap">
      <span class="legal">Amalia Cicala © {{ year }}<span class="star" aria-hidden="true">✹</span>Milan, Italy<span class="nowrap"><span class="star" aria-hidden="true">✹</span>P.IVA 13915370962</span></span>
      <ul class="socials" aria-label="Social profiles">
        <li v-for="s in socials" :key="s.label">
          <a :href="s.href" target="_blank" rel="noopener me"><svg viewBox="0 0 24 24" aria-hidden="true" v-html="s.icon"></svg><span>{{ s.label }}</span></a>
        </li>
      </ul>
    </div>
  </footer>
</template>
