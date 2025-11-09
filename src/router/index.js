import { createRouter, createWebHistory } from 'vue-router'

import Login from '../views/Login.vue'
import SubscriptionsList from '../components/SubscriptionsList.vue'
import CreateUpdate from '../components/CreateUpdate.vue'
import Register from '../views/Register.vue'

import { auth } from '../firebaseDb'
import { onAuthStateChanged } from 'firebase/auth'

const routes = [
    {
        path: '/',
        name: 'Login',
        component: Login,
    },
    {
        path: '/register',
        name: 'Register',
        component: Register,
    },
    {
        path: '/subscriptionsList',
        name: 'SubscriptionsList',
        component: SubscriptionsList,
        meta: {
            authRequired: true,
        },
    },
    {
        path: '/edit/:id',
        name: 'edit',
        component: CreateUpdate,
        meta: {
            authRequired: true,
        },
    },
    {
        path: '/create',
        name: 'create',
        component: CreateUpdate,
        meta: {
            authRequired: true,
        },
    },
];

const router = createRouter({
    history: createWebHistory(process.env.BASE_URL),
    routes
});

let isAuthResolved = false;
let currentUser = null;

onAuthStateChanged(auth, (user) => {
    isAuthResolved = true;
    currentUser = user;
});

router.beforeEach((to, from, next) => {
    if (!to.matched.some(record => record.meta.authRequired)) {
        return next();
    }

    if (isAuthResolved) {
        if (currentUser) {
            return next();
        } else {
            alert('You must be logged in to see this page');
            return next({ path: '/' });
        }
    }

    const unsub = onAuthStateChanged(auth, (user) => {
        unsub();
        if (user) {
            next();
        } else {
            alert('You must be logged in to see this page');
            next({ path: '/' });
        }
    });
});

export default router;