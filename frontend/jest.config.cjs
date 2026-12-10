module.exports = {
  testEnvironment: 'jsdom',
  roots: ['<rootDir>/jest-tests'],
  testMatch: ['**/*.test.jsx'],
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
