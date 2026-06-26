<script setup lang="ts">
import MyNavbar from "../components/Navbar.vue";
import MyFooter from "../components/Footer.vue";
</script>

<template>
    <MyNavbar />

    <!-- ⭐ Page content -->
    <main class="flex-1">
      <section>
        <slot />
      </section>
    </main>

    <MyFooter />
</template>
<style scoped>
.scroll-animate {
  opacity: 0;
  will-change: opacity, transform;
}
</style>