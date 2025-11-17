const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://magento2-demo.magebit.com/",
    scrollBehavior: "nearest",
    pageLoadTimeout: 75000,
    video: false,
    viewportWidth: 1920,
    viewportHeight: 1080,
    defaultCommandTimeout: 35000,
    responseTimeout: 50000,
    requestTimeout: 5000,
    screenshotOnRunFailure: false,
    nodeVersion: "system",
    chromeWebSecurity: false,
    retries: {
      openMode: 1,
      runMode: 1,
    },
  },
  env: {
    grepOmitFiltered: true,
    grepFilterSpecs: true
  },
});
