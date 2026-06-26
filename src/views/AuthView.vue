<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#f6f3ed] to-white px-6 py-16">
    <div class="w-full max-w-md bg-white rounded-3xl shadow-xl p-10">

      <!-- Header -->
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-[#513a33]">
          {{ isLogin ? "Welcome Back 🌿" : "Grow With Us 🌱" }}
        </h1>
        <p class="text-[#784420]/70 mt-3 text-sm">
          {{ isLogin 
            ? "Log in to continue your journey." 
            : "Create your SPROUT account and be part of something intentional." 
          }}
        </p>
      </div>

      <!-- Error -->
      <div v-if="error" class="mb-4 text-sm text-red-500 text-center">
        {{ error }}
      </div>

      <!-- Google Button -->
      <button
        @click="handleGoogle"
        :disabled="loading"
        class="w-full border border-gray-300 rounded-full py-3 font-medium hover:bg-gray-50 transition mb-6 disabled:opacity-50"
      >
        Continue with Google
      </button>

      <!-- Divider -->
      <div class="flex items-center my-6">
        <div class="flex-1 h-px bg-gray-200"></div>
        <span class="px-4 text-xs text-gray-400">or</span>
        <div class="flex-1 h-px bg-gray-200"></div>
      </div>

      <!-- Email Form -->
      <form @submit.prevent="handleEmailAuth" class="space-y-5">

        <input
          v-model="email"
          type="email"
          placeholder="Email address"
          required
          class="w-full border border-gray-200 rounded-full px-5 py-3 focus:outline-none focus:ring-2 focus:ring-[#9fd54d]/40"
        />

        <input
          v-model="password"
          type="password"
          placeholder="Password"
          required
          minlength="6"
          class="w-full border border-gray-200 rounded-full px-5 py-3 focus:outline-none focus:ring-2 focus:ring-[#9fd54d]/40"
        />

        <button
          type="submit"
          :disabled="loading"
          class="w-full bg-[#9fd54d] text-white font-semibold py-3 rounded-full shadow-md hover:shadow-lg transition-all disabled:opacity-50"
        >
          {{ loading ? "Growing..." : isLogin ? "Log In" : "Create Account" }}
        </button>

      </form>

      <!-- Toggle -->
      <div class="text-center mt-6 text-sm text-[#784420]/70">
        <span>
          {{ isLogin ? "New to SPROUT?" : "Already growing with us?" }}
        </span>
        <button
          @click="toggleMode"
          class="ml-2 text-[#9fd54d] font-semibold hover:underline"
        >
          {{ isLogin ? "Create Account" : "Log In" }}
        </button>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { useRouter } from "vue-router"
import {
  loginWithEmail,
  registerWithEmail,
  loginWithGoogle
} from "../services/authService"
import { FirebaseError } from "firebase/app"

const router = useRouter()

const email = ref<string>("")
const password = ref<string>("")
const isLogin = ref<boolean>(true)
const error = ref<string>("")
const loading = ref<boolean>(false)

const toggleMode = (): void => {
  error.value = ""
  isLogin.value = !isLogin.value
}

const handleEmailAuth = async (): Promise<void> => {
  try {
    loading.value = true
    error.value = ""

    if (isLogin.value) {
      await loginWithEmail(email.value, password.value)
    } else {
      await registerWithEmail(email.value, password.value)
    }

    router.push("/")
  } catch (err) {
    const firebaseError = err as FirebaseError
    error.value = firebaseError.message
  } finally {
    loading.value = false
  }
}

const handleGoogle = async (): Promise<void> => {
  try {
    loading.value = true
    error.value = ""
    await loginWithGoogle()
    router.push("/")
  } catch (err) {
    const firebaseError = err as FirebaseError
    error.value = firebaseError.message
  } finally {
    loading.value = false
  }
}
</script>