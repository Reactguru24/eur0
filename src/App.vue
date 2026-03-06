<script setup lang="ts">
import Navbar from './components/Navbar.vue';
import { Instagram, Twitter, Facebook, Youtube, Zap } from 'lucide-react';

const socialIcons = [Twitter, Instagram, Facebook, Youtube];
const solutions = ['API Integration', 'White Label', 'Turnkey Platform', 'Game Aggregation', 'Custom Development'];
const companyLinks = [
  { name: 'About EuroVirtuals', path: '/about' },
  { name: 'Our Partners', path: '/partners' },
  { name: 'Compliance', path: '/about' },
  { name: 'Media Kit', path: '/about' },
  { name: 'Contact Us', path: '/contact' }
];
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30">
    <Navbar />
    
    <main>
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <footer class="bg-slate-900/50 border-t border-white/5 pt-24 pb-12">
      <div class="container mx-auto px-6 md:px-12">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          <div class="col-span-1 md:col-span-1">
            <div class="flex items-center gap-2 mb-8">
              <div class="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-400 rounded-xl flex items-center justify-center">
                <span class="text-white font-black text-xl">E</span>
              </div>
              <span class="text-2xl font-black tracking-tighter uppercase">
                Euro<span class="text-blue-500">Virtuals</span>
              </span>
            </div>
            <p class="text-slate-500 text-sm leading-relaxed mb-8 font-medium">
              The industry's leading virtual sports betting game provider. 
              Delivering high-performance gaming solutions to global operators.
            </p>
            <div class="flex gap-4">
              <a v-for="(Icon, i) in socialIcons" :key="i" href="#" class="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-all">
                <component :is="Icon" class="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 class="text-sm font-black uppercase tracking-widest mb-8 text-white">Solutions</h4>
            <ul class="space-y-4">
              <li v-for="item in solutions" :key="item">
                <router-link to="/solutions" class="text-sm text-slate-500 hover:text-blue-500 transition-colors font-medium">{{item}}</router-link>
              </li>
            </ul>
          </div>

          <div>
            <h4 class="text-sm font-black uppercase tracking-widest mb-8 text-white">Company</h4>
            <ul class="space-y-4">
              <li v-for="item in companyLinks" :key="item.name">
                <router-link :to="item.path" class="text-sm text-slate-500 hover:text-blue-500 transition-colors font-medium">{{item.name}}</router-link>
              </li>
            </ul>
          </div>

          <div>
            <h4 class="text-sm font-black uppercase tracking-widest mb-8 text-white">Partner Portal</h4>
            <p class="text-sm text-slate-500 mb-6 font-medium">Access your dashboard, documentation, and technical support.</p>
            <div class="flex gap-2">
              <input 
                type="email" 
                placeholder="Partner Email" 
                class="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
              />
              <button class="p-3 bg-blue-600 rounded-xl hover:bg-blue-500 transition-colors">
                <Zap class="w-5 h-5 text-white fill-current" />
              </button>
            </div>
          </div>
        </div>

        <div class="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5">
          <div class="flex items-center gap-8">
            <img src="https://picsum.photos/seed/license1/100/40" alt="License" class="opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all cursor-pointer" referrerPolicy="no-referrer" />
            <img src="https://picsum.photos/seed/license2/100/40" alt="License" class="opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all cursor-pointer" referrerPolicy="no-referrer" />
          </div>
          <p class="text-xs font-bold text-slate-600 uppercase tracking-widest">
            © 2024 EuroVirtuals Game Provider Agency. B2B Services Only.
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
