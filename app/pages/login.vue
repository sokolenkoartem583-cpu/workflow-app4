<script setup lang="ts">
import { useRouter } from 'vue-router'
definePageMeta({ layout: 'public' })
const router = useRouter()
const handleLogin = () => { router.push('/dashboard') }
</script>

<template>
  <div class="login-box">
    <h2>Вход в систему</h2>
    <div class="form-group">
      <label>Email</label>
      <input type="email" placeholder="admin@workflow.ru" />
    </div>
    <div class="form-group">
      <label>Пароль</label>
      <input type="password" placeholder="Введите пароль" />
    </div>
    <button class="btn" @click="handleLogin">Войти</button>
  </div>
</template>

<style scoped>
.login-box {
  width: 300px;
  margin: 100px auto;
  background: #1a1a2e;
  padding: 20px;
  border-radius: 10px;
}
h2 { text-align: center; color: white; }
.form-group { margin-bottom: 15px; }
label { display: block; color: #aaa; margin-bottom: 5px; font-size: 14px; }
input { width: 100%; padding: 8px; background: #0f0f1a; border: 1px solid #333; color: white; border-radius: 5px; }
.btn { width: 100%; padding: 10px; background: #4a4a8a; color: white; border: none; border-radius: 5px; cursor: pointer; }
.btn:hover { background: #5a5a9a; }
</style>