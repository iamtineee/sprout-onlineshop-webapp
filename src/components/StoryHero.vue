<script setup>
import bg from "../assets/StoryHero.mp4";
</script>

<template>
  <section class="hero">

    <!-- Background Video -->
    <video
      autoplay
      muted
      loop
      playsinline
      preload="auto"
      class="hero-bg"
      aria-label="Sprouting plant symbolizing personal growth"
    >
      <source :src="bg" type="video/mp4" />
    </video>

    <!-- Overlay -->
    <div class="hero-overlay"></div>

    <!-- Content -->
    <div class="hero-content">
      <span class="label text-[#9fd54d]">Our Story</span>

      <h1>
        From a quiet idea
        to something meant to grow.
      </h1>

      <div class="divider"></div>

      <p>
        <b>SPROUT</b> began with a simple belief — that what we wear can become
        a quiet reminder of growth. Through thoughtful design and plantable
        packaging, each piece is meant to extend beyond the moment of purchase.
      </p>

      <span class="tagline">
        Wear to Grow.
      </span>
    </div>

  </section>
</template>

<style scoped>
.hero {
  position: relative;
  height: 95vh;
  display: flex;
  align-items: center;
  overflow: hidden;
}

/* Background video */
.hero-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Overlay */
.hero-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
}

/* Content */
.hero-content {
  position: relative;
  max-width: 720px;
  margin-left: 18%;
  display: flex;
  flex-direction: column;
  gap: 20px;
  color: white;
}

/* Label */
.label {
  text-transform: uppercase;
  letter-spacing: 1px;
  font-size: 12px;
}

/* Headline */
h1 {
  font-size: clamp(36px, 5vw, 64px);
  line-height: 1.2;
  font-weight: 600;
}

/* Divider */
.divider {
  width: 60px;
  height: 4px;
  background: #9fd54d;
}

/* Paragraph */
p {
  font-size: 18px;
  line-height: 1.7;
  max-width: 560px;
  opacity: 0.9;
}

/* Tagline */
.tagline {
  font-size: 14px;
  opacity: 0.8;
  letter-spacing: 1px;
}
</style>