<template>
  <div>
    <h1 style="font-size: 28px; font-weight: 700; margin-bottom: 24px;">Профиль</h1>
    <div class="profile-card">
      <div class="avatar">АК</div>
      <div class="info">
        <h2>Админ Компании</h2>
        <p>admin@workflow.ru</p>
        <span class="role">Администратор</span>
      </div>
    </div>
    <div class="settings-block">
      <h3>Настройки</h3>
      <p>Уведомления: <strong>Включены</strong></p>
      <p>Язык интерфейса: <strong>Русский</strong></p>
    </div>
  </div>
</template>

<style scoped>
.profile-card { background-color: #0f1423; border: 1px solid #1e293b; border-radius: 12px; padding: 24px; display: flex; align-items: center; gap: 24px; margin-bottom: 24px; }
.avatar { width: 80px; height: 80px; background: linear-gradient(135deg, #6366f1, #a855f7); border-radius: 50%; display: flex; justify-content: center; align-items: center; font-size: 24px; font-weight: 700; color: white; }
.info h2 { margin: 0 0 8px 0; font-size: 20px; color: white; }
.info p { margin: 0 0 8px 0; color: #94a3b8; font-size: 14px; }
.role { display: inline-block; background: rgba(168, 85, 247, 0.1); color: #a855f7; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 500; }
.settings-block { background-color: #0f1423; border: 1px solid #1e293b; border-radius: 12px; padding: 24px; }
.settings-block h3 { margin: 0 0 16px 0; font-size: 18px; color: white; }
.settings-block p { margin: 0 0 8px 0; color: #94a3b8; font-size: 14px; }
</style>