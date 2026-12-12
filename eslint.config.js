import ts from 'typescript-eslint';
import hooks from 'eslint-plugin-react-hooks';
import imports from 'eslint-plugin-import';
import sonarjs from 'eslint-plugin-sonarjs';
import stylistic from '@stylistic/eslint-plugin';
import { existsSync } from 'node:fs';

const rule = new URL('./eslint/module-order.js', import.meta.url);
const local = existsSync(rule) && (await import(rule.href)).default;

export default ts.config({ ignores: ['**/dist/**'] }, ...ts.configs.recommended, {
	files: ['**/*.{js,ts,tsx}'],
	plugins: {
		'react-hooks': hooks,
		import: imports,
		sonarjs,
		'@stylistic': stylistic,
		...(local && { project: { rules: { 'module-order': local } } }),
	},
	rules: {
		'import/first': 'error',
		...(local && { 'project/module-order': 'error' }),
		curly: ['error', 'all'],
		'@stylistic/brace-style': ['error', '1tbs', { allowSingleLine: false }],
		'max-lines-per-function': ['error', 120],
		'sonarjs/cognitive-complexity': ['error', 15],
		'import/no-duplicates': 'error',
		'react-hooks/rules-of-hooks': 'error',
		'react-hooks/exhaustive-deps': 'error',
		'@typescript-eslint/consistent-type-imports': 'error',
	},
});
