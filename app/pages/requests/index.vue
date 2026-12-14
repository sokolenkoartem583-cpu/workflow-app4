<script setup lang="ts">
import { useRequestsStore } from '~/store/requests'

const store = useRequestsStore()
const route = useRoute()
const router = useRouter()

// При загрузке страницы получаем данные и применяем фильтры из URL
onMounted(() => {
  store.fetchRequests()
  store.setFilters(
    (route.query.status as string) || 'all',
    (route.query.search as string) || ''
  )
})

// Обновление URL и фильтров
const updateQuery = (key: string, value: string) => {
  router.push({ query: { ...route.query, [key]: value } })
  // Применяем фильтры в сторе
  store.setFilters(
    key === 'status' ? value : (route.query.status as string) || 'all',
    key === 'search' ? value : (route.query.search as string) || ''
  )
}

// Поиск с задержкой
const searchInput = ref(route.query.search as string || '')
let timeout: any
const onSearch = () => {
  clearTimeout(timeout)
  timeout = setTimeout(() => {
    updateQuery('search', searchInput.value)
  }, 500)
}
</script>

<template>
  <div>
    <h1>Заявки</h1>
    
    <div class="filters">
      <input 
        v-model="searchInput" 
        @input="onSearch" 
        placeholder="Поиск по названию..." 
        class="input-field"
      />
      <select 
        :value="route.query.status || 'all'" 
        @change="updateQuery('status', ($event.target as HTMLSelectElement).value)"
        class="input-field"
      >
        <option value="all">Все статусы</option>
        <option value="open">Новая</option>
        <option value="in_progress">В работе</option>
        <option value="closed">Закрыта</option>
      </select>
    </div>

    <div v-if="store.isLoading" class="skeleton-list">
      <div v-for="i in 5" :key="i" class="skeleton-row"></div>
    </div>

    <div v-else-if="store.error" class="error-state">
      <p>{{ store.error }}</p>
      <button @click="store.fetchRequests()">Повторить запрос</button>
    </div>

    <div v-else-if="store.filteredRequests.length === 0" class="empty-state">
      Ничего не найдено
    </div>

    <div v-else>
      <RequestList :requests="store.filteredRequests" />
    </div>
  </div>
</template>

<style scoped>
.filters { display: flex; gap: 10px; margin-bottom: 20px; }
.input-field { padding: 8px; border-radius: 5px; border: 1px solid #333; background: #111; color: white; }
.skeleton-row { height: 50px; background: #222; margin-bottom: 10px; border-radius: 5px; animation: pulse 1.5s infinite; }
@keyframes pulse { 0% { opacity: 0.5; } 50% { opacity: 1; } 100% { opacity: 0.5; } }
.error-state { color: red; padding: 20px; border: 1px solid red; border-radius: 5px; }
.empty-state { padding: 20px; color: #aaa; }
</style>