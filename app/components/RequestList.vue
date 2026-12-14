<script setup lang="ts">
import type { Request } from '~/utils/mockData'
defineProps<{ requests: Request[] }>()
</script>

<template>
  <div class="table-container">
    <div class="table-header">
      <div>Номер</div>
      <div>Заявка</div>
      <div>Клиент</div>
      <div>Исполнитель</div>
      <div>Статус</div>
      <div>Приоритет</div>
    </div>
    <div>
      <RequestCard v-for="req in requests" :key="req.id" :request="req" />
    </div>
  </div>
</template>

<style scoped>
.table-container { border: 1px solid #1e293b; border-radius: 8px; overflow: hidden; }
.table-header { display: flex; padding: 10px 20px; background: #0f1423; border-bottom: 1px solid #333; font-weight: bold; color: #888; font-size: 12px; text-transform: uppercase; }
.table-header > div { flex: 1; }
</style>