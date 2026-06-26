<script setup lang="ts">
import { computed } from "vue";
import { cart, updateQty, removeFromCart } from "../services/cartService";

const total = computed(() =>
  cart.value.reduce((acc, item) => acc + item.price * item.qty, 0)
);
</script>

<template>
  <div class="p-4 sm:p-6 max-w-4xl mx-auto">
    <h1 class="text-2xl sm:text-3xl font-bold mb-6 text-[#513a33]">
      Your Cart 🌱
    </h1>

    <!-- ⭐ Empty -->
    <div v-if="!cart.length" class="text-gray-500 text-center py-10">
      🌱 Your growth journey starts here
    </div>

    <!-- ⭐ Items -->
    <div v-else class="space-y-4">
      <div v-for="item in cart" :key="item.id"
        class="flex flex-col sm:flex-row sm:items-center gap-4 bg-white rounded-2xl shadow-sm p-4">
        <!-- Image -->
        <img :src="item.image" :alt="item.name" class="w-full sm:w-20 h-40 sm:h-20 object-cover rounded-xl" />

        <!-- Info -->
        <div class="flex-1">
          <h2 class="font-semibold text-[#513a33]">{{ item.name }}</h2>
          <p class="text-sm text-gray-500">₱{{ item.price }}</p>
          <p v-if="item.size" class="inline-block text-xs px-2 py-0.5 bg-[#9fd54d]/20 rounded-full">
            Size: {{ item.size }}
          </p>
        </div>

        <!-- ⭐ Controls Row -->
        <div class="flex items-center justify-between sm:justify-end gap-4">

          <!-- Qty -->
          <div class="flex items-center gap-2">
            <button @click="updateQty(item.id, 'dec')"
              class="border rounded-full w-8 h-8 flex items-center justify-center">
              -
            </button>

            <span class="w-6 text-center">{{ item.qty }}</span>

            <button @click="updateQty(item.id, 'inc')"
              class="border rounded-full w-8 h-8 flex items-center justify-center">
              +
            </button>
          </div>

          <!-- Subtotal -->
          <div class="font-semibold text-right min-w-[70px]">
            ₱{{ item.price * item.qty }}
          </div>

          <!-- Remove -->
          <button @click="removeFromCart(item.id)" class="text-red-500 hover:text-red-700 text-sm">
            ✕
          </button>
        </div>
      </div>
    </div>

    <!-- ⭐ Total -->
    <div v-if="cart.length" class="mt-8 flex flex-col sm:flex-row gap-4 sm:justify-between sm:items-center">
      <h2 class="text-lg sm:text-xl font-semibold text-[#513a33]">
        Total: ₱{{ total }}
      </h2>
      <router-link to="/checkout">
        <button
          class="w-full sm:w-auto rounded-full px-6 py-3 border-2 border-[#9fd54d] text-[#513a33] hover:bg-[#9fd54d] hover:text-white transition">
          Checkout 🌿
        </button>
      </router-link>
    </div>
  </div>
</template>