const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    screenshotOnRunFailure: true, 
    video: true, 
    screenshotsFolder: "cypress/evidencias/screenshots", 
    videosFolder: "cypress/evidencias/videos", 
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});