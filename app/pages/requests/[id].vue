<script setup lang="ts">
import { useRequestsStore } from '~/store/requests'

const route = useRoute()
const store = useRequestsStore()
const requestId = Number(route.params.id)

const request = computed(() => store.requests.find(r => r.id === requestId))

onMounted(async () => {
  if (store.requests.length === 0) await store.fetchRequests()
})

// Смена поля (с сохранением для Undo)
const updateField = async (field: string, value: string) => {
  if (!request.value) return
  const oldValue = request.value[field]

  // 1. Оптимистично обновляем
  store.saveAction(requestId, field, oldValue)
  store.updateRequest(requestId, { [field]: value })

  try {
    // 2. Имитация запроса к серверу (для проверки ошибок)
    // Раскомментируй строку ниже, чтобы проверить откат (50% шанс ошибки)
    // if (Math.random() > 0.5) throw { statusCode: 500, message: 'Сервер перегружен' }

    console.log(`Успешно обновлено ${field} на ${value}`)
  } catch (error: any) {
    // 3. Откат и понятное сообщение
    store.updateRequest(requestId, { [field]: oldValue })
    
    if (error.statusCode === 409) {
      alert('Ошибка 409: Конфликт данных. Заявка уже была изменена другим пользователем.')
    } else if (error.statusCode === 500) {
      alert('Ошибка 500: Внутренняя ошибка сервера. Изменения отменены.')
    } else {
      alert('Произошла ошибка при обновлении. Изменения отменены.')
    }
  }
}

// Отправка комментария (имитация)
const newComment = ref('')
const sendComment = () => {
  if (!newComment.value.trim()) return
  alert('Комментарий добавлен! (В реальном проекте улетел бы на сервер)')
  newComment.value = ''
}
</script>

<template>
  <div v-if="request" class="details-page">
    <div class="header-actions">
      <NuxtLink to="/requests" class="back-link">← Назад к заявкам</NuxtLink>
      
      <!-- Кнопка Undo (Отмена) -->
      <button 
        v-if="store.lastAction && store.lastAction.id === requestId" 
        @click="store.undoLastAction()" 
        class="btn-undo"
      >
        Отменить последнее действие
      </button>
    </div>
    
    <div class="header-block">
      <h1>#{{ request.id }} - {{ request.title }}</h1>
      <span :class="['badge', request.status]">{{ request.status }}</span>
    </div>

    <!-- Блок с выпадающими списками -->
    <div class="controls-block">
      <div class="control-group">
        <label>Статус:</label>
        <select :value="request.status" @change="updateField('status', ($event.target as HTMLSelectElement).value)">
          <option value="open">Новая</option>
          <option value="in_progress">В работе</option>
          <option value="closed">Закрыта</option>
        </select>
      </div>

      <div class="control-group">
        <label>Приоритет:</label>
        <select :value="request.priority" @change="updateField('priority', ($event.target as HTMLSelectElement).value)">
          <option value="low">Низкий</option>
          <option value="medium">Обычный</option>
          <option value="high">Высокий</option>
        </select>
      </div>

      <div class="control-group">
        <label>Исполнитель:</label>
        <select :value="request.assignee || 'Не назначен'" @change="updateField('assignee', ($event.target as HTMLSelectElement).value)">
          <option value="Не назначен">Не назначен</option>
          <option value="Иван С.">Иван С.</option>
          <option value="Олег С.">Олег С.</option>
        </select>
      </div>
    </div>

    <div class="content-grid">
      <div class="timeline-block">
        <h2>История</h2>
        <ul class="timeline">
          <li><div class="time">2026-05-25 10:00</div><div class="text">Заявка создана</div></li>
        </ul>
      </div>
      
      <div class="comments-block">
        <h2>Комментарии</h2>
        <div class="comment">
          <div class="author">Иван С.</div>
          <div class="body">Проверяю доступ к почте.</div>
        </div>
        
        <textarea v-model="newComment" placeholder="Написать комментарий..."></textarea>
        <button class="btn-primary" @click="sendComment">Отправить</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.details-page { padding: 20px 0; }
.header-actions { display: flex; justify-content: space-between; margin-bottom: 20px; }
.back-link { color: #a855f7; text-decoration: none; }
.btn-undo { background: #333; color: #fff; border: 1px solid #555; padding: 5px 10px; border-radius: 5px; cursor: pointer; font-size: 12px; }
.btn-undo:hover { background: #444; }
.header-block { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
.header-block h1 { font-size: 24px; margin: 0; }
.controls-block { display: flex; gap: 20px; margin-bottom: 32px; background: #0f1423; padding: 20px; border-radius: 8px; flex-wrap: wrap; }
.control-group { display: flex; align-items: center; gap: 10px; }
select { padding: 8px; background: #0b0f19; border: 1px solid #333; color: white; border-radius: 5px; }
.content-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
.timeline { list-style: none; padding: 0; border-left: 2px solid #1e293b; margin-left: 8px; }
.timeline li { margin-bottom: 20px; padding-left: 20px; position: relative; }
.timeline li::before { content: ''; position: absolute; left: -6px; top: 4px; width: 10px; height: 10px; border-radius: 50%; background: #a855f7; }
.time { font-size: 12px; color: #64748b; margin-bottom: 4px; }
.comment { background: #0f1423; border: 1px solid #1e293b; padding: 16px; border-radius: 8px; margin-bottom: 16px; }
.author { font-weight: 600; font-size: 14px; margin-bottom: 8px; color: #a855f7; }
textarea { width: 100%; height: 80px; background: #0b0f19; border: 1px solid #1e293b; border-radius: 8px; padding: 12px; color: white; outline: none; margin-bottom: 12px; resize: vertical; }
.btn-primary { padding: 10px 20px; background: #4a4a8a; color: white; border: none; border-radius: 5px; cursor: pointer; }
.badge { padding: 4px 10px; border-radius: 12px; font-size: 12px; }
.badge.open { background: rgba(168, 85, 247, 0.1); color: #a855f7; }
.badge.in_progress { background: rgba(234, 179, 8, 0.1); color: #eab308; }
.badge.closed { background: rgba(34, 197, 94, 0.1); color: #22c55e; }
</style>