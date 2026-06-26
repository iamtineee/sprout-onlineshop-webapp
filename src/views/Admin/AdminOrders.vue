<script setup lang="ts">
import { ref, onMounted } from "vue";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { statusLabel } from "../../services/orderService";
import type { Order, OrderStatus } from "../../services/orderService";
import AdminLayout from "../../layouts/AdminLayout.vue";

/* ⭐ State */
const orders = ref<Order[]>([]);

/* ⭐ Fetch orders */
onMounted(async () => {
  const snap = await getDocs(collection(db, "orders"));

  orders.value = snap.docs.map(d => ({
    id: d.id,
    ...(d.data() as Omit<Order, "id">),
  }));
});

/* ⭐ Update order status */
const updateStatus = async (id: string, status: OrderStatus) => {
  await updateDoc(doc(db, "orders", id), { status });

  const o = orders.value.find(o => o.id === id);
  if (o) o.status = status;
};

/* ⭐ Mark payment as paid */
const markPaid = async (id: string) => {
  await updateDoc(doc(db, "orders", id), {
    paymentStatus: "paid",
    status: "confirmed",
  });

  const o = orders.value.find(o => o.id === id);
  if (o) {
    o.paymentStatus = "paid";
    o.status = "confirmed";
  }
};
</script>

<template>
  <AdminLayout>
    <div class="max-w-5xl mx-auto p-6">
      <h1 class="text-2xl font-bold mb-6 text-[#513a33]">
        Orders Dashboard 🌱
      </h1>

      <div v-for="o in orders" :key="o.id" class="bg-white p-4 mb-4 rounded-xl shadow-sm">
        <!-- ⭐ Order ID -->
        <p class="font-mono text-xs text-gray-400">{{ o.id }}</p>

        <!-- ⭐ Customer -->
        <p class="font-semibold">{{ o.customer.name }}</p>
        <p class="text-xs text-gray-400">{{ o.customer.phone }}</p>

        <!-- ⭐ Payment -->
        <p class="text-xs mt-2">
          Payment:
          <span class="font-semibold">{{ o.paymentMethod }}</span>
          •
          <span :class="o.paymentStatus === 'paid'
              ? 'text-green-600'
              : o.paymentStatus === 'cod'
                ? 'text-orange-500'
                : 'text-gray-500'
            ">
            {{ o.paymentStatus }}
          </span>
        </p>

        <!-- ⭐ Order Status -->
        <p class="text-sm text-gray-500 mt-1">
          {{ statusLabel[o.status] }}
        </p>

        <!-- ⭐ Payment Proof -->
        <a v-if="o.paymentProof" :href="o.paymentProof" target="_blank"
          class="text-xs text-blue-500 underline block mt-1">
          View Payment Proof
        </a>

        <!-- ⭐ Mark Paid button -->
        <button v-if="o.paymentMethod !== 'cod' && o.paymentStatus !== 'paid'" @click="markPaid(o.id!)"
          class="mr-2 mt-2 text-xs px-3 py-1 rounded-full bg-[#9fd54d]  text-white">
          Mark as Paid
        </button>

        <!-- ⭐ Status dropdown -->
        <select class="mt-2 border rounded p-1 text-sm" v-model="o.status" @change="updateStatus(o.id!, o.status)">
          <option value="placed">Placed</option>
          <option value="confirmed">Confirmed</option>
          <option value="packed">Packed</option>
          <option value="shipped">Shipped</option>
          <option value="out_for_delivery">Out for Delivery</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
          <option value="refunded">Refunded</option>
        </select>
      </div>
    </div>
  </AdminLayout>
</template>