<script setup lang="ts">
defineProps<{ isOpen: boolean }>()
const emit = defineEmits(['close'])
</script>

<template>
  <div v-if="isOpen" class="modal-overlay" @click.self="emit('close')">
    <div class="modal-content">
      <div class="modal-header">
        <h2>Создать заявку</h2>
        <button class="close-btn" @click="emit('close')">✕</button>
      </div>
      
      <form class="modal-form">
        <div class="input-group">
          <label>Название заявки</label>
          <input type="text" placeholder="Например: Не работает VPN" />
        </div>
        <div class="input-group">
          <label>Описание</label>
          <textarea placeholder="Опишите проблему..."></textarea>
        </div>
        <button type="button" class="btn-primary">Отправить</button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.btn-primary:hover { opacity: 0.9; }
.btn-primary:focus { outline: 2px solid white; outline-offset: 2px; }
.close-btn:focus { outline: 2px solid #a855f7; border-radius: 4px; }
.modal-overlay {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0, 0, 0, 0.7); display: flex; justify-content: center; align-items: center;
  z-index: 1000;
}
.modal-content {
  background: #0f1423; border: 1px solid #1e293b; border-radius: 12px;
  width: 100%; max-width: 500px; padding: 24px;
}
.modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.modal-header h2 { margin: 0; font-size: 20px; }
.close-btn { background: none; border: none; color: #94a3b8; font-size: 20px; cursor: pointer; }
.close-btn:hover { color: white; }
.input-group { margin-bottom: 16px; display: flex; flex-direction: column; gap: 8px; }
label { font-size: 14px; color: #94a3b8; }
input, textarea { padding: 10px 14px; border-radius: 8px; border: 1px solid #1e293b; background: #0b0f19; color: white; outline: none; font-family: inherit; }
input:focus, textarea:focus { border-color: #a855f7; }
textarea { min-height: 100px; resize: vertical; }
.btn-primary { padding: 12px; background: linear-gradient(90deg, #6366f1, #a855f7); color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; width: 100%; }
</style>