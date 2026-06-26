<script setup lang="ts">
import { ref } from "vue";
import { loginAdmin } from "../../services/authService.ts";
import { useRouter } from "vue-router";

const email = ref("");
const password = ref("");
const router = useRouter();
const error = ref("");

const submit = async () => {
  error.value = "";

  try {
    await loginAdmin(email.value, password.value);
    router.push("/admin");
  } catch (err: any) {
    console.error(err);

    if (err.code === "auth/user-not-found") error.value = "User not found";
    else if (err.code === "auth/wrong-password") error.value = "Wrong password";
    else if (err.code === "auth/invalid-email") error.value = "Invalid email";
    else error.value = err.message;
  }
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center">
    <div class="bg-white shadow rounded-2xl p-8 w-80">
      <h1 class="text-xl font-bold mb-4 text-center">Admin Login 🌱</h1>

      <input v-model="email" placeholder="Email" class="input" />
      <input v-model="password" type="password" placeholder="Password" class="input" />

      <p v-if="error" class="text-red-500 text-sm">{{ error }}</p>

      <button @click="submit" class="btn w-full mt-3">Login</button>
    </div>
  </div>
</template>