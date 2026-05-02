<template><view class="wrap"><view v-if="article" class="card"><view>{{article.title}}</view><text>{{article.source}} {{article.date}}</text><view>{{article.content}}</view></view></view></template>
<script setup>
import { computed } from 'vue'
import { articles } from '@/api/mock/data'
const query = uni.getCurrentPages().slice(-1)[0]?.options || {}
const article = computed(()=>articles.find(i=>String(i.id)===String(query.id)))
</script><style scoped>.wrap{padding:24rpx}</style>
