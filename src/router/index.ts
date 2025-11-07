import {
  createRouter,
  createWebHistory,
  type RouteLocationNormalized,
  type RouteRecordRaw,
} from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import { sourceData } from '@/data.ts'
import { useAuthStore } from '@/stores/auth.ts'

const createNotFoundRedirect = (to: RouteLocationNormalized) => ({
  name: 'NotFound',
  params: { pathMatch: to.path.split('/').slice(1) },
  query: to.query,
  hash: to.hash,
})

const parseIdParam = (route: RouteLocationNormalized) =>
  parseInt(route.params.id as string)

const findDestination = (to: RouteLocationNormalized) => {
  const id = parseIdParam(to)
  return sourceData.destinations.find(
    (d) => d.id === id && d.slug === to.params.slug,
  )
}

const checkDestination = (to: RouteLocationNormalized) => {
  const exists = findDestination(to)
  if (!exists) return createNotFoundRedirect(to)
}

const checkExperience = (to: RouteLocationNormalized) => {
  const destination = findDestination(to)
  const existsExp = destination?.experiences.find(
    (exp) => exp.slug === to.params.experienceSlug,
  )
  if (!existsExp) return createNotFoundRedirect(to)
}

// --- Named View route factory ---
const createNamedViewRoute = (path: string, name: string, view: string) => ({
  path,
  name,
  components: {
    default: () => import(`@/views/${view}.vue`),
    LeftSidebar: () => import('@/components/LeftSidebar.vue'),
  },
})

const routes: RouteRecordRaw[] = [
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFound.vue'),
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/Login.vue'),
  },
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { requiresAuth: true },
  },
  { path: '/home', redirect: { name: 'home' } },
  {
    path: '/destination/:id/:slug',
    name: 'destination.show',
    component: () => import('@/views/DestinationShow.vue'),
    // pass all params to component as props
    props: (route) => ({ ...route.params, id: parseIdParam(route) }),
    meta: { requiresAuth: true },
    beforeEnter: checkDestination,
    children: [
      {
        path: ':experienceSlug',
        name: 'experience.show',
        component: () => import('@/views/ExperienceShow.vue'),
        // pass all params to component as props
        props: (route) => ({ ...route.params, id: parseIdParam(route) }),
        beforeEnter: checkExperience,
      },
    ],
  },
  createNamedViewRoute(
    '/named-views-one',
    'named-views-one',
    'NamedViewPageOne',
  ),
  createNamedViewRoute(
    '/named-views-two',
    'named-views-two',
    'NamedViewPageTwo',
  ),
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // return savedPosition || { top: 0 }
    return (
      savedPosition ||
      new Promise((resolve) => {
        setTimeout(() => {
          resolve({ top: 0, behavior: 'smooth' })
        }, 3000)
      })
    )
  },
})

router.beforeEach((to, from) => {
  const userStore = useAuthStore()
  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    return { name: 'login' }
  }
})

export default router
