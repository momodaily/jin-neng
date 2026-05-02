<template><view class='wrap'><view class='card' v-for='m in messageItems' :key='m.id'>{{m.title}} - {{m.time}}</view></view></template>
<script setup>import { messageItems } from '@/api/mock/data'</script><style scoped>.wrap{padding:24rpx}</style>
