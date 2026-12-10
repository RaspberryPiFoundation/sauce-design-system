// https://jestjs.io/docs/configuration
module.exports = {
  moduleFileExtensions: ['js', 'scss'],
  moduleNameMapper: {
    SpecHelper: '<rootDir>/spec/SpecHelper.js',
  },
  testEnvironment: 'node',
  testPathIgnorePatterns: [
    '<rootDir>/.github/',
    '<rootDir>/.vscode/',
    '<rootDir>/brands/',
    '<rootDir>/components/',
    '<rootDir>/dist/',
    '<rootDir>/docs/',
    '<rootDir>/node_modules/',
    '<rootDir>/public/',
    '<rootDir>/scss/',
    '<rootDir>/theme/',
  ],
  verbose: true,
}
