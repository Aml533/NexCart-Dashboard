import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss(), ],
    server: {
    proxy: {
      "/api": "https://jsonplaceholder.typicode.com/todos",
    },
  },
});





// import react, { reactCompilerPreset } from "@vitejs/plugin-react";
// import babel from "@rolldown/plugin-babel";

// export default defineConfig({
//   base: "/nexcart-admin-dashboard/",

//   plugins: [
//     react(),
//     babel({ presets: [reactCompilerPreset()] }),
//     tailwindcss(),
//   ],
// });
