<script setup>
import heroImage from '../assets/hero3.png';
</script>

<template>
  <section 
    class="relative w-full h-[700px] md:h-[800px] bg-cover bg-center flex items-center"
    :style="{ backgroundImage: `url(${heroImage})` }"
  >
    <!-- Dark Overlay -->
    <div class="absolute inset-0 bg-gradient-to-b from-[#513a33]/80 to-[#000]/70"></div>

    <!-- Hero Content Container -->
    <div class="relative z-10 flex flex-col justify-center h-full max-w-7xl mx-auto px-6">
      
      <div class="flex flex-col justify-center items-start md:w-1/2">

        <!-- Tagline -->
        <h2 class="text-lg md:text-xl text-[#9fd54d] font-semibold tracking-wide mb-2">
          Wear → Plant → Grow
        </h2>

        <!-- Main Headline -->
        <h1 class="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight drop-shadow-lg mb-4">
          Clothing That Reminds You to Grow
        </h1>

        <!-- Subtext -->
        <p class="text-base sm:text-lg md:text-2xl text-white drop-shadow-md mb-6">
          SPROUT creates wearable reminders of personal growth. Each product includes plantable packaging designed to turn a simple purchase into a small ritual of growth.
        </p>

        <!-- CTA -->
        <router-link
          to="/#shop"
          class="inline-block px-5 py-3 w-max border-2 border-[#9fd54d] text-[#9fd54d] font-semibold rounded-full 
                 hover:bg-[#9fd54d] hover:text-white hover:scale-105 transition-all duration-300"
        >
          Shop Now
        </router-link>

      </div>

    </div>
  </section>
</template>