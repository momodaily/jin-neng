<template><view class="wrap">
  <view class="card" v-for="item in articles" :key="item.id" @click="open(item.id)">
    <view>{{ item.title }}</view>
    <text>{{ item.category }} · {{ item.date }} · {{ item.views }}浏览</text>
  </view>
  <button @click="go('/pages/learning/learning')">学习平台</button>
  <button @click="go('/pages/personal-center/index')">个人中心</button>
  <button @click="go('/pages/message-center/index')">消息中心</button>
  <button @click="go('/pages/points-center/index')">积分中心</button>
</view></template>
<script setup>
import { articles } from '@/api/mock/data'
const open=(id)=>uni.navigateTo({url:`/pages/detail/article?id=${id}`})
const go=(url)=>uni.navigateTo({url})
</script>
<style scoped>.wrap{padding:24rpx}</style>
