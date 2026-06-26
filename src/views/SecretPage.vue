<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue"
import logo from "../assets/sprout-logo-2.png"
import { addToWaitlist } from "../services/waitlistService"
import { doc, onSnapshot } from "firebase/firestore"
import { db } from "../lib/firebase.ts"

const showClaim = ref(false)
const answer = ref("")
const solved = ref(false)
const feedback = ref("")
const step = ref(0)
const attempts = ref(0)

const email = ref("")
const rewardClaimed = ref(false)

const growersCount = ref(0)
const maxGrowers = 100

const progress = computed(() => {

  return Math.min(
    (growersCount.value / maxGrowers) * 100,
    100
  )

})

function followJourney() {
  window.open("https://instagram.com/grow.with.sprout", "_blank")
}

function copySecret() {

  const message =
    `I just discovered a secret brand called SPROUT 🌱

Solve the puzzle if you can:
https://sproutwearph.web.app/secret`

  navigator.clipboard.writeText(message)

  alert("Secret link copied.")
}

/* SELECT ANSWER */
function selectAnswer(choice) {
  answer.value = choice
  feedback.value = ""
}

/* CHECK ANSWER */
function secretReveal() {

  if (answer.value === "C") {
    solved.value = true
    step.value = 1
    return
  }

  attempts.value++

  if (attempts.value === 1) {
    feedback.value = "Hint: Think about what usually happens right after opening a package."
  }
  else if (attempts.value === 2) {
    feedback.value = "Hint: Most packaging isn’t kept or reused."
  }
  else {
    feedback.value = "Look closely. What happens to most packaging?"
  }

}

/* STORY NAVIGATION */
function nextStep() {
  if (step.value < 7) {
    step.value++
  }
}

function prevStep() {
  if (step.value > 1) {
    step.value--
  }
}

/* CLAIM REWARD */
const loading = ref(false)
const error = ref("")

const claimReward = async () => {

  if (!email.value) {
    error.value = "Please enter your email."
    return
  }

  try {

    loading.value = true
    error.value = ""

    await addToWaitlist(email.value, "secret_qr")

    rewardClaimed.value = true

  } catch (err) {

    console.error(err)
    error.value = "Something went wrong. Please try again."

  } finally {

    loading.value = false

  }

}

function enterGarden() {
  window.location.href = "/"
}

onMounted(() => {

  const refDoc = doc(db, "stats", "waitlist")

  onSnapshot(refDoc, (snapshot) => {

    if (snapshot.exists()) {
      growersCount.value = snapshot.data().count
    }

  })

})

</script>

