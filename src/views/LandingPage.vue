<template>
  <StickyNavbar />

  <div class="bg-white text-[#1F2933] overflow-x-hidden scroll-smooth antialiased">

    <!-- HERO -->
    <Hero />

    <!-- BELIEF -->
    <section v-reveal class="py-40 text-center bg-[#F9F7F4] px-6">
      <p class="text-sm uppercase tracking-widest text-[#784420]/60 mb-6">
        Our Belief
      </p>

      <h2 class="text-4xl md:text-5xl font-semibold text-[#513a33] max-w-3xl mx-auto leading-tight">
        What we wear can remind us who we're becoming.
      </h2>
    </section>

    <!-- PLANTABLE RITUAL -->
    <section v-reveal class="py-40 bg-white px-6">
      <div class="max-w-5xl mx-auto text-center">

        <img :src="PlantablePackaging" alt="Plantable packaging ritual" />

        <h2 class="text-3xl font-bold text-[#513a33] mb-6">
          Wear it. Plant it. Grow something.
        </h2>

        <p class="text-lg text-[#5B524D] leading-relaxed max-w-2xl mx-auto">
          Every SPROUT product arrives with plantable packaging. Instead of
          throwing it away, you plant it — turning a simple purchase into a
          reminder that growth takes time.
        </p>

      </div>
    </section>

    <!-- PRE-LAUNCH -->
    <section v-reveal class="py-40 text-center bg-[#F9F7F4] px-6">
      <div class="max-w-2xl mx-auto">

        <h2 class="text-3xl md:text-5xl font-bold text-[#513a33] mb-8 leading-tight">
          Something Meaningful is Growing 🌱
        </h2>

        <div class="space-y-5">
          <p class="text-[#784420]/80 text-lg leading-relaxed">
            SPROUT is preparing its first collection of wearable reminders
            about personal growth.
          </p>

          <p class="text-[#784420]/70 leading-relaxed">
            Each product is designed to be more than something you wear — it
            becomes part of a small ritual of growth through packaging that
            can be reused or planted.
          </p>

          <p class="text-[#784420]/70 leading-relaxed">
            We're carefully building the system behind the experience before
            launching the first pieces.
          </p>
        </div>

        <!-- CTA -->
        <div class="mt-12 flex flex-col sm:flex-row gap-5 justify-center">

          <button @click="showModal = true"
            class="group px-10 py-4 font-semibold text-white bg-[#9fd54d] rounded-full shadow-lg hover:scale-[1.03] transition">
            <span class="flex items-center justify-center gap-2">
              Join the Waitlist
              <span class="transition-transform group-hover:translate-x-1">→</span>
            </span>
          </button>

          <a href="https://www.instagram.com/grow.with.sprout" target="_blank" rel="noopener"
            class="px-10 py-4 font-semibold text-[#513a33] border-2 border-[#9fd54d] rounded-full hover:bg-[#9fd54d]/10 transition">
            Follow the Journey
          </a>

        </div>

        <p class="text-sm text-[#784420]/60 mt-8">
          Early supporters get first access when the collection launches.
        </p>

      </div>
    </section>

    <!-- PRODUCTS -->
    <Products />

    <!-- ABOUT -->
    <About />

    <!-- CTA -->
    <section v-reveal class="py-40 bg-white text-center px-6">
      <h2 class="text-4xl md:text-5xl font-semibold text-[#513a33] mb-8">
        Ready to wear your growth?
      </h2>

      <router-link to="/shop"
        class="inline-block px-8 py-4 rounded-full bg-[#9fd54d] text-white font-semibold hover:scale-105 transition">
        Explore the Collection
      </router-link>
    </section>
    <!-- FAQ -->
    <section v-reveal class="py-40 bg-[#F9F7F4] px-6">
      <div class="max-w-4xl mx-auto">

        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-semibold text-[#513a33] mb-4">
            Questions, Answered
          </h2>
          <p class="text-[#784420]/70">
            Everything you need to know before growing with SPROUT.
          </p>
        </div>

        <div class="space-y-6">

          <div v-for="(item, index) in faqs" :key="index" class="bg-white rounded-2xl p-6 shadow-sm">
            <button @click="toggleFAQ(index)" class="w-full flex justify-between items-center text-left">
              <span class="font-semibold text-[#513a33]">
                {{ item.question }}
              </span>
              <span class="text-[#9fd54d] text-xl transition-transform duration-300"
                :class="{ 'rotate-45': activeIndex === index }">
                +
              </span>
            </button>

            <transition enter-active-class="transition-all duration-300 ease-out"
              leave-active-class="transition-all duration-200 ease-in" enter-from-class="max-h-0 opacity-0"
              enter-to-class="max-h-40 opacity-100" leave-from-class="max-h-40 opacity-100"
              leave-to-class="max-h-0 opacity-0">
              <div v-if="activeIndex === index" class="mt-4 text-[#5B524D] leading-relaxed overflow-hidden">
                {{ item.answer }}
              </div>
            </transition>
          </div>

        </div>
      </div>
    </section>
    <!-- CONTACT -->
    <Contact />

    <!-- FOOTER -->
    <MyFooter />

  </div>

  <!-- WAITLIST MODAL -->
  <div v-if="showModal" class="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4">
    <div class="bg-white rounded-2xl p-8 max-w-md w-full relative shadow-xl">

      <button @click="closeModal" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
        ✕
      </button>

      <div v-if="!success">
        <h3 class="text-2xl font-bold text-[#513a33] mb-4 text-center">
          Join the Journey 🌱
        </h3>

        <input v-model="email" type="email" placeholder="Enter your email"
          class="w-full px-5 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-4 focus:ring-[#9fd54d]/30 mb-4" />

        <button @click="joinWaitlist" :disabled="loading"
          class="w-full px-6 py-3 bg-[#9fd54d] text-white rounded-full font-semibold hover:scale-[1.02] transition disabled:opacity-60">
          {{ loading ? "Joining..." : "Secure Early Access" }}
        </button>
      </div>

      <div v-else class="text-center">
        <h3 class="text-2xl font-bold text-[#513a33] mb-4">
          You're In 🌿
        </h3>

        <p class="text-[#784420]/80">
          We'll notify you before launch. Thank you for growing with us.
        </p>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import StickyNavbar from "../components/Navbar.vue"
import MyFooter from "../components/Footer.vue"
import Hero from "../components/Hero.vue"
import Products from "../components/Products.vue"
import About from "../components/About.vue"
import Contact from "../components/Contact.vue"
import { useHead } from "@vueuse/head"
import { ref } from "vue"
import { addToWaitlist } from "../services/waitlistService"
import PlantablePackaging from "../assets/plantable-packaging.png"

useHead({
  title: "SPROUT Apparel – Wear to Grow",
  link: [
    { rel: "canonical", href: "https://sproutwearph.web.app/" }
  ],
  meta: [
    {
      name: "description",
      content:
        "SPROUT creates wearable reminders of growth with plantable packaging that turns a simple purchase into a small ritual of growth."
    },
    {
      property: "og:title",
      content: "SPROUT Apparel – Wear to Grow"
    },
    {
      property: "og:description",
      content:
        "Clothing designed to remind you to grow. Every SPROUT product includes packaging that can be planted."
    },
    {
      property: "og:type",
      content: "website"
    },
    {
      property: "og:url",
      content: "https://sproutwearph.web.app/"
    },
    {
      property: "og:image",
      content: "https://sproutwearph.web.app/og-image.png"
    }
  ]
})

const showModal = ref(false)
const loading = ref(false)
const email = ref("")
const success = ref(false)

const activeIndex = ref<number | null>(null)

const toggleFAQ = (index: number) => {
  activeIndex.value = activeIndex.value === index ? null : index
}

const faqs = [
  {
    question: "What makes SPROUT different?",
    answer: "SPROUT isn't just clothing. Every piece is designed as a reminder of personal growth, paired with packaging you can reuse or plant as part of a simple growth ritual."
  },
  {
    question: "How does the plantable packaging work?",
    answer: "Your order arrives in packaging that can be reused or planted. Instead of throwing it away, you turn it into something that grows — a physical reminder that growth takes time."
  },
  {
    question: "What kind of products will you release?",
    answer: "We’re starting with wearable pieces that carry messages about growth — simple, meaningful designs you can return to every day."
  },
  {
    question: "When is the launch?",
    answer: "We’re currently preparing our first collection. Join the waitlist to get early access before we officially launch."
  },
  {
    question: "Why join the waitlist?",
    answer: "Early growers get early access + a small surprise in their first order."
  }
]

const closeModal = () => {
  showModal.value = false
  success.value = false
}

const joinWaitlist = async () => {
  if (!email.value) return alert("Please enter your email.")

  try {
    loading.value = true
    await addToWaitlist(email.value)
    success.value = true
    email.value = ""
  } catch {
    alert("Something went wrong.")
  } finally {
    loading.value = false
  }
}
</script>