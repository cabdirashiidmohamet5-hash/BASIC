// import react, { reactCompilerPreset } from '@vitejs/plugin-react'
// // import babel from '@rolldown/plugin-babel'
// import { defineConfig } from 'vite'




// import path from "path"
// import tailwindcss from "@tailwindcss/vite"

// // import { defineConfig } from "vite"

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react(), tailwindcss()],
//   resolve: {
//     alias: {
//       "@": path.resolve(__dirname, "./src"),
//     },
//   },
// })


import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
