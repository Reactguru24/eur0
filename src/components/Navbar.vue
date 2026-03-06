<script setup lang="ts">
import { Search, User, Menu } from 'lucide-react';

const navItems = [
  { name: 'Our Games', path: '/games' },
  { name: 'Solutions', path: '/solutions' },
  { name: 'Partners', path: '/partners' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' }
];
</script>

<template>
  <nav 
    class="fixed top-0 left-0 right-0 z-50 h-20 glass flex items-center px-6 md:px-12 justify-between"
  >
    <div class="flex items-center gap-8">
      <router-link to="/" class="flex items-center gap-2 group cursor-pointer">
        <div class="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-400 rounded-xl flex items-center justify-center rotate-3 group-hover:rotate-12 transition-transform duration-300">
          <span class="text-white font-black text-xl">E</span>
        </div>
        <span class="text-2xl font-black tracking-tighter uppercase hidden sm:block">
          Euro<span class="text-blue-500">Virtuals</span>
        </span>
      </router-link>

      <div class="hidden lg:flex items-center gap-6">
        <router-link 
          v-for="item in navItems"
          :key="item.name" 
          :to="item.path" 
          class="text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors relative group"
        >
          {{item.name}}
          <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full" />
        </router-link>
      </div>
    </div>

    <div class="flex items-center gap-4 md:gap-6">
      <router-link 
        to="/contact" 
        class="hidden md:flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded-full transition-all text-xs font-black uppercase tracking-widest text-white"
      >
        Get API Access
      </router-link>
      
      <div class="flex items-center gap-2">
        <button class="p-2 hover:bg-white/5 rounded-full transition-colors">
          <Search class="w-5 h-5 text-slate-400" />
        </button>
        <div class="w-10 h-10 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center cursor-pointer hover:border-blue-500 transition-colors">
          <User class="w-5 h-5 text-slate-400" />
        </div>
        <button class="lg:hidden p-2 hover:bg-white/5 rounded-full transition-colors">
          <Menu class="w-5 h-5 text-slate-400" />
        </button>
      </div>
    </div>
  </nav>
</template>
