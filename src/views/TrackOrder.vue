<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { useRoute } from "vue-router";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { statusLabel } from "../services/orderService";
import type { Order, OrderStatus } from "../services/orderService";
import PageLayout from "../layouts/PageLayout.vue";

const route = useRoute();
const order = ref<Order | null>(null);

/* 🌱 Status flow (seed → tree) */
const flow: OrderStatus[] = [
  "placed",
  "confirmed",
  "packed",
  "shipped",
  "out_for_delivery",
  "delivered",
];

/* ⭐ Reverse for bottom-up growth */
const reversedFlow = [...flow].reverse();

/* ⭐ Current step index (based on reversed flow) */
const currentIndex = computed(() =>
  order.value ? reversedFlow.indexOf(order.value.status) : -1
);

onMounted(async () => {
  const snap = await getDoc(doc(db, "orders", route.params.id as string));

  if (snap.exists()) {
    order.value = { id: snap.id, ...(snap.data() as Omit<Order, "id">) };
  }
});
</script>
<template>
  <PageLayout>
    <div class="max-w-xl mx-auto p-6">
      <h1 class="text-2xl font-bold mb-6 text-[#513a33]">Track Order 🌱</h1>

      <div v-if="!order" class="text-gray-500">Loading...</div>

      <div v-else class="bg-white rounded-2xl p-4">

        <!-- ⭐ Order ID -->
        <p class="text-xs text-gray-400 mb-4 font-mono">
          Order ID: {{ order.id }}
        </p>

        <!-- ⭐ Growth Timeline -->
        <div class="relative">
          <!-- ⭐ Center line -->
          <div class="absolute left-1/2 top-0 bottom-0 w-[2px] bg-gray-200 -translate-x-1/2"></div>

          <div
            v-for="(step, i) in reversedFlow"
            :key="step"
            class="relative mb-8 flex items-center"
            :class="i % 2 === 0 ? 'justify-start' : 'justify-end'"
          >
            <!-- ⭐ Card -->
            <div
              class="w-[45%] bg-white border rounded-xl p-3 shadow-sm"
              :class="i >= currentIndex ? 'border-[#9fd54d]' : 'border-gray-200'"
            >
              <p
                class="font-medium"
                :class="i <= currentIndex ? 'text-[#513a33]' : 'text-gray-400'"
              >
                {{ statusLabel[step] }}
              </p>

              <p v-if="i === currentIndex" class="text-xs text-[#9fd54d] font-semibold">
                Currently Growing 🌱
              </p>
            </div>

            <!-- ⭐ Dot -->
            <div
              class="absolute left-1/2 w-4 h-4 rounded-full -translate-x-1/2"
              :class="i >= currentIndex ? 'bg-[#9fd54d]' : 'bg-gray-300'"
            ></div>
          </div>
        </div>

        <!-- ⭐ Cancelled / Refunded special state -->
        <div
          v-if="order.status === 'cancelled' || order.status === 'refunded'"
          class="mt-4 text-sm text-red-500 font-semibold"
        >
          {{ statusLabel[order.status] }}
        </div>
      </div>
    </div>
  </PageLayout>
</template>