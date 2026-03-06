/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

declare module 'vue-parallax-js' {
  const VueParallaxJs: any;
  export default VueParallaxJs;
}
