import angularEslint from '@angular-eslint/eslint-plugin';
import eslint from '@eslint/js';
import stylisticTs from '@stylistic/eslint-plugin-ts';
import requireAwaitPlugin from 'eslint-plugin-require-await-for-promise';
import rxjsX from 'eslint-plugin-rxjs-x';
import tseslint from 'typescript-eslint';
import requireFinishAfterStart from './scripts/eslint-rules/require-finish-after-start.mjs';

export default tseslint.config(
  {
    ignores: ['projects/**/*', '**/dayjs.*.plugin.js', 'migrations/*', 'libs/assets/i18n/translations.enums.ts'],
    extends: [eslint.configs.recommended, ...tseslint.configs.recommended, ...tseslint.configs.recommendedTypeChecked, rxjsX.configs.recommended],
    plugins: {
      '@angular-eslint': angularEslint,
      '@stylistic': stylisticTs,
      'require-await-for-promise': requireAwaitPlugin,
      mylogger: {
        rules: {
          'require-finish-after-start': requireFinishAfterStart,
        },
      },
    },
    languageOptions: {
      parserOptions: {
        project: ['tsconfig.json'],
        projectService: false,
      },
    },
    files: ['**/*.ts'],
    rules: {
      // 'require-await-for-promise/require-await-for-promise': 'error',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      'mylogger/require-finish-after-start': 'error',
      'comma-dangle': [
        'error',
        {
          arrays: 'always-multiline',
          objects: 'always-multiline',
          imports: 'always-multiline',
          exports: 'always-multiline',
          functions: 'never',
        },
      ],

      'max-len': [
        'error',
        {
          ignorePattern: '^import [^,]+ from |^export | implements | eslint-disable',
          code: 180,
        },
      ],

      '@angular-eslint/component-selector': [
        'error',
        {
          type: 'element',
          prefix: ['mn'],
          style: 'kebab-case',
        },
      ],
      '@angular-eslint/directive-selector': [
        'error',
        {
          type: 'attribute',
          prefix: ['mn'],
          style: 'camelCase',
        },
      ],

      '@angular-eslint/component-class-suffix': [
        'error',
        {
          suffixes: ['Component', 'Container', 'Page'],
        },
      ],

      '@typescript-eslint/explicit-module-boundary-types': 'error',

      '@typescript-eslint/explicit-member-accessibility': [
        'error',
        {
          accessibility: 'explicit',

          overrides: {
            methods: 'explicit',
            constructors: 'no-public',
            properties: 'explicit',
          },
        },
      ],

      '@angular-eslint/use-lifecycle-interface': 'error',

      '@typescript-eslint/array-type': [
        'error',
        {
          default: 'array',
        },
      ],

      '@typescript-eslint/consistent-type-assertions': [
        'error',
        {
          assertionStyle: 'as',
          objectLiteralTypeAssertions: 'allow-as-parameter',
        },
      ],

      '@typescript-eslint/dot-notation': 'error',
      '@typescript-eslint/indent': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@stylistic/member-delimiter-style': ['error'],

      '@typescript-eslint/member-ordering': [
        'error',
        {
          default: [
            'signature',
            'public-decorated-field',
            'public-field',
            'protected-decorated-field',
            'protected-field',
            'private-decorated-field',
            'private-field',
            'constructor',
            'public-decorated-method',
            'public-static-method',
            'public-instance-method',
            'public-method',
            'protected-decorated-method',
            'protected-static-method',
            'protected-instance-method',
            'protected-method',
            'private-decorated-method',
            'private-static-method',
            'private-instance-method',
            'private-method',
            'abstract-method',
          ],
        },
      ],

      '@typescript-eslint/naming-convention': [
        'error',
        {
          selector: 'objectLiteralProperty',
          format: ['UPPER_CASE', 'camelCase'],

          filter: {
            regex: '(ngsw-bypass|Authorization|X-Requested-With|download-filename|_method)',
            match: false,
          },
        },
        {
          selector: 'classProperty',
          format: ['camelCase'],
        },
        {
          selector: 'classProperty',
          modifiers: ['static'],
          format: ['UPPER_CASE'],
        },
        {
          selector: 'classProperty',
          modifiers: ['readonly'],
          format: ['UPPER_CASE', 'PascalCase', 'camelCase'],
        },
        {
          selector: 'classProperty',
          modifiers: ['readonly'],
          format: ['UPPER_CASE', 'PascalCase'],
        },
        {
          selector: 'variable',
          format: ['UPPER_CASE', 'camelCase', 'PascalCase'],
        },
        {
          selector: ['class', 'enumMember', 'typeAlias'],
          format: ['PascalCase'],
        },
        {
          selector: 'interface',
          format: ['PascalCase'],

          custom: {
            regex: '^I[A-Z]',
            match: true,
          },
        },
        {
          selector: 'enum',
          format: ['PascalCase'],

          custom: {
            regex: '^E[A-Z]',
            match: true,
          },
        },
        {
          selector: ['enumMember'],
          format: ['camelCase'],
        },
      ],

      '@typescript-eslint/no-namespace': 'off',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/no-parameter-properties': 'off',
      '@typescript-eslint/no-shadow': 'error',
      '@typescript-eslint/no-unused-expressions': ['error'],
      '@typescript-eslint/no-use-before-define': 'error',
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/prefer-function-type': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      'no-case-declarations': 'off',
      'no-unreachable': 'error',
      '@typescript-eslint/no-unsafe-enum-comparison': 'off',

      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_$',
          varsIgnorePattern: '^_$',
          caughtErrorsIgnorePattern: '^_$',
        },
      ],

      '@typescript-eslint/unbound-method': [
        'error',
        {
          ignoreStatic: true,
        },
      ],

      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-redundant-type-constituents': 'off',
      '@typescript-eslint/no-empty-function': 'error',
      '@stylistic/quotes': [
        'error',
        'single',
        {
          avoidEscape: true,
        },
      ],

      '@stylistic/semi': ['error', 'always'],

      '@typescript-eslint/triple-slash-reference': [
        'error',
        {
          path: 'always',
          types: 'prefer-import',
          lib: 'always',
        },
      ],

      'arrow-body-style': ['error', 'as-needed'],

      'no-console': [
        'error',
        {
          allow: ['warn', 'error'],
        },
      ],

      'rxjs-x/no-implicit-any-catch': 'off',
      'rxjs-x/no-unsafe-takeuntil': [
        'error',
        {
          alias: ['untilDestroyed'],
        },
      ],

      // 'no-param-reassign': [
      //   'warn',
      //   {
      //     props: true,
      //     ignorePropertyModificationsFor: ['acc', 'accumulator'],
      //   },
      // ],

      '@angular-eslint/no-input-rename': 'error',

      'no-restricted-syntax': [
        'error',
        {
          message: 'Usage of alert() is disallowed',
          selector: "CallExpression > Identifier[name='alert']",
        },
        {
          message: 'Methods decorated with @Output() should be readonly',
          selector: "PropertyDefinition[readonly!=true][decorators.0.expression.callee.name='Output']",
        },
        {
          message: "Properties 'currentValue | firstChange | previousValue | isFirstChange' should be optional",
          selector: 'MethodDefinition[key.name="ngOnChanges"] MemberExpression[object.object.name=\'changes\'][optional=false][property.name=/.*/]',
        },
        {
          message: "ngOnChanges should have 'changes' as an argument",
          selector: "MethodDefinition[key.name='ngOnChanges'] > FunctionExpression > Identifier[name!='changes']",
        },
        {
          message: "ngOnChanges should have 'changes: NgChanges' as an argument",
          selector: "MethodDefinition[key.name='ngOnChanges'] > FunctionExpression > Identifier >  TSTypeAnnotation > TSTypeReference > Identifier[name!='NgChanges']",
        },
        {
          message: "ngOnChanges should have one argument 'changes: NgChanges'",
          selector: "MethodDefinition[key.name='ngOnChanges'] > FunctionExpression[params.length!=1]",
        },
      ],
    },
  }
  // {
  //   files: ['**/*.ts'],
  //
  //   languageOptions: {
  //     ecmaVersion: 5,
  //     sourceType: 'script',
  //
  //     parserOptions: {
  //       createDefaultProgram: true,
  //     },
  //   },
  //
  //   rules: {
  //     'comma-dangle': [
  //       'error',
  //       {
  //         arrays: 'always-multiline',
  //         objects: 'always-multiline',
  //         imports: 'always-multiline',
  //         exports: 'always-multiline',
  //         functions: 'never',
  //       },
  //     ],
  //
  //     'max-len': [
  //       'error',
  //       {
  //         ignorePattern: '^import [^,]+ from |^export | implements | eslint-disable',
  //         code: 100,
  //       },
  //     ],
  //
  //     '@angular-eslint/component-selector': [
  //       'error',
  //       {
  //         type: 'element',
  //         prefix: ['mn'],
  //         style: 'kebab-case',
  //       },
  //     ],
  //
  //     '@angular-eslint/directive-selector': [
  //       'error',
  //       {
  //         type: 'attribute',
  //         prefix: ['mn'],
  //         style: 'camelCase',
  //       },
  //     ],
  //
  //     '@angular-eslint/component-class-suffix': [
  //       'error',
  //       {
  //         suffixes: ['Component', 'Container', 'Page'],
  //       },
  //     ],
  //
  //     '@typescript-eslint/explicit-module-boundary-types': 'error',
  //
  //     '@typescript-eslint/explicit-member-accessibility': [
  //       'error',
  //       {
  //         accessibility: 'explicit',
  //
  //         overrides: {
  //           methods: 'explicit',
  //           constructors: 'no-public',
  //           properties: 'explicit',
  //         },
  //       },
  //     ],
  //
  //     '@angular-eslint/use-lifecycle-interface': 'error',
  //
  //     '@typescript-eslint/array-type': [
  //       'error',
  //       {
  //         default: 'array',
  //       },
  //     ],
  //
  //     '@typescript-eslint/consistent-type-assertions': [
  //       'error',
  //       {
  //         assertionStyle: 'as',
  //         objectLiteralTypeAssertions: 'allow-as-parameter',
  //       },
  //     ],
  //
  //     '@typescript-eslint/dot-notation': 'error',
  //     '@typescript-eslint/indent': 'off',
  //     '@typescript-eslint/no-unsafe-assignment': 'off',
  //     '@typescript-eslint/member-delimiter-style': ['error'],
  //
  //     '@typescript-eslint/member-ordering': [
  //       'error',
  //       {
  //         default: [
  //           'signature',
  //           'public-decorated-field',
  //           'public-field',
  //           'protected-decorated-field',
  //           'protected-field',
  //           'private-decorated-field',
  //           'private-field',
  //           'constructor',
  //           'public-decorated-method',
  //           'public-static-method',
  //           'public-instance-method',
  //           'public-method',
  //           'protected-decorated-method',
  //           'protected-static-method',
  //           'protected-instance-method',
  //           'protected-method',
  //           'private-decorated-method',
  //           'private-static-method',
  //           'private-instance-method',
  //           'private-method',
  //           'abstract-method',
  //         ],
  //       },
  //     ],
  //
  //     '@typescript-eslint/naming-convention': [
  //       'error',
  //       {
  //         selector: 'objectLiteralProperty',
  //         format: ['UPPER_CASE', 'camelCase'],
  //
  //         filter: {
  //           regex: '(ngsw-bypass|Authorization|X-Requested-With|download-filename|_method)',
  //           match: false,
  //         },
  //       },
  //       {
  //         selector: 'classProperty',
  //         format: ['camelCase'],
  //       },
  //       {
  //         selector: 'classProperty',
  //         modifiers: ['static'],
  //         format: ['UPPER_CASE'],
  //       },
  //       {
  //         selector: 'classProperty',
  //         modifiers: ['readonly'],
  //         format: ['UPPER_CASE', 'PascalCase', 'camelCase'],
  //       },
  //       {
  //         selector: 'classProperty',
  //         modifiers: ['readonly'],
  //         format: ['UPPER_CASE', 'PascalCase'],
  //       },
  //       {
  //         selector: 'variable',
  //         format: ['UPPER_CASE', 'camelCase', 'PascalCase'],
  //       },
  //       {
  //         selector: ['class', 'enumMember', 'typeAlias'],
  //         format: ['PascalCase'],
  //       },
  //       {
  //         selector: 'interface',
  //         format: ['PascalCase'],
  //
  //         custom: {
  //           regex: '^I[A-Z]',
  //           match: true,
  //         },
  //       },
  //       {
  //         selector: 'enum',
  //         format: ['PascalCase'],
  //
  //         custom: {
  //           regex: '^E[A-Z]',
  //           match: true,
  //         },
  //       },
  //       {
  //         selector: ['enumMember'],
  //         format: ['camelCase'],
  //       },
  //     ],
  //
  //     '@typescript-eslint/no-namespace': 'off',
  //     '@typescript-eslint/no-non-null-assertion': 'error',
  //     '@typescript-eslint/no-parameter-properties': 'off',
  //     '@typescript-eslint/no-shadow': 'error',
  //     '@typescript-eslint/no-unused-expressions': 'error',
  //     '@typescript-eslint/no-unused-vars': ['error'],
  //     'no-unreachable': 'error',
  //     '@typescript-eslint/no-use-before-define': 'error',
  //     '@typescript-eslint/no-floating-promises': 'error',
  //     '@typescript-eslint/prefer-function-type': 'error',
  //     '@typescript-eslint/no-explicit-any': 'error',
  //     'no-case-declarations': 'off',
  //
  //     '@typescript-eslint/unbound-method': [
  //       'error',
  //       {
  //         ignoreStatic: true,
  //       },
  //     ],
  //
  //     '@typescript-eslint/no-unsafe-call': 'off',
  //
  //     '@typescript-eslint/quotes': [
  //       'error',
  //       'single',
  //       {
  //         avoidEscape: true,
  //       },
  //     ],
  //
  //     '@typescript-eslint/semi': ['error', 'always'],
  //
  //     '@typescript-eslint/triple-slash-reference': [
  //       'error',
  //       {
  //         path: 'always',
  //         types: 'prefer-import',
  //         lib: 'always',
  //       },
  //     ],
  //
  //     'arrow-body-style': ['error', 'as-needed'],
  //
  //     'no-console': [
  //       'error',
  //       {
  //         allow: ['warn', 'error'],
  //       },
  //     ],
  //
  //     'rxjs/no-unsafe-takeuntil': [
  //       'error',
  //       {
  //         alias: ['untilDestroyed'],
  //       },
  //     ],
  //
  //     'no-param-reassign': [
  //       'warn',
  //       {
  //         props: true,
  //         ignorePropertyModificationsFor: ['acc', 'accumulator'],
  //       },
  //     ],
  //
  //     '@angular-eslint/no-input-rename': 'error',
  //     'rxjs/no-implicit-any-catch': 'off',
  //
  //     'no-restricted-syntax': [
  //       'error',
  //       {
  //         message: 'Usage of alert() is disalowed',
  //         selector: "CallExpression > Identifier[name='alert']",
  //       },
  //       {
  //         message: 'Methods decorated with @Output() should be readonly',
  //         selector:
  //           "PropertyDefinition[readonly!=true][decorators.0.expression.callee.name='Output']",
  //       },
  //       {
  //         message:
  //           "Properties 'currentValue | firstChange | previousValue | isFirstChange' should be optional",
  //         selector:
  //           'MethodDefinition[key.name="ngOnChanges"] MemberExpression[object.object.name=\'changes\'][optional=false][property.name=/.*/]',
  //       },
  //       {
  //         message: "ngOnChanges should have 'changes' as an argument",
  //         selector:
  //           "MethodDefinition[key.name='ngOnChanges'] > FunctionExpression > Identifier[name!='changes']",
  //       },
  //       {
  //         message: "ngOnChanges should have 'changes: NgChanges' as an argument",
  //         selector:
  //           "MethodDefinition[key.name='ngOnChanges'] > FunctionExpression > Identifier >  TSTypeAnnotation > TSTypeReference > Identifier[name!='NgChanges']",
  //       },
  //       {
  //         message: "ngOnChanges should have one argument 'changes: NgChanges'",
  //         selector:
  //           "MethodDefinition[key.name='ngOnChanges'] > FunctionExpression[params.length!=1]",
  //       },
  //     ],
  //   },
  // },
  // {
  //   files: ['**/*.html'],
  //   extends: ['plugin:@angular-eslint/template/recommended'],
  // }
);
