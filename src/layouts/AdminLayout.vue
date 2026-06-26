<script setup lang="ts">
import AdminNavbar from "../components/admin/AdminNavbar.vue";
import AdminSidebar from "../components/admin/AdminSidebar.vue";
</script>

<template>
  <div class="flex h-screen bg-gray-50">
    <AdminSidebar />

    <div class="flex-1 flex flex-col">
      <AdminNavbar />

      <main class="flex-1 overflow-y-auto p-6">
        <slot />
      </main>
    </div>
  </div>
</template>