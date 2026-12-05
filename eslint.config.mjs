import js from '@eslint/js';
import eslintConfigPrettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

export default defineConfig([
  // 빌드 산출물, Python(BE) 영역, 자동 생성 파일 제외
  globalIgnores([
    '**/node_modules/**',
    '**/dist/**',
    '**/storybook-static/**',
    'app/**',
    'scripts/**',
    'sql/**',
    'tests/**',
    'docs/**',
    'specs/api/generated.ts',
  ]),

  // specs/, frontend/ 공통 TypeScript + React 규칙
  {
    files: ['specs/**/*.{ts,tsx}', 'frontend/**/*.{ts,tsx}'],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },

  // Storybook 스토리, 배럴 파일(index.ts), Storybook 설정 파일은 react-refresh 규칙 제외
  {
    files: ['specs/**/*.stories.{ts,tsx}', 'specs/**/index.ts', 'specs/.storybook/**/*.{ts,tsx}'],
    rules: {
      'react-refresh/only-export-components': 'off',
    },
  },

  // 아키텍처 가드레일: specs -> frontend 순수 단방향 의존성 강제
  {
    files: ['specs/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/frontend/**', '../frontend/**'],
              message: '단방향 의존성 위반: specs/는 frontend/를 import할 수 없습니다.',
            },
          ],
          paths: [
            {
              name: 'react-router-dom',
              message: 'specs/ UI 블록은 라우터에 의존할 수 없습니다. 콜백 Props로 주입받으세요.',
            },
            {
              name: '@tanstack/react-query',
              message:
                'specs/ UI 블록은 데이터 페칭에 의존할 수 없습니다. 데이터를 Props로 주입받으세요.',
            },
          ],
        },
      ],
    },
  },

  // Prettier와 충돌하는 ESLint 포매팅 규칙 비활성화 (항상 마지막에 위치)
  eslintConfigPrettier,
]);
