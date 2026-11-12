// src/config/appConfig.js

const appConfig = {
  app: {
    name: "My React App",
    version: "1.0.0",
  },

  layout: {
    sidebar: {
      enabled: true,
      position: "left",
      width: 260,
    },

    topbar: {
      enabled: true,
      height: 64,
    },

    footer: {
      enabled: true,
      text: "© 2026 My Company",
    },
  },

  features: {
    darkMode: true,
    notifications: true,
    analytics: false,
  },

  navigation: {
    dashboard: true,
    reports: true,
    users: true,
    settings: true,
  },

  api: {
    baseUrl: "https://api.example.com",
  },
};

export default appConfig;
