<script setup lang="ts">
import { onMounted } from "vue";
import { loadCart } from "./services/cartService";
import CartDrawer from "./components/CartDrawer.vue";

onMounted(() => {
  loadCart();
});
</script>

<template>
  <!-- The router-view is where Vue Router will insert the active component (LogIn or Dashboard) -->
  <router-view />
  <CartDrawer />
</template>