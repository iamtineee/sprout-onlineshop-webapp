<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue"
//import { useRouter } from "vue-router"
import logo from "../assets/sprout-logo-2.png"
import { cartCount, toggleCart } from "../services/cartService"
import { observeAuthState } from "../services/authService.ts"
import type { User } from "firebase/auth"

//const router = useRouter()

const isOpen = ref(false)
const toggleMenu = () => (isOpen.value = !isOpen.value)
const closeMenu = () => (isOpen.value = false)

// 🔐 Auth state
const user = ref<User | null>(null)

let unsubscribe: (() => void) | null = null

onMounted(() => {
  unsubscribe = observeAuthState((firebaseUser) => {
    user.value = firebaseUser
  })
})

onUnmounted(() => {
  if (unsubscribe) unsubscribe()
})

//const handleLogout = async () => {
//  await logoutUser()
//  router.push("/")
//}
</script>

<template>
  <nav class="bg-white shadow-md sticky top-0 z-50 border-b border-[#513a33]/20">
    <div class="max-w-7xl mx-auto px-6 flex justify-between items-center h-20">

      <!-- Logo -->
      <router-link to="/" class="flex items-center space-x-3 hover:opacity-90 transition">
        <img :src="logo" class="h-12 w-auto object-contain" alt="SPROUT Apparel logo" />
      </router-link>

      <!-- Desktop Menu -->
      <ul class="hidden md:flex items-center space-x-10 font-medium text-[#513a33]">
        <li><router-link to="/">Home</router-link></li>
        <li><router-link to="/ourstory">Story</router-link></li>
        <li><router-link to="/#contact">Contact</router-link></li>
        <!--<li><router-link to="/shop" v-if="false">Shop</router-link></li>
        <li><router-link to="/track" v-if="false">Track Order</router-link></li>-->

      </ul>

      <!-- Desktop Right -->
      <div class="hidden md:flex items-center space-x-6">
        <button @click="toggleCart" class="relative text-2xl" v-if="false">
          🛒
          <span v-if="cartCount > 0"
            class="absolute -top-2 -right-3 bg-[#9fd54d] text-[#513a33] text-xs font-bold rounded-full px-2 py-0.5">
            {{ cartCount }}
          </span>
        </button>
        <router-link to="/#shop"
          class="bg-[#9fd54d] text-white px-5 py-2 rounded-full font-medium hover:bg-[#84c032] transition shadow-md">
          Join Waitlist
        </router-link>
        <!-- Not Logged In 
        <router-link v-if="!user" to="/auth"
          class="border border-[#9fd54d] text-[#513a33] px-4 py-1.5 rounded-full hover:bg-[#9fd54d] hover:text-white transition">
          Login
        </router-link>


        Logged In
        <div v-else class="flex items-center gap-4">

          <span class="text-sm text-[#784420] hidden lg:inline">
            Hi, {{ user.displayName || user.email }}
          </span>

          <button @click="handleLogout"
            class="border border-[#9fd54d] text-[#513a33] px-4 py-1.5 rounded-full hover:bg-[#9fd54d]/20 transition">
            Logout
          </button>

        </div>-->
      </div>

      <!-- ⭐ Mobile Button -->
      <button @click="toggleMenu" class="md:hidden text-2xl text-[#513a33]">
        ☰
      </button>
    </div>

    <!-- ⭐ Mobile Dropdown -->
    <div v-if="isOpen" class="md:hidden bg-white border-t border-[#513a33]/10 shadow-lg">
      <div class="flex flex-col px-6 py-4 space-y-4 text-[#513a33] font-medium">

        <router-link @click="closeMenu" to="/">Home</router-link>
        <!--<router-link @click="closeMenu" to="/shop" v-if="false">Shop</router-link>
        <router-link to="/track" v-if="false">Track Order</router-link>-->
        <router-link @click="closeMenu" to="/ourstory">Story</router-link>
        <router-link @click="closeMenu" to="/#contact">Contact</router-link>

        <!-- Divider -->
        <div class="border-t pt-4 flex justify-between items-center">
          <!--<button @click="toggleCart" class="relative text-2xl" v-if="false">
            🛒
            <span v-if="cartCount > 0"
              class="absolute -top-2 -right-3 bg-[#9fd54d] text-[#513a33] text-xs font-bold rounded-full px-2 py-0.5">
              {{ cartCount }}
            </span>
          </button>


          <router-link v-if="!user" @click="closeMenu" to="/auth"
            class="block border border-[#9fd54d] text-[#513a33] px-4 py-2 rounded-full text-center">
            Login
          </router-link>


          <div v-else class="space-y-3">

            <div class="text-sm text-[#784420]">
              Hi, {{ user.displayName || user.email }}
            </div>

            <button @click="handleLogout" class="w-full border border-[#9fd54d] text-[#513a33] px-4 py-2 rounded-full">
              Logout
            </button>
          </div>-->
          <router-link to="/#shop"
            class="bg-[#9fd54d] text-white px-5 py-2 rounded-full font-medium hover:bg-[#84c032] transition shadow-md">
            Join Waitlist
          </router-link>
        </div>
      </div>
    </div>

  </nav>
</template>