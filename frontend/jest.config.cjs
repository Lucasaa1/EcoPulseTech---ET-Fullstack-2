module.exports = {
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/jest-tests'],
  testMatch: ['**/*.test.js', '**/*.test.jsx'],
  moduleNameMapper: {
    // user-event comparte la configuración de eventos y act() de React Testing Library.
    '^@testing-library/dom$': require.resolve('@testing-library/dom', {
      paths: [require.resolve('@testing-library/react')]
    })
  },
  transform: {
    '^.+\\.[jt]sx?$': ['babel-jest', {
      presets: [
        ['@babel/preset-env', { targets: { node: 'current' } }],
        ['@babel/preset-react', { runtime: 'automatic' }]
      ]
    }]
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.cjs'],
  clearMocks: true
};
