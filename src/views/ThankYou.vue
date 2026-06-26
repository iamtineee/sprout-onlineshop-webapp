<script setup lang="ts">
import { useRoute, useRouter } from "vue-router";
import { ref, onMounted } from "vue";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import PageLayout from "../layouts/PageLayout.vue";

const route = useRoute();
const router = useRouter();
const order = ref<any>(null);

onMounted(async () => {
  const snap = await getDoc(doc(db, "orders", route.params.id as string));
  if (snap.exists()) order.value = { id: snap.id, ...snap.data() };
});

/* ⭐ Proof upload (simple URL for now) */
const proofUrl = ref("");
const loading = ref(false);

const submitProof = async () => {
  if (!proofUrl.value || !order.value) return;

  try {
    loading.value = true;

    await updateDoc(doc(db, "orders", order.value.id!), {
      paymentProof: proofUrl.value,
      paymentStatus: "pending",
    });

    alert("Payment proof submitted 🌱");

    router.push(`/track/${order.value.id}`);
  } catch (err) {
    console.error(err);
    alert("Failed to submit proof 🌱");
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <PageLayout>
    <div class="max-w-xl mx-auto p-6">
      <h1 class="text-2xl font-bold mb-4 text-[#513a33]">Thank You for Growing with SPROUT 🌱</h1>

      <div v-if="order" class="bg-white rounded-xl p-4 shadow-sm">
        <p class="text-xs font-mono mb-2">Order ID: {{ order.id }}</p>

        <div v-if="order.paymentMethod !== 'cod'">
          <p class="mb-2 font-semibold">Send Payment</p>

          <p class="text-sm">GCash: 09XX XXX XXXX</p>
          <p class="text-sm">Maya: 09XX XXX XXXX</p>

          <input v-model="proofUrl" placeholder="Paste proof image link" class="border rounded p-2 mt-3 w-full" />

          <button @click="submitProof" :disabled="loading" class="mt-4 w-full rounded-full px-6 py-3 border-2 border-[#9fd54d]
  text-[#513a33] hover:bg-[#9fd54d] hover:text-white transition
  disabled:opacity-50">
            <span v-if="loading">Submitting...</span>
            <span v-else>Submit Payment Proof 🌿</span>
          </button>
        </div>

        <div v-else class="text-sm text-gray-600">
          COD selected. We’ll verify your order before shipping 🌱
        </div>
      </div>
    </div>
  </PageLayout>
</template>