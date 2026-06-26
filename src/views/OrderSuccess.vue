<script setup lang="ts">
import { useRoute } from "vue-router";
import PageLayout from "../layouts/PageLayout.vue";

const route = useRoute();
</script>

<template>
  <PageLayout>
    <div class="text-center py-24">
      <h1 class="text-3xl font-bold mb-4">🌱 Order Placed!</h1>
      <p class="text-gray-500">Order ID: {{ route.params.id }}</p>
      <router-link to="/shop" class="text-[#9fd54d] mt-4 inline-block">
        Continue shopping
      </router-link>
    </div>
  </PageLayout>
</template>