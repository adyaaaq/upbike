<script setup>
import {Heart,ShoppingBag,ArrowUpRight} from 'lucide-vue-next'
import {session,toggleWish,tileStyle,money} from './store'
defineProps({product:{type:Object,required:true}})
defineEmits(['open','buy'])
</script>
<template>
<article class="product-card">
 <div class="product-media">
  <button class="product-photo product-image-button" :style="tileStyle(product)" @click="$emit('open',product.id)" :aria-label="product.name+' дэлгэрэнгүй'"></button>
  <span v-if="product.oldPrice>product.price" class="product-badge sale-badge">−{{Math.round((1-product.price/product.oldPrice)*100)}}%</span><span v-else-if="product.badge" class="product-badge">{{product.badge}}</span>
  <button class="wish icon-btn" :class="{liked:session.wishlist.includes(product.id)}" @click="toggleWish(product.id)" aria-label="Хадгалах"><Heart :size="19"/></button>
 </div>
 <div class="product-info">
  <div class="micro">{{product.category}} <span>· {{product.color}}</span></div>
  <button class="product-title" @click="$emit('open',product.id)">{{product.name}} <ArrowUpRight :size="16"/></button>
  <div class="product-stock" :class="{out:!product.stock}">{{product.stock?'●  Бэлэн байгаа':'Дууссан'}}</div>
  <div class="price-row"><div><strong>{{money(product.price)}}</strong><del v-if="product.oldPrice">{{money(product.oldPrice)}}</del></div><button class="quick-add" @click="$emit('buy',product)" :disabled="!product.stock" aria-label="Сагсанд нэмэх"><ShoppingBag :size="17"/></button></div>
 </div>
</article>
</template>
