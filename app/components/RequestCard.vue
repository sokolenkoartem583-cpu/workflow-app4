<script setup lang="ts">
import type { Request } from '~/utils/mockData'
defineProps<{ request: Request }>()
</script>

<template>
  <NuxtLink :to="'/requests/' + request.id" class="row-link">
    <div class="row">
      <div class="cell">#{{ request.id }}</div>
      <div class="cell">{{ request.title }}</div>
      <div class="cell">ООО «Сфера»</div>
      <div class="cell">{{ request.assignee || 'Не назначен' }}</div>
      <div class="cell">{{ request.status }}</div>
      <div class="cell">{{ request.priority }}</div>
    </div>
  </NuxtLink>
</template>

<style scoped>
.row-link { text-decoration: none; color: white; }
.row { display: flex; padding: 10px; border-bottom: 1px solid #333; font-size: 14px; }
.row:hover { background: #222; }
.cell { flex: 1; }
</style>