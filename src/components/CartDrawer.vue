<script setup lang="ts">
import { isCartOpen, closeCart, cart, updateQty, removeFromCart, cartTotal } from "../services/cartService";
</script>

<template>
  <!-- Overlay -->
  <div v-if="isCartOpen" class="fixed inset-0 bg-black/40 z-50" @click="closeCart" />

  <!-- Drawer -->
  <aside :class="[
    'fixed top-0 right-0 h-full w-80 bg-white shadow-xl z-50 transform transition-transform duration-300 flex flex-col',
    isCartOpen ? 'translate-x-0' : 'translate-x-full'
  ]">
    <!-- Header -->
    <div class="flex justify-between items-center p-4 border-b">
      <h2 class="font-bold text-lg">Your Cart 🌱</h2>
      <button @click="closeCart">✕</button>
    </div>

    <!-- Items -->
    <div class="flex-1 overflow-y-auto p-4 space-y-4">
      <div v-if="!cart.length" class="text-sm text-gray-500">
        Your cart is empty
      </div>

      <div v-for="item in cart" :key="item.id" class="flex gap-3">
        <img :src="item.image" class="w-16 h-16 rounded-lg object-cover" />

        <div class="flex-1">
          <h3 class="text-sm font-semibold">{{ item.name }}</h3>
          <p class="text-xs text-gray-500">₱{{ item.price }}</p>
          <p v-if="item.size" class="text-xs text-gray-400">
            Size: {{ item.size }}
          </p>

          <!-- Qty -->
          <div class="flex items-center gap-2 mt-2">
            <button @click="updateQty(item.id, 'dec')" class="border px-2">-</button>
            <span>{{ item.qty }}</span>
            <button @click="updateQty(item.id, 'inc')" class="border px-2">+</button>
          </div>
        </div>

        <button @click="removeFromCart(item.id)" class="text-xs text-red-500">
          ✕
        </button>
      </div>
    </div>

    <!-- Footer -->
    <div class="p-4 border-t">
      <div class="flex justify-between font-semibold mb-3">
        <span>Total</span>
        <span>₱{{ cartTotal }}</span>
      </div>

      <router-link to="/cart"
        class="block text-center border border-[#9fd54d] py-2 rounded-full mb-2 hover:bg-[#9fd54d] hover:text-white"
        @click="closeCart">
        View Cart
      </router-link>

      <router-link to="/checkout" class="block text-center border border-[#9fd54d] py-2 rounded-full mb-2 hover:bg-[#9fd54d] hover:text-white">
        Checkout
      </router-link>
    </div>
  </aside>
</template>