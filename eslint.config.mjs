import path from 'node:path';
import js from '@eslint/js';
import eslintConfigPrettier from 'eslint-config-prettier';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

const PASCAL_DIR_PATTERN = /^[A-Z][A-Za-z0-9]*$/;
const PASCAL_TSX_PATTERN = /^[A-Z][A-Za-z0-9]*(?:\.(?:stories|test|spec))?\.tsx$/;
const INDEX_TSX_PATTERN = /^index(?:\.(?:stories|test|spec))?\.tsx$/;
const CAMEL_TS_PATTERN = /^[a-z][A-Za-z0-9]*(?:\.(?:config|d|test|spec|types))?\.ts$/;
const IMAGE_ASSET_PATTERN = /\.(?:png|jpe?g|webp|gif|avif|ico)$/i;
const ASSETS_PATH_PATTERN = /(?:^|\/)assets\//;
const TSX_FILENAME_EXCEPTIONS = new Set(['main.tsx']);

const SPECS_RESTRICTED_PATTERNS = [
  {
    group: ['**/frontend/**', '../frontend/**'],
    message: '단방향 의존성 위반: specs/는 frontend/를 import할 수 없습니다.',
  },
];

const SPECS_RESTRICTED_PATHS = [
  {
    name: 'react-router-dom',
    message: 'specs/ UI 블록은 라우터에 의존할 수 없습니다. 콜백 Props로 주입받으세요.',
  },
  {
    name: '@tanstack/react-query',
    message: 'specs/ UI 블록은 데이터 페칭에 의존할 수 없습니다. 데이터를 Props로 주입받으세요.',
  },
];

const filenameConventionPlugin = {
  rules: {
    'filename-case': {
      meta: {
        type: 'problem',
        docs: {
          description:
            'Enforce PascalCase for .tsx components (or parent folder for index.tsx) and camelCase for .ts modules',
        },
        schema: [],
      },
      create(context) {
        return {
          Program(node) {
            const filename = path.basename(context.filename);

            if (filename.endsWith('.tsx')) {
              if (TSX_FILENAME_EXCEPTIONS.has(filename)) return;
              if (INDEX_TSX_PATTERN.test(filename)) {
                const parentDir = path.basename(path.dirname(context.filename));
                if (!PASCAL_DIR_PATTERN.test(parentDir)) {
                  context.report({
                    node,
                    message: `"${filename}"의 상위 폴더("${parentDir}")는 PascalCase여야 합니다. (예: Badge/index.tsx)`,
                  });
                }
                return;
              }
              if (!PASCAL_TSX_PATTERN.test(filename)) {
                context.report({
                  node,
                  message: `컴포넌트/스토리 파일("${filename}")은 PascalCase로 작성해야 합니다. (예: Badge.tsx, Badge/index.tsx)`,
                });
              }
              return;
            }

            if (filename.endsWith('.ts') && !CAMEL_TS_PATTERN.test(filename)) {
              context.report({
                node,
                message: `TypeScript 모듈 파일("${filename}")은 camelCase로 작성해야 합니다. (예: cn.ts, fixtures.ts)`,
              });
            }
          },
        };
      },
    },
    'assets-folder': {
      meta: {
        type: 'problem',
        docs: {
          description: 'Enforce importing image assets only from an assets/ directory',
        },
        schema: [],
      },
      create(context) {
        return {
          ImportDeclaration(node) {
            const source = node.source?.value;
            if (typeof source !== 'string') return;
            if (!IMAGE_ASSET_PATTERN.test(source)) return;
            if (!ASSETS_PATH_PATTERN.test(source)) {
              context.report({
                node: node.source,
                message: `이미지 파일("${source}")은 assets/ 폴더에 보관하고 assets/ 경로에서 import해야 합니다.`,
              });
            }
          },
        };
      },
    },
  },
};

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
      naming: filenameConventionPlugin,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      'naming/filename-case': 'error',
      'naming/assets-folder': 'error',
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
          patterns: SPECS_RESTRICTED_PATTERNS,
          paths: SPECS_RESTRICTED_PATHS,
        },
      ],
    },
  },

  // 아키텍처 가드레일: primitives -> components/screens 역방향 의존 금지
  {
    files: ['specs/ui/primitives/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            ...SPECS_RESTRICTED_PATTERNS,
            {
              group: ['**/components', '**/components/**', '../components', '../components/**'],
              message: '계층 의존성 위반: primitives/는 components/를 import할 수 없습니다.',
            },
            {
              group: ['**/screens', '**/screens/**', '../screens', '../screens/**'],
              message: '계층 의존성 위반: primitives/는 screens/를 import할 수 없습니다.',
            },
          ],
          paths: SPECS_RESTRICTED_PATHS,
        },
      ],
    },
  },

  // Prettier와 충돌하는 ESLint 포매팅 규칙 비활성화 (항상 마지막에 위치)
  eslintConfigPrettier,
]);
