<script setup lang="ts">
import PageLayout from "../layouts/PageLayout.vue";
import StoryHero from "../components/StoryHero.vue";
import PlantablePackaging from "../assets/plantable-packaging.png";
import { useHead } from "@vueuse/head";

useHead({
    title: "Our Story | SPROUT Apparel – Wear to Grow",
    meta: [
        {
            name: "description",
            content:
                "Learn the story behind SPROUT — a brand built around wearable reminders of growth and a thoughtful post-purchase experience through plantable packaging."
        }
    ]
})
</script>

<template>
    <PageLayout>

        <StoryHero />

        <!-- BELIEF -->
        <section v-reveal class="py-40 bg-white text-center px-6">
            <div class="max-w-3xl mx-auto">

                <p class="text-sm uppercase tracking-widest text-[#784420]/60 mb-6">
                    Our Belief
                </p>

                <h2 class="text-4xl md:text-5xl font-semibold text-[#513a33] leading-tight">
                    What we wear can remind us who we're becoming.
                </h2>

            </div>
        </section>


        <!-- ORIGIN -->
        <section v-reveal class="bg-[#F9F7F4] px-6 md:px-20 py-40">
            <div class="max-w-3xl mx-auto flex flex-col gap-10">

                <h2 class="text-sm tracking-wide text-[#4B3B35] uppercase opacity-60">
                    Origin
                </h2>

                <p class="text-[#5B524D] leading-relaxed text-lg">
                    SPROUT began with a simple question — what if clothing could carry
                    meaning beyond appearance?
                </p>

                <p class="text-[#5B524D] leading-relaxed text-lg">
                    Instead of being just another product, we imagined pieces that could
                    quietly remind the wearer of growth, reflection, and becoming.
                </p>

            </div>
        </section>


        <section v-reveal class="py-40 bg-white px-6">

            <div class="max-w-3xl mx-auto text-center flex flex-col items-center gap-8">

                <img :src="PlantablePackaging" />

                <h2 class="text-3xl font-bold text-[#513a33]">
                    A purchase that keeps growing
                </h2>

                <p class="text-lg text-[#5B524D] leading-relaxed">
                    Every SPROUT piece arrives in plantable packaging.
                    Instead of throwing it away, you plant it.
                </p>

                <p class="text-lg text-[#5B524D] leading-relaxed">
                    What begins as a product becomes a small ritual —
                    a reminder that growth continues long after the
                    moment of purchase.
                </p>

            </div>

        </section>


        <!-- PHILOSOPHY -->
        <section v-reveal class="bg-[#F9F7F4] px-6 md:px-20 py-40">
            <div class="max-w-3xl mx-auto flex flex-col gap-10">

                <h2 class="text-sm tracking-wide text-[#4B3B35] uppercase opacity-60">
                    Philosophy
                </h2>

                <p class="text-[#5B524D] leading-relaxed text-lg">
                    SPROUT exists at the intersection of wearable design and reflection.
                    Each design carries a message meant not to shout, but to resonate
                    quietly with the person wearing it.
                </p>

                <p class="text-[#5B524D] leading-relaxed text-lg">
                    Growth isn’t linear. Neither is creativity.
                    This brand embraces imperfection, evolution,
                    and the courage to keep becoming.
                </p>

            </div>
        </section>


        <!-- QUOTE -->
        <section v-reveal class="py-40 bg-white text-center px-6">

            <blockquote class="max-w-3xl mx-auto text-3xl md:text-4xl font-light text-[#513a33] leading-relaxed">
                “Growth rarely happens overnight.
                But small reminders can make the journey visible.”
            </blockquote>

        </section>


        <!-- CLOSING -->
        <section v-reveal class="py-40 bg-[#F9F7F4] text-center px-6">

            <h2 class="text-4xl md:text-5xl font-semibold text-[#513a33] mb-8">
                This is only the beginning.
            </h2>

            <p class="text-lg text-[#5B524D] max-w-2xl mx-auto leading-relaxed">
                SPROUT is still growing.
                One piece, one plant, and one person at a time.
            </p>

        </section>


    </PageLayout>
</template>