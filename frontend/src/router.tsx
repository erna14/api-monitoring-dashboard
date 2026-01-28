import { createRouter, createRootRoute, createRoute, Outlet, redirect } from '@tanstack/react-router';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { WorkspaceLayout } from './layouts/workspace';
import { AuthLayout } from './layouts/auth';
import { DashboardPageSkeleton, SettingsPageSkeleton, AnalyticsPageSkeleton } from './skeleton';
import { lazy, Suspense } from 'react';

// Lazy load pages for code splitting
const LazyDashboardPage = lazy(() =>
  import('./pages/workspace/dashboard').then((m) => ({
    default: m.DashboardPage,
  }))
);

const LazySettingsPage = lazy(() =>
  import('./pages/workspace/settings').then((m) => ({
    default: m.SettingsPage,
  }))
);

const LazyAnalyticsPage = lazy(() =>
  import('./pages/workspace/analytics').then((m) => ({
    default: m.AnalyticsPage,
  }))
);

// Root route
const rootRoute = createRootRoute({
  component: () => (
    <Outlet />
  ),
});

// Auth check function
const checkAuth = () => {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');
  return !!token && !!user;
};

// Auth layout route
const authLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'auth',
  component: AuthLayout,
  beforeLoad: () => {
    if (checkAuth()) {
      throw redirect({ to: '/dashboard' });
    }
  },
});

// Login route
const loginRoute = createRoute({
  getParentRoute: () => authLayoutRoute,
  path: '/login',
  component: LoginPage,
});

// Register route
const registerRoute = createRoute({
  getParentRoute: () => authLayoutRoute,
  path: '/register',
  component: RegisterPage,
});

// Workspace layout route (protected) - layout route without path
const workspaceLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'workspace',
  component: WorkspaceLayout,
  beforeLoad: () => {
    if (!checkAuth()) {
      throw redirect({ to: '/login' });
    }
  },
});

// Dashboard route
const dashboardRoute = createRoute({
  getParentRoute: () => workspaceLayoutRoute,
  path: '/dashboard',
  component: () => (
    <Suspense fallback={<DashboardPageSkeleton />}>
      <LazyDashboardPage />
    </Suspense>
  ),
});

// Settings route
const settingsRoute = createRoute({
  getParentRoute: () => workspaceLayoutRoute,
  path: '/settings',
  component: () => (
    <Suspense fallback={<SettingsPageSkeleton />}>
      <LazySettingsPage />
    </Suspense>
  ),
});

// Analytics route
const analyticsRoute = createRoute({
  getParentRoute: () => workspaceLayoutRoute,
  path: '/analytics',
  component: () => (
    <Suspense fallback={<AnalyticsPageSkeleton />}>
      <LazyAnalyticsPage />
    </Suspense>
  ),
});

// Index route - redirect to dashboard
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: () => {
    throw redirect({ to: '/dashboard' });
  },
});

// Route tree
const routeTree = rootRoute.addChildren([
  indexRoute,
  authLayoutRoute.addChildren([
    loginRoute,
    registerRoute,
  ]),
  workspaceLayoutRoute.addChildren([
    dashboardRoute,
    settingsRoute,
    analyticsRoute,
  ]),
]);

// Create router
export const router = createRouter({ routeTree });

// Declare router types
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
