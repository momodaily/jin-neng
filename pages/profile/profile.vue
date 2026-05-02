<template><view class="wrap"><view class="card">
  <input v-model="form.idCard" placeholder="身份证号" />
  <input v-model="form.realName" placeholder="姓名" />
  <picker :range="genderOptions" @change="onGender"><view>{{ form.gender || '选择性别' }}</view></picker>
  <button @click="submit">提交审核</button>
</view></view></template>
<script setup>
import { appState } from '@/store/app'
const form = appState.profile
const genderOptions = ['男','女']
const onGender = (e) => form.gender = genderOptions[e.detail.value]
const submit = () => {
  if (!/^\d{17}[\dXx]$/.test(form.idCard)) return uni.showToast({ title:'身份证格式错误', icon:'none' })
  if (!form.realName || !form.gender) return uni.showToast({ title:'请完善信息', icon:'none' })
  if (!appState.pendingAccounts.includes(appState.account)) appState.pendingAccounts.push(appState.account)
  uni.redirectTo({ url:'/pages/pending/pending' })
}
</script>
<style scoped>.wrap{padding:24rpx} input{border:1px solid #ddd; margin:12rpx 0; padding:16rpx;}</style>
