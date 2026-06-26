<script setup lang="ts">
import { RouterLink } from "vue-router";

const links = [
  { name: "Dashboard", path: "/admin" },
  { name: "Waitlist", path: "/admin/waitlist" },
  { name: "Products", path: "/admin/products" },
  { name: "Orders", path: "/admin/orders" },
  { name: "Messages", path: "/admin/contacts" },
  { name: "Creators", path: "/admin/creators" },
  { name: "Settings", path: "/admin/settings" },
];
</script>

<template>
  <aside class="w-64 bg-white border-r h-screen p-6">
    <h2 class="font-bold text-xl mb-6">SPROUT</h2>

    <nav class="flex flex-col gap-2">
      <RouterLink v-for="link in links" :key="link.path" :to="link.path"
        class="px-4 py-2 rounded-lg hover:bg-gray-100 text-sm" active-class="bg-gray-900 text-white">
        {{ link.name }}
      </RouterLink>
    </nav>
  </aside>
</template>