<template><view class="wrap"><view class="card"><text>资料审核中，请等待管理员审核。</text><button @click="back">返回登录</button></view></view></template>
<script setup>const back=()=>uni.redirectTo({url:'/pages/login/login'})</script>
<style scoped>.wrap{padding:24rpx}</style>
