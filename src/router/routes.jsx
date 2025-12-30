import React from 'react';
import MainLayout from '../components/MainLayout';
import HomePage from '../pages/HomePage';
import Login from '../pages/Login';
import AboutPage from '../pages/AboutPage';
import ServicesPage from '../pages/ServicesPage';
import PricingPage from '../pages/PricingPage';
import BlogPage from '../pages/BlogPage';
import ContactPage from '../pages/ContactPage';
import DashboardPage from '../pages/DashboardPage';
import DashboardLayout from '../components/DashboardLayout';

export const routes = [
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
      {
        path: 'services',
        element: <ServicesPage />,
      },
      {
        path: 'pricing',
        element: <PricingPage />,
      },
      {
        path: 'blog',
        element: <BlogPage />,
      },
      {
        path: 'contact',
        element: <ContactPage />,
      },
    ],
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/dashboard',
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      // Future routes:
      // { path: 'analysis', element: <AnalysisPage /> },
      // { path: 'settings', element: <SettingsPage /> },
    ]
  },
];
