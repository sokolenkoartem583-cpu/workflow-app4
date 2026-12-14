<template>
  <div>
    <div class="menu">
      <span class="logo">WorkFlow</span>
      <div class="nav">
        <NuxtLink to="/dashboard">Обзор</NuxtLink>
        <NuxtLink to="/requests">Заявки</NuxtLink>
        <NuxtLink to="/profile">Профиль</NuxtLink>
        <NuxtLink to="/login">Войти</NuxtLink>
      </div>
    </div>
    <div class="content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.menu { display: flex; justify-content: space-between; padding: 15px 30px; background: #111; border-bottom: 1px solid #333; }
.logo { color: white; font-weight: bold; }
.nav { display: flex; gap: 20px; }
.nav a { color: #aaa; text-decoration: none; }
.nav a:hover { color: white; }
.content { padding: 30px; }
</style>