import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: /^lodash\/(.+)$/,
        replacement: 'lodash/$1.js',
      },
    ],
  },
  ssr: {
    noExternal: ['@douyinfe/semi-icons', '@douyinfe/semi-ui', '@douyinfe/semi-foundation'],
  },
})
