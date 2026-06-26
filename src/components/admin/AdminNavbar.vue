<script setup lang="ts">
import { logoutAdmin } from "../../services/authService.ts";
import { useRouter } from "vue-router";

const router = useRouter();

const logout = async () => {
  await logoutAdmin();
  router.push("/admin-login");
};
</script>

<template>
  <header class="h-16 bg-white border-b flex items-center justify-between px-6">
    <h1 class="text-lg font-semibold tracking-wide">SPROUT Admin 🌱</h1>

    <div class="flex items-center gap-4">
      <span class="text-sm text-gray-500">Admin</span>

      <button
        @click="logout"
        class="px-4 py-2 text-sm rounded-lg bg-gray-900 text-white hover:bg-black transition"
      >
        Logout
      </button>
    </div>
  </header>
</template>