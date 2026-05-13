const os = require('node:os');
const process = require('node:process');
const { Status } = require('allure-js-commons');

module.exports = {
  default: {
    paths: ['src/features/**/*.feature'],
    requireModule: ['ts-node/register'],
    require: ['src/support/**/*.ts', 'src/step_definitions/**/*.ts'],
    format: ['progress-bar', 'html:cucumber-report.html', 'allure-cucumberjs/reporter'],
    formatOptions: {
      snippetInterface: 'async-await',
      resultsDir: 'allure-results',
      labels: [
        {
          pattern: [/@severity:(.*)/],
          name: 'severity',
        },
      ],
      categories: [
        {
          name: 'Timeouts and waits',
          messageRegex: '.*[Tt]imeout.*',
          matchedStatuses: [Status.FAILED, Status.BROKEN],
        },
        {
          name: 'Assertion failures',
          messageRegex: '.*expect\\(.*',
          matchedStatuses: [Status.FAILED],
        },
      ],
      environmentInfo: {
        os_platform: os.platform(),
        os_release: os.release(),
        node_version: process.version,
        e2e_env: process.env.E2E_ENV || 'orange-test',
        stock_order_target:
          process.env.APP_URL?.trim() ? 'APP_URL' : 'E2E_ENV',
      },
    },
    publishQuiet: true,
  },
};
