module.exports = {
  preset: '@nestjs/testing',
  testEnvironment: 'node',
  roots: ['<rootDir>/src', '<rootDir>/test'],
  testMatch: [
    '**/__tests__/**/*.+(ts|tsx|js)',
    '**/*.(test|spec).+(ts|tsx|js)',
  ],
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },
  collectCoverageFrom: [
    '**/*.(t|j)s',
    '!main.ts',
    '!app.module.ts',
    '!test/**',
    '!prisma/**',
    '!**/*.d.ts',
  ],
  coverageDirectory: './coverage',
  testTimeout: 10000,
};
