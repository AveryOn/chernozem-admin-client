<script setup lang="ts">
import ToggleSwitch from 'primevue/toggleswitch'
import { ref } from 'vue'

function toggleDarkMode() {
  document.documentElement.classList.toggle('my-app-dark')
}

const checked = ref(false)
</script>

<template>
  <div class="h-max w-max">
    <h1 class="rounded-[4px] bg-[#2e2e2e] px-[6px] py-[2px] text-[#FFFF]">
      Chernozem.adm
    </h1>
  </div>
  <ToggleSwitch v-model="checked" class="ml-auto" @change="toggleDarkMode" />
</template>
