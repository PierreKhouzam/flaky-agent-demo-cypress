import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:4322',
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: false,
    video: false,
    screenshotOnRunFailure: false,
    defaultCommandTimeout: 4000,
    pageLoadTimeout: 10000,
    reporter: 'mochawesome',
    reporterOptions: {
      reportDir: 'reports',
      reportFilename: 'test-results',
      overwrite: true,
      html: false,
      json: true,
      quiet: true,
    },
  },
});
