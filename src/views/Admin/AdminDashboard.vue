<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import AdminLayout from "../../layouts/AdminLayout.vue";
import { getDashboardAnalytics } from "../../services/analyticsService";
import type { ChartData } from "chart.js";
import type { DashboardAnalytics } from "../../services/analyticsService";

/* ⭐ Chart.js */
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
} from "chart.js";
import { Bar, Doughnut } from "vue-chartjs";

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale
);

/* 🌱 State */
const loading = ref(true);
const analytics = ref<DashboardAnalytics | null>(null);

onMounted(async () => {
  analytics.value = await getDashboardAnalytics();
  loading.value = false;
});

/* ⭐ Revenue chart data */
const revenueChart = computed<ChartData<'bar'>>(() => {
  if (!analytics.value) {
    return { labels: [], datasets: [] };
  }

  const labels = Object.keys(analytics.value.monthlyRevenue);

  const data: number[] = Object.values(
    analytics.value.monthlyRevenue
  );

  return {
    labels,
    datasets: [
      {
        label: "Revenue",
        backgroundColor: "#9fd54d",
        data,
      },
    ],
  };
});

/* ⭐ Payment chart */
const paymentChart = computed<ChartData<'doughnut'>>(() => {
  if (!analytics.value) {
    return { labels: [], datasets: [] };
  }

  return {
    labels: ["COD", "GCash"],
    datasets: [
      {
        backgroundColor: ["#60a5fa", "#22c55e"],
        data: [
          analytics.value.codOrders,
          analytics.value.gcashOrders,
        ],
      },
    ],
  };
});

const waitlistChart = computed<ChartData<'bar'>>(() => {
  if (!analytics.value) {
    return { labels: [], datasets: [] };
  }

  const labels = Object.keys(analytics.value.monthlyWaitlist);
  const data: number[] = Object.values(analytics.value.monthlyWaitlist);

  return {
    labels,
    datasets: [
      {
        label: "Waitlist Signups",
        backgroundColor: "#84c13a",
        data,
      },
    ],
  };
});
</script>

<template>
  <AdminLayout>
    <h1 class="text-2xl font-bold mb-6 text-[#513a33]">Dashboard 🌱</h1>

    <div v-if="loading">Loading analytics...</div>

    <div v-else>
      <!-- ⭐ KPI Cards -->
      <div class="grid md:grid-cols-6 gap-6 mb-6">
        <div class="bg-white p-6 rounded-2xl shadow">
          <p class="text-sm text-gray-500">Revenue</p>
          <h2 class="text-2xl font-bold">₱{{ analytics?.revenue }}</h2>
        </div>
        <div class="bg-white p-6 rounded-2xl shadow">
          <p class="text-sm text-gray-500">Products</p>
          <h2 class="text-2xl font-bold">{{ analytics?.totalProducts }}</h2>
        </div>

        <div class="bg-white p-6 rounded-2xl shadow">
          <p class="text-sm text-gray-500">Orders</p>
          <h2 class="text-2xl font-bold">{{ analytics?.totalOrders }}</h2>
        </div>
        <div class="bg-white p-6 rounded-2xl shadow">
          <p class="text-sm text-gray-500">Pending Payments</p>
          <h2 class="text-2xl font-bold text-orange-500">
            {{ analytics?.pendingPayments }}
          </h2>
        </div>

        <div class="bg-white p-6 rounded-2xl shadow">
          <p class="text-sm text-gray-500">COD Orders</p>
          <h2 class="text-2xl font-bold text-blue-500">
            {{ analytics?.codOrders }}
          </h2>
        </div>

        <div class="bg-white p-6 rounded-2xl shadow">
          <p class="text-sm text-gray-500">GCash Orders</p>
          <h2 class="text-2xl font-bold text-green-500">
            {{ analytics?.gcashOrders }}
          </h2>
        </div>
        <div class="bg-white p-6 rounded-2xl shadow">
          <p class="text-sm text-gray-500">Waitlist Signups 🌱</p>
          <h2 class="text-2xl font-bold text-[#9fd54d]">
            {{ analytics?.totalWaitlist }}
          </h2>
        </div>
      </div>

      <!-- ⭐ Charts -->
      <div class="grid md:grid-cols-3 gap-6">
        <div class="bg-white p-6 rounded-2xl shadow">
          <h2 class="font-semibold mb-4">Monthly Revenue</h2>
          <Bar :data="revenueChart" />
        </div>

        <div class="bg-white p-6 rounded-2xl shadow">
          <h2 class="font-semibold mb-4">Payment Methods</h2>
          <Doughnut :data="paymentChart" class="h-90 w-00 mx-auto" />
        </div>

        <div class="bg-white p-6 rounded-2xl shadow">
          <h2 class="font-semibold mb-4">Waitlist Growth</h2>
          <Bar :data="waitlistChart" />
        </div>
      </div>
    </div>
  </AdminLayout>
</template>