<template>

  <section class="secret-container">

    <!-- PUZZLE -->
    <div v-if="!solved" class="box">

      <h1 class="headline">
        Let’s see if you deserve the secret.
      </h1>

      <p class="question">
        What happens to most clothing packaging after opening it?
      </p>

      <div class="options">

        <button class="option" :class="{ active: answer === 'A' }" @click="selectAnswer('A')">
          <i v-if="answer === 'A'" class="fa-solid fa-seedling icon"></i>
          A. Reused
        </button>

        <button class="option" :class="{ active: answer === 'B' }" @click="selectAnswer('B')">
          <i v-if="answer === 'B'" class="fa-solid fa-seedling icon"></i>
          B. Stored
        </button>

        <button class="option" :class="{ active: answer === 'C' }" @click="selectAnswer('C')">
          <i v-if="answer === 'C'" class="fa-solid fa-seedling icon"></i>
          C. Thrown away
        </button>

        <button class="option" :class="{ active: answer === 'D' }" @click="selectAnswer('D')">
          <i v-if="answer === 'D'" class="fa-solid fa-seedling icon"></i>
          D. Planted
        </button>

      </div>

      <button class="revealSecret" :disabled="!answer" @click="secretReveal">
        Unlock the secret
      </button>

      <p v-if="feedback" class="feedback">
        {{ feedback }}
      </p>

    </div>


    <!-- STORY REVEAL -->
    <div v-else class="box revealBox">

      <transition name="fade" mode="out-in">

        <h1 v-if="step === 1" key="1">
          You found the secret.
        </h1>

        <p v-else-if="step === 2" key="2">
          Most clothing packaging becomes trash the moment you open it.
        </p>

        <p v-else-if="step === 3" key="3">
          But what if you could plant it instead?
        </p>

        <h1 v-else-if="step === 4" key="4">
          <img :src="logo" alt="Sprout Logo">
        </h1>

        <p v-else-if="step === 5" key="5">
          An apparel brand designed to inspire personal growth, with eco-conscious, plantable packaging.

          Wear it, plant it, and grow something meaningful.
        </p>

        <div v-else-if="step === 6" key="6" class="philosophy">
          Wear → Plant → Grow
        </div>


        <!-- REWARD -->
        <div v-else-if="step === 7" key="7" class="final">

          <!-- DISCOVERY -->
          <div v-if="!showClaim && !rewardClaimed" class="discovery">

            <p class="secretText">
              You weren’t supposed to find this.
            </p>

            <p class="secretSub">
              But since you did… this is your moment.
            </p>

            <p class="secretSub subtle">
              A small group will get in early. Most won’t even know this exists.
            </p>

            <button class="enter" @click="showClaim = true">
              Become an Early Grower
            </button>

          </div>


          <!-- CLAIM WAITLIST -->
          <div v-else-if="showClaim && !rewardClaimed" class="waitlist">

            <!-- PROGRESS FIRST (creates tension immediately) -->
            <div class="progressBox">

              <p class="progressLabel">
                Early Growers
              </p>

              <div class="progressBar">
                <div class="progressFill" :style="{ width: progress + '%' }"></div>
              </div>

              <p class="progressCount">

                <span v-if="growersCount < 15">
                  Almost no one has found this yet.
                </span>

                <span v-else-if="growersCount < 50">
                  You're still early — but it's spreading.
                </span>

                <span v-else-if="growersCount < 85">
                  This won’t stay hidden for long.
                </span>

                <span v-else>
                  Only {{ maxGrowers - growersCount }} spots left.
                </span>

              </p>
            </div>

            <!-- REWARD (now feels earned, not decorative) -->
            <p class="note reward">
              Early Growers receive:<br />
              — First access to the drop<br />
              — A small surprise in their first order 🌱
            </p>

            <!-- ACTION (grouped tighter) -->
            <div class="actionGroup">

              <input v-model="email" type="email" placeholder="Your email" class="emailInput" />

              <p v-if="error" class="error">
                {{ error }}
              </p>

              <button class="enter" @click="claimReward" :disabled="loading">
                {{ loading ? "Claiming Reward..." : "Become an Early Grower" }}
              </button>

            </div>

            <!-- SUBTEXT -->
            <p class="note subtle">
              Share the secret only with someone who wants to grow.
            </p>

          </div>


          <!-- SUCCESS -->
          <div v-else class="confirmation">

            <p class="successTitle">
              You’re in.
            </p>

            <p class="secretSub">
              You’re now part of the first group shaping SPROUT.
            </p>

            <p class="secretSub">
              Check your email for your next step.
            </p>

            <button class="enter" @click="followJourney">
              Watch the journey
            </button>

            <button class="shareLink" @click="copySecret">
              <span>Copy secret link</span>
              <span class="arrow">→</span>
            </button>

            <p class="note">
              Keep this quiet, not everyone gets this link.
            </p>

          </div>

        </div>

      </transition>


      <!-- NAVIGATION -->
      <div v-if="step < 7" class="nav">

        <button v-if="step > 1" class="navBtn" @click="prevStep">
          Prev
        </button>

        <button class="navBtn primary" @click="nextStep">
          Next
        </button>

      </div>

    </div>

  </section>

</template>

<style scoped>
.secret-container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;

  background: #f6f5f3;
  color: #1a1a1a;

  padding: 60px 24px;
  text-align: center;
}

.error {
  font-size: 13px;
  color: #b00020;
}

.box {
  max-width: 520px;
  width: 100%;
  margin: auto;
}

.headline {
  font-size: 34px;
  font-weight: 500;
  letter-spacing: -.02em;
  margin-bottom: 16px;
}

.question {
  font-size: 17px;
  color: #6b6b6b;
}

.options {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 28px 0;
}

