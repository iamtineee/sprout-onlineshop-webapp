<template>
  <AdminLayout>
    <div>
      <h1 class="text-2xl font-bold mb-6 text-[#513a33]">
        Waitlist
      </h1>

      <!-- Stats -->
      <div class="bg-white p-6 rounded-xl shadow mb-6">
        <p class="text-sm text-gray-500">Total Subscribers</p>
        <p class="text-3xl font-bold mt-2">{{ waitlist.length }}</p>
      </div>

      <!-- Table -->
      <div class="bg-white rounded-xl shadow overflow-hidden">
        <table class="w-full text-sm">
          <thead class="bg-gray-50 border-b">
            <tr>
              <th class="text-left p-4">Email</th>
              <th class="text-left p-4">Source</th>
              <th class="text-left p-4">Joined</th>
              <th class="text-left p-4">Status</th>
              <th class="text-right p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="entry in waitlist"
              :key="entry.id"
              class="border-b hover:bg-gray-50"
            >
              <td class="p-4">{{ entry.email }}</td>

              <td class="p-4 text-gray-500">
                {{ entry.source }}
              </td>

              <td class="p-4">
                {{ formatDate(entry.createdAt) }}
              </td>

              <td class="p-4">
                <span
                  :class="[
                    'px-2 py-1 rounded-full text-xs font-medium',
                    entry.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-green-100 text-green-700'
                  ]"
                >
                  {{ entry.status }}
                </span>
              </td>

              <td class="p-4 text-right space-x-3">
                <button
                  v-if="entry.status === 'pending'"
                  @click="contact(entry.id)"
                  class="text-blue-600 hover:underline"
                >
                  Mark Contacted
                </button>

                <button
                  @click="remove(entry.id)"
                  class="text-red-500 hover:underline"
                >
                  Delete
                </button>
              </td>
            </tr>

            <tr v-if="waitlist.length === 0">
              <td colspan="5" class="p-6 text-center text-gray-400">
                No waitlist entries yet.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue"
import { Timestamp } from "firebase/firestore"
import AdminLayout from "../../layouts/AdminLayout.vue"
import {
  subscribeToWaitlist,
  deleteWaitlistEntry,
  markAsContacted,
} from "../../services/waitlistService.ts"
import type { WaitlistEntry } from "../../services/waitlistService.ts"

const waitlist = ref<WaitlistEntry[]>([])
let unsubscribe: (() => void) | null = null

onMounted(() => {
  unsubscribe = subscribeToWaitlist((entries) => {
    waitlist.value = entries
  })
})

onUnmounted(() => {
  if (unsubscribe) unsubscribe()
})

const remove = async (id: string) => {
  const confirmed = confirm("Delete this entry?")
  if (!confirmed) return
  await deleteWaitlistEntry(id)
}

const contact = async (id: string) => {
  await markAsContacted(id)
}

const formatDate = (timestamp: Timestamp) => {
  if (!timestamp) return "-"
  return timestamp.toDate().toLocaleString()
}
</script>