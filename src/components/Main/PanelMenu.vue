<script setup lang="ts">
import PanelMenu from 'primevue/panelmenu'

import usePanelMenu from './PanelMenu'

const { expandedPanelItems, items } = usePanelMenu()
</script>

<template>
  <div class="card flex justify-center">
    <PanelMenu :model="items" class="w-[260px]" :expanded-keys="expandedPanelItems">
      <template #item="{ item }">
        <a class="flex cursor-pointer items-center rounded-[4px] px-4 py-[6px] hover:bg-[--hover-panel-menu]"
          :href="item.url" @click="item.callback">
          <span :class="item.icon" />
          <span class="ml-[8px] text-[14px]">{{ item.label }}</span>
          <span v-if="item.items" class="pi pi-angle-down text-primary ml-auto" />
        </a>
      </template>
    </PanelMenu>
  </div>
</template>
