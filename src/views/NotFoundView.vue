<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<template>
  <section class="block notfound" aria-labelledby="nf-h">
    <div class="wrap">
      <div class="sec-head">
        <div class="rail" aria-hidden="true"></div>
        <div>
          <h1 id="nf-h" class="page-h">Wrong venue</h1>
          <p class="intro">This page doesn't exist, or it moved. The show is this way.</p>
          <div class="btns">
            <RouterLink class="btn solid" to="/">Back to the home page</RouterLink>
            <RouterLink class="btn" to="/services">See services</RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
