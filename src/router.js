import { createRouter, createWebHistory } from 'vue-router'
import TeamMembers from './components/teams/TeamMembers.vue'
import TeamsFooter from './components/footers/TeamsFooter.vue'
import TeamsList from './components/pages/TeamsList.vue'

import UsersFooter from './components/footers/UsersFooter.vue'
import UsersList from './components/pages/UsersList.vue'

import NotFound from './components/pages/NotFound.vue'
const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to, from, savedPosition) {
    console.log(to, from, savedPosition)
    if (savedPosition) {
      return { ...savedPosition, behavior: 'smooth' }
    }
    return { left: 0, top: 0, behavior: 'smooth' }
  },
  routes: [
    {
      path: '/',
      redirect: '/teams',
    },
    {
      name: 'teams',
      path: '/teams',
      components: {
        default: TeamsList,
        footer: TeamsFooter,
      },
      children: [
        {
          name: 'team-members',
          path: ':teamId',
          component: TeamMembers,
          props: true,
        },
      ],
    },
    {
      path: '/users',
      components: {
        default: UsersList,
        footer: UsersFooter,
      },
    },
    // {
    //   path: '/teams/:teamId',
    //   component: TeamMembers,
    //   props: true,
    // },
    {
      path: '/:notFound(.*)',
      component: NotFound,
    },
  ],
})

export default router
