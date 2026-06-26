<template>
  <section v-reveal id="contact" class="py-28 bg-white px-6 md:px-20">
    <div class="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">

      <!-- LEFT COLUMN -->
      <div class="max-w-lg">

        <p class="text-xs uppercase tracking-widest text-gray-400 mb-4">
          Contact
        </p>

        <h2 class="text-4xl md:text-5xl font-bold text-[#4B3B35] tracking-tight leading-tight">
          Let’s Grow Something Together
        </h2>

        <p class="mt-6 text-gray-500 text-lg leading-relaxed">
          Have questions, ideas, or collaboration proposals?
          We'd love to hear from you. SPROUT is built around meaningful growth, and every conversation helps the journey
          continue.
        </p>

        <!-- Direct Email -->
        <a href="mailto:sprout.weartogrow@gmail.com"
          class="inline-flex items-center gap-3 mt-8 px-6 py-3 border border-[#9FD54D] text-[#4B3B35] rounded-full hover:bg-[#9FD54D] hover:text-white transition duration-300 font-medium">
          <font-awesome-icon icon="fa-solid fa-envelope" class="text-sm" />
          sprout.weartogrow@gmail.com
        </a>

        <div class="flex items-center gap-5 mt-8">

          <a href="https://www.instagram.com/grow.with.sprout" target="_blank" rel="noopener"
            class="flex items-center gap-2 text-gray-500 hover:text-[#9FD54D] transition">
            <font-awesome-icon icon="fa-brands fa-instagram" />
            <span class="text-sm">@grow.with.sprout</span>
          </a>

          <a href="https://www.facebook.com/grow.with.sprout" target="_blank" rel="noopener"
            class="flex items-center gap-2 text-gray-500 hover:text-[#9FD54D] transition">
            <font-awesome-icon icon="fa-brands fa-facebook" />
            <span class="text-sm">grow.with.sprout</span>
          </a>

        </div>

        <p class="mt-4 text-sm text-gray-400">
          We usually respond within 24–48 hours.
        </p>

      </div>

      <!-- RIGHT COLUMN (FORM CARD) -->
      <form @submit.prevent="handleSubmit"
        class="w-full bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-6">
        <div class="flex flex-col gap-2">
          <label class="text-sm text-gray-600 font-medium">
            Your Name
          </label>
          <input type="text" v-model="name" placeholder="Enter your name"
            class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#9FD54D] transition text-[#4B3B35]" />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm text-gray-600 font-medium">
            Your Email
          </label>
          <input type="email" v-model="email" placeholder="Enter your email"
            class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#9FD54D] transition text-[#4B3B35]" />
        </div>

        <div class="flex flex-col gap-2">
          <label class="text-sm text-gray-600 font-medium">
            Your Message
          </label>
          <textarea rows="5" v-model="message" placeholder="Write your message..."
            class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#9FD54D] transition resize-none text-[#4B3B35]"></textarea>
        </div>

        <button type="submit" :disabled="loading"
          class="mt-4 px-6 py-3 bg-[#9FD54D] text-white rounded-full hover:bg-[#84c032] transition font-medium shadow-md disabled:opacity-60">
          {{ loading ? "Sending..." : "Send Message" }}
        </button>
        <p v-if="success" class="text-green-600 text-sm mt-2">
          🌱 Message sent successfully!
        </p>

        <p v-if="error" class="text-red-500 text-sm mt-2">
          {{ error }}
        </p>
      </form>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { sendContactMessage } from "../services/contactService"

const name = ref("")
const email = ref("")
const message = ref("")
const loading = ref(false)
const success = ref(false)
const error = ref("")

const handleSubmit = async () => {
  try {
    loading.value = true
    error.value = ""
    success.value = false

    if (!name.value || !email.value || !message.value) {
      throw new Error("Please complete all fields.")
    }

    await sendContactMessage(
      name.value,
      email.value,
      message.value
    )

    success.value = true
    name.value = ""
    email.value = ""
    message.value = ""
  } catch (err: any) {
    error.value = err.message || "Something went wrong."
  } finally {
    loading.value = false
  }
}
</script>