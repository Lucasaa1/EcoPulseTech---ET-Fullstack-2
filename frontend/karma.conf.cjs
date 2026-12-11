const path = require('path');
module.exports = function(config) {
  config.set({
    frameworks: ['jasmine'],
    files: [
      { pattern: 'public/images/**/*', included: false, watched: false, served: true },
      'tests/index.js'
    ],
    proxies: { '/images/': '/base/public/images/' },
    preprocessors: { 'tests/index.js': ['webpack'] },
    webpack: {
      mode: 'development',
      devtool: 'inline-source-map',
      resolve: { extensions: ['.js', '.jsx'] },
      module: { rules: [{
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        use: { loader: 'babel-loader', options: {
          presets: [
            ['@babel/preset-env', { targets: { chrome: '110' } }],
            ['@babel/preset-react', { runtime: 'automatic' }]
          ],
          plugins: [['babel-plugin-istanbul', { exclude: ['**/tests/**'] }]]
        }}
      }] },
      stats: 'errors-only'
    },
    webpackMiddleware: { stats: 'errors-only' },
    reporters: ['progress', 'coverage'],
    coverageReporter: {
      dir: path.join(__dirname, 'coverage'),
      reporters: [{ type: 'html', subdir: 'html' }, { type: 'text-summary' }, { type: 'lcovonly', subdir: '.', file: 'lcov.info' }]
    },
    browsers: ['ChromeHeadless'],
    customLaunchers: {
      ChromeHeadlessNoSandbox: { base: 'ChromeHeadless', flags: ['--no-sandbox', '--disable-dev-shm-usage'] }
    },
    singleRun: true,
    autoWatch: false,
    client: { jasmine: { random: false } }
  });
};
