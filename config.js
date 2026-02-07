// Configuration file
const config = {
  appName: 'MyApplication',
  version: '1.0.0',
  environment: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 3000,
  database: {
    host: 'localhost',
    port: 5432,
    name: 'myapp_db',
  },
  apiKeys: {
    stripe: process.env.STRIPE_KEY,
    sendgrid: process.env.SENDGRID_KEY,
  },
  features: {
    analytics: true,
    darkMode: true,
    exportToCSV: false,
  },
};

module.exports = config;
