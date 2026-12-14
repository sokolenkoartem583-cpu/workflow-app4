import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useRequestsStore = defineStore('requests', () => {
  const requests = ref<any[]>([])
  const isLoading = ref(false)
  const error = ref<string | null>(null)
  
  // Для фильтров
  const statusFilter = ref('all')
  const searchQuery = ref('')

  // История для Undo (храним id заявки, поле и старое значение)
  const lastAction = ref<{ id: number, field: string, oldValue: string } | null>(null)

  const filteredRequests = computed(() => {
    return requests.value.filter(r => {
      const matchStatus = statusFilter.value === 'all' || r.status === statusFilter.value
      const matchSearch = !searchQuery.value || r.title.toLowerCase().includes(searchQuery.value.toLowerCase())
      return matchStatus && matchSearch
    })
  })

  const fetchRequests = async () => {
    isLoading.value = true
    try {
      const saved = localStorage.getItem('workflow_requests')
      if (saved) {
        requests.value = JSON.parse(saved)
      } else {
        const data = await $fetch('/api/requests')
        requests.value = data as any[]
        localStorage.setItem('workflow_requests', JSON.stringify(requests.value))
      }
    } catch (e) {
      error.value = 'Ошибка при загрузке'
    } finally {
      isLoading.value = false
    }
  }

  const updateRequest = (id: number, newData: any) => {
    const index = requests.value.findIndex((r: any) => r.id === id)
    if (index !== -1) {
      requests.value[index] = { ...requests.value[index], ...newData }
      localStorage.setItem('workflow_requests', JSON.stringify(requests.value))
    }
  }

  // Сохраняем действие для Undo
  const saveAction = (id: number, field: string, oldValue: string) => {
    lastAction.value = { id, field, oldValue }
  }

  // Откат (Undo)
  const undoLastAction = () => {
    if (lastAction.value) {
      const { id, field, oldValue } = lastAction.value
      updateRequest(id, { [field]: oldValue })
      lastAction.value = null // Очищаем после отката
    }
  }

  const setFilters = (status: string, search: string) => {
    statusFilter.value = status
    searchQuery.value = search
  }

  return { 
    requests, isLoading, error, fetchRequests, updateRequest, 
    filteredRequests, setFilters, saveAction, undoLastAction, lastAction 
  }
})