.option {
  display: flex;
  align-items: center;
  gap: 12px;

  padding: 16px 0;

  border: none;
  border-bottom: 1px solid #e6e6e6;

  background: transparent;

  font-size: 17px;
  cursor: pointer;
  transition: color .2s ease;
}

.option:hover {
  color: #7a380c;
}

.option.active {
  color: #7a380c;
  font-weight: 500;
  transform: translateX(4px);
}

.icon {
  color: #7a380c;
}

.revealSecret {
  margin-top: 40px;
  padding: 14px 28px;

  border: 1px solid #1a1a1a;
  background: transparent;

  font-size: 14px;
  letter-spacing: .08em;
  text-transform: uppercase;

  cursor: pointer;
}

.revealSecret:hover {
  background: #1a1a1a;
  color: white;
}

.revealSecret:disabled {
  opacity: .35;
  cursor: not-allowed;
}

.feedback {
  margin-top: 16px;
  font-size: 14px;
  color: #8a8a8a;
}

.revealBox {
  font-size: 22px;
  line-height: 1.6;
}

.philosophy {
  font-size: 22px;
  margin-top: 10px;
}

.nav {
  margin-top: 40px;
  display: flex;
  justify-content: center;
  gap: 12px;
}

.navBtn {
  padding: 12px 22px;

  border: 1px solid #e6e6e6;
  background: white;

  font-size: 13px;
  letter-spacing: .08em;
  text-transform: uppercase;

  cursor: pointer;
}

.navBtn.primary {
  background: #1a1a1a;
  color: white;
  border-color: #1a1a1a;
}

.final {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.waitlist {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.emailInput {
  padding: 14px 16px;
  border: 1px solid #e6e6e6;
  font-size: 15px;
}

.enter {
  margin-top: 10px;

  padding: 16px 34px;

  border: none;
  background: #1a1a1a;
  color: white;

  font-size: 14px;
  letter-spacing: .08em;
  text-transform: uppercase;

  cursor: pointer;
}

.note {
  font-size: 13px;
  color: #8a8a8a;
}

.successTitle {
  font-weight: 600;
  font-size: 18px;
}

.confirmation {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity .6s ease;
}

.fade-enter-from {
  opacity: 0;
}

.fade-leave-to {
  opacity: 0;
}

.progressBox {
  margin-bottom: 10px;
}

.progressLabel {
  font-size: 13px;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: #8a8a8a;
}

.progressBar {
  height: 6px;
  background: #eaeaea;
  margin: 8px 0;
}

.progressFill {
  height: 100%;
  background: #1a1a1a;
  transition: width .5s ease;
}

.progressCount {
  font-size: 13px;
  color: #6b6b6b;
}

.shareLink {
  margin-top: 14px;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  font-size: 14px;
  color: #6b6b6b;

  background: none;
  border: none;
  padding: 0;

  cursor: pointer;
}

.arrow {
  transition: transform 0.2s ease;
}

.shareLink:hover {
  color: #1a1a1a;
}

.shareLink:hover .arrow {
  transform: translateX(4px);
}

/* Reward refinement */
.reward {
  margin-top: 6px;
  line-height: 1.6;
  color: #5f5f5f;
}

/* Group input + button */
.actionGroup {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 6px;
}

/* Subtle text */
.subtle {
  opacity: 0.6;
  font-size: 12px;
}

/* Improve input feel */
.emailInput {
  padding: 14px 16px;
  border: 1px solid #e6e6e6;
  font-size: 15px;
  transition: border 0.2s ease;
}

.emailInput:focus {
  outline: none;
  border-color: #1a1a1a;
}

/* Button polish */
.enter {
  margin-top: 4px;
  padding: 16px 34px;
  border: none;
  background: #1a1a1a;
  color: white;
  font-size: 14px;
  letter-spacing: .08em;
  text-transform: uppercase;
  cursor: pointer;

  transition: transform 0.15s ease, opacity 0.15s ease;
}

.enter:hover {
  transform: translateY(-1px);
}

.enter:active {
  transform: translateY(0);
  opacity: 0.85;
}

.discovery {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.subtle {
  font-size: 13px;
  color: #8a8a8a;
}
</style>