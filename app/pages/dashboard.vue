<template>
  <div>
    <h1 style="font-size: 32px; font-weight: 700; margin-bottom: 8px;">Рабочий день под контролем</h1>
    <p style="color: #94a3b8; margin-bottom: 32px;">Заявки, которые требуют вашего внимания</p>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">Новые заявки</div>
        <div class="stat-number">6</div>
        <div class="stat-desc">Ожидают назначения</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">В работе</div>
        <div class="stat-number">4</div>
        <div class="stat-desc">Назначены исполнителям</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Ожидают ответа</div>
        <div class="stat-number">4</div>
        <div class="stat-desc">Нужна информация</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Решены</div>
        <div class="stat-number">2</div>
        <div class="stat-desc">За эту неделю</div>
      </div>
    </div>

    <h2 style="margin: 40px 0 20px; font-size: 20px;">Последние заявки</h2>
    <NuxtLink to="/requests" class="btn-all">Все заявки</NuxtLink>
  </div>
</template>

<style scoped>
.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
.stat-card { background-color: #0f1423; border: 1px solid #1e293b; border-radius: 12px; padding: 24px; }
.stat-label { font-size: 14px; color: #94a3b8; margin-bottom: 12px; }
.stat-number { font-size: 36px; font-weight: 700; color: white; margin-bottom: 8px; }
.stat-desc { font-size: 12px; color: #64748b; }
.btn-all { display: inline-block; padding: 10px 20px; background: linear-gradient(90deg, #6366f1, #a855f7); color: white; text-decoration: none; border-radius: 8px; font-size: 14px; font-weight: 500; }
</style>