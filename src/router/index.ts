import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from '../views/LandingPage.vue'
import AdminLogin from '../views/Admin/AdminLogin.vue'
import AdminDashboard from '../views/Admin/AdminDashboard.vue'
import AdminWaitlist from '../views/Admin/AdminWaitlist.vue'
import AdminOrders from '../views/Admin/AdminOrders.vue'
import AdminContacts from '../views/Admin/AdminContacts.vue'
import ThankYou from "../views/ThankYou.vue";
import TrackOrder from "../views/TrackOrder.vue";
import TrackSearch from "../views/TrackSearch.vue";
import Shop from "../views/Shop.vue";
import Cart from "../views/CartPage.vue";
import Checkout from "../views/Checkout.vue";
import Order from "../views/OrderSuccess.vue";
import SecretPage from "../views/SecretPage.vue";
import ProductDetail from "../views/ProductDetail.vue";
import OurStory from "../views/OurStoryPage.vue";
import AuthView from "../views/AuthView.vue"

import { auth } from '../lib/firebase.ts'
import { getUserRole } from "../services/authService.ts"

const routes = [
  { path: '/', component: LandingPage },
  { path: "/shop", component: Shop },
  { path: "/cart", component: Cart },
  {
    path: "/product/:id",
    name: "ProductDetail",
    component: ProductDetail,
    props: true,
  },
  {
    path: "/checkout",
    name: "Checkout",
    component: Checkout,
  },
  {
    path: "/order-success/:id",
    name: "orderSuccess",
    component: Order,
  },
  { path: "/thank-you/:id", component: ThankYou },
  {
    path: "/track",
    component: TrackSearch,
  },
  {
    path: "/auth",
    name: "Auth",
    component: AuthView,
  },
  { path: "/ourstory", component: OurStory },
  { path: "/track/:id", component: TrackOrder },

  // 🌱 Admin routes
  { path: '/admin-login', component: AdminLogin },
  {
    path: '/admin',
    component: AdminDashboard,
    meta: { requiresAuth: true },
  },
  {
    path: '/admin/products',
    component: () => import('../views/Admin/AdminProducts.vue'),
    meta: { requiresAuth: true },
  },
  { path: "/admin/orders", component: AdminOrders, meta: { requiresAdmin: true }, },
  { path: "/admin/waitlist", component: AdminWaitlist, meta: { requiresAdmin: true }, },
  { path: "/admin/contacts", component: AdminContacts, meta: { requiresAdmin: true }, },

  //Secret Page
  {
  path: "/secret",
  name: "secret",
  component: SecretPage
}

]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, _savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }
    return { top: 0 }
  },

})

/**
 * ✅ Refresh-safe auth guard
 * Fixes Firebase async auth issue
 */
router.beforeEach(async (to, _from, next) => {
  if (!to.meta.requiresAdmin) {
    return next()
  }

  const waitForAuth = (): Promise<typeof auth.currentUser> => {
    return new Promise((resolve) => {
      const unsubscribe = auth.onAuthStateChanged((user) => {
        unsubscribe()
        resolve(user)
      })
    })
  }

  const user = await waitForAuth()

  if (!user) {
    return next("/auth")
  }

  const role = await getUserRole(user.uid)

  if (role === "admin") {
    return next()
  }

  return next("/")
})

export default router