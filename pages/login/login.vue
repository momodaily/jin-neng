<template>
  <view class="wrap">
    <view class="card">
      <input v-model="account" placeholder="账号" />
      <input v-if="mode==='password'" v-model="password" password placeholder="密码" />
      <input v-else v-model="code" placeholder="验证码(123456)" />
      <button @click="mode = mode==='password' ? 'code' : 'password'">切换{{ mode==='password' ? '验证码' : '密码' }}登录</button>
      <button @click="login">登录</button>
      <text v-if="error" style="color:red">{{ error }}</text>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { users } from '@/api/mock/data'
import { appState } from '@/store/app'

const mode = ref('password')
const account = ref('')
const password = ref('')
const code = ref('')
const error = ref('')

const login = () => {
  const key = account.value.trim().toLowerCase()
  const user = users[key]
  if (!user) return error.value = '账号不存在'
  if (mode.value === 'password' && password.value !== user.password) return error.value = '账号或密码错误'
  if (mode.value === 'code' && code.value !== '123456') return error.value = '验证码错误'

  appState.account = key
  error.value = ''
  const pending = appState.pendingAccounts.includes(key)
  if (pending) return uni.redirectTo({ url: '/pages/pending/pending' })
  if (user.status === 'firstLogin') return uni.redirectTo({ url: '/pages/profile/profile' })
  uni.switchTab ? uni.switchTab({ url: '/pages/home/home' }) : uni.redirectTo({ url: '/pages/home/home' })
}
</script>

<style scoped>
.wrap { padding: 24rpx; }
input { border:1px solid #ddd; border-radius: 8rpx; padding:16rpx; margin-bottom: 12rpx; }
</style>
