import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  base: '/codecoffee-infrastructure/',
  resolve: {
    alias: {
      '@phase1': path.resolve(__dirname, '../project/phase1-react'),
      '@phase2': path.resolve(__dirname, '../project/phase2-ops'),
      '@phase4': path.resolve(__dirname, '../project/phase4-grants'),
      '@phase5': path.resolve(__dirname, '../project/phase5-workshops'),
      '@hub': path.resolve(__dirname, '../project'),
      // Ensure all external JSX files resolve React from web/node_modules
      'react': path.resolve(__dirname, 'node_modules/react'),
      'react-dom': path.resolve(__dirname, 'node_modules/react-dom'),
      'react/jsx-runtime': path.resolve(__dirname, 'node_modules/react/jsx-runtime'),
      'react/jsx-dev-runtime': path.resolve(__dirname, 'node_modules/react/jsx-dev-runtime'),
      'recharts': path.resolve(__dirname, 'node_modules/recharts'),
      'lucide-react': path.resolve(__dirname, 'node_modules/lucide-react'),
    },
  },
})
