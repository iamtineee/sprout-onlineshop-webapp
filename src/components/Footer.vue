<template>
  <footer class="bg-white py-16 w-full border-t border-gray-200">
    <div class="max-w-7xl mx-auto px-6 flex flex-col gap-12">

      <!-- Top Row -->
      <div class="grid md:grid-cols-7 gap-8 items-start">
        <!-- Branding -->
        <div class="md:col-span-2">
          <h3 class="font-bold text-lg text-[#4B3B35]">
            SPROUT
          </h3>

          <p class="text-sm text-gray-500 mt-1 leading-relaxed">
            Apparel designed to carry reminders of personal growth.
            Each product includes packaging that can be reused or planted —
            turning a simple purchase into a small ritual of growth.
            <br />Wear → Plant → Grow 🌱
          </p>

          <div class="flex gap-4 mt-4">
            <a href="https://www.instagram.com/grow.with.sprout" target="_blank" rel="noopener"
              class="text-gray-400 hover:text-[#9FD54D] transition duration-300 transform hover:scale-110">
              <font-awesome-icon icon="fa-brands fa-instagram" size="lg" />
            </a>

            <a href="https://www.facebook.com/grow.with.sprout" target="_blank" rel="noopener"
              class="text-gray-400 hover:text-[#9FD54D] transition duration-300 transform hover:scale-110">
              <font-awesome-icon icon="fa-brands fa-facebook" size="lg" />
            </a>
          </div>
        </div>
        <div class="md:col-span-2">
          <h4 class="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
            The SPROUT System
          </h4>

          <ul class="flex flex-col gap-3 text-sm text-gray-700">

            <li class="flex items-center gap-3">
              <font-awesome-icon icon="fa-solid fa-shirt" class="text-[#9FD54D] text-sm" />
              <span>Wearable Growth Messages</span>
            </li>

            <li class="flex items-center gap-3">
              <font-awesome-icon icon="fa-solid fa-seedling" class="text-[#9FD54D] text-sm" />
              <span>Plantable Packaging</span>
            </li>

            <li class="flex items-center gap-3">
              <font-awesome-icon icon="fa-solid fa-recycle" class="text-[#9FD54D] text-sm" />
              <span>Reusable Can Packaging</span>
            </li>

            <li class="flex items-center gap-3">
              <font-awesome-icon icon="fa-solid fa-heart" class="text-[#9FD54D] text-sm" />
              <span>Meaningful Merchandise</span>
            </li>

          </ul>
        </div>
        <!-- Links -->
        <div>
          <h4 class="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
            Explore
          </h4>
          <ul class="flex flex-col gap-2 text-sm text-gray-700">
            <li><a href="#home" class="hover:text-[#9FD54D] transition">Home</a></li>
            <li><a href="#about" class="hover:text-[#9FD54D] transition">Our Story</a></li>
            <!--<li><a href="#shop" class="hover:text-[#9FD54D] transition">Shop</a></li>-->
            <li><a href="#contact" class="hover:text-[#9FD54D] transition">Contact</a></li>
          </ul>
        </div>



        <!-- 🌱 Waitlist Email Form -->
        <div class="md:col-span-2">
          <h4 class="text-xs font-semibold uppercase text-gray-400 mb-2">
            Stay Connected
          </h4>

          <p class="text-sm text-gray-500 mb-4">
            Join our waitlist for early access and mindful updates.
          </p>

          <form @submit.prevent="handleSubmit" class="grid grid-cols-1 sm:grid-cols-3 gap-3">

            <!-- Email Input (takes 2/3 width) -->
            <input v-model="email" type="email" placeholder="Enter your email" required
              class="sm:col-span-2 px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9FD54D]" />

            <!-- Button (1/3 width) -->
            <button type="submit" :disabled="loading"
              class="px-6 py-3 bg-[#9FD54D] text-white rounded-xl hover:bg-[#84c032] transition font-medium shadow-md disabled:opacity-60">
              {{ loading ? "Joining..." : "Join" }}
            </button>

            <!-- Success -->
            <p v-if="success" class="sm:col-span-3 text-sm text-green-600">
              🌱 You're on the list!
            </p>

            <!-- Error -->
            <p v-if="error" class="sm:col-span-3 text-sm text-red-500">
              {{ error }}
            </p>

          </form>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div
        class="pt-8 border-t border-gray-200 text-xs text-gray-400 flex flex-col sm:flex-row justify-between items-center gap-2">
        <p>© {{ new Date().getFullYear() }} SPROUT</p>
        <p>Growing with intention 🌱</p>
      </div>

    </div>
  </footer>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { addToWaitlist } from "../services/waitlistService"

const email = ref("")
const loading = ref(false)
const success = ref(false)
const error = ref("")

const handleSubmit = async () => {
  try {
    loading.value = true
    error.value = ""
    success.value = false

    if (!email.value.includes("@")) {
      throw new Error("Please enter a valid email.")
    }

    await addToWaitlist(email.value, "footer")

    success.value = true
    email.value = ""
  } catch (err: any) {
    error.value = err.message || "Something went wrong."
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
a {
  transition: color 0.3s, background-color 0.3s;
}
</style>