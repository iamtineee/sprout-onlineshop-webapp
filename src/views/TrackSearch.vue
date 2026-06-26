<script setup lang="ts">
import PageLayout from "../layouts/PageLayout.vue";
import { ref } from "vue";
import { useRouter } from "vue-router";

const orderId = ref("");
const router = useRouter();

const search = () => {
    if (!orderId.value.trim()) return alert("Enter Order ID 🌱");

    router.push(`/track/${orderId.value}`);
};
</script>

<template>
    <PageLayout>
        <div class="max-w-xl mx-auto p-6">
            <h1 class="text-2xl font-bold mb-6 text-[#513a33]">
                Track Your Order 🌱
            </h1>

            <div class="bg-white rounded-2xl shadow-sm p-6 space-y-4">
                <p class="text-sm text-gray-500">
                    Enter your order ID to see your growth journey 🚚
                </p>

                <input v-model="orderId" placeholder="e.g. Y4YZvVTeLh1WIZKrmOeT" class="w-full border rounded-lg p-3" />

                <button @click="search" class="w-full rounded-full px-6 py-3 border-2 border-[#9fd54d]
        text-[#513a33] hover:bg-[#9fd54d] hover:text-white transition">
                    Track Order 🌿
                </button>
            </div>
        </div>
    </PageLayout>
</template>