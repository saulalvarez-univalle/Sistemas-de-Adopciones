import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      // Las pantallas cargan sus datos desde Firestore en un useEffect que
      // primero marca "cargando" y después guarda el resultado. Es el patrón
      // de carga que usa todo el proyecto; esta regla lo marca como error.
      'react-hooks/set-state-in-effect': 'off',
      // AuthContext exporta el proveedor y su hook useAuth en el mismo archivo.
      'react-refresh/only-export-components': ['error', { allowExportNames: ['useAuth'] }],
    },
  },
  {
    // Scripts de Node (pruebas con emuladores y carga de datos).
    files: ['pruebas/**/*.mjs'],
    languageOptions: {
      globals: globals.node,
    },
  },
])
