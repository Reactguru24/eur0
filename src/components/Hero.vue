<script setup lang="ts">
import { TrendingUp, ShieldCheck, Zap } from 'lucide-react';
</script>

<template>
  <section class="relative min-h-screen flex items-center pt-20 overflow-hidden">
    <!-- Background Elements -->
    <div class="absolute inset-0 z-0">
      <div 
        v-parallax="0.1"
        class="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" 
      />
      <div 
        v-parallax="-0.1"
        class="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-[120px] animate-pulse" 
      />
      <div 
        v-parallax="0.05"
        class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" 
      />
    </div>

    <div class="container mx-auto px-6 md:px-12 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
      <div
        class="transition-all duration-1000 transform"
      >
        <div 
          class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6"
        >
          <TrendingUp class="w-4 h-4 text-blue-500" />
          <span class="text-xs font-bold uppercase tracking-widest text-slate-300">Pioneers in Virtual Sports</span>
        </div>
        
        <h1 class="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85] mb-6 uppercase">
          The Ultimate <br />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-400 to-white">
            Game Provider
          </span>
        </h1>
        
        <p class="text-lg text-slate-400 max-w-lg mb-8 leading-relaxed">
          EuroVirtuals delivers cutting-edge software for an unmatched gaming experience. 
          Seamless API integration for global operators.
        </p>

        <div class="flex flex-wrap gap-4">
          <router-link 
            to="/contact"
            class="px-8 py-4 bg-blue-600 text-white font-black uppercase tracking-widest rounded-xl transition-all flex items-center gap-2 hover:scale-105 shadow-lg shadow-blue-600/20"
          >
            <Zap class="w-5 h-5 fill-current" />
            Get API Access
          </router-link>
          <router-link 
            to="/games"
            class="px-8 py-4 bg-white/5 text-white font-black uppercase tracking-widest rounded-xl transition-all border border-white/10 flex items-center gap-2 hover:bg-white/10"
          >
            View Catalog
          </router-link>
        </div>

        <div 
          class="mt-12 flex items-center gap-8"
        >
          <div class="flex items-center gap-2">
            <ShieldCheck class="w-5 h-5 text-blue-500" />
            <span class="text-xs font-bold text-slate-500 uppercase tracking-widest">Global Compliance</span>
          </div>
          <div class="flex items-center gap-2">
            <TrendingUp class="w-5 h-5 text-blue-400" />
            <span class="text-xs font-bold text-slate-500 uppercase tracking-widest">99.9% Uptime</span>
          </div>
        </div>
      </div>

      <div
        class="relative hidden lg:block perspective-1000"
      >
        <div 
          class="relative z-10 rounded-3xl overflow-hidden border border-white/10 shadow-2xl transition-all duration-500 group hover:rotate-y-[-10deg] hover:rotate-x-[5deg]"
        >
          <img 
            src="https://picsum.photos/seed/agency/800/1000" 
            alt="Gaming Agency" 
            class="w-full h-auto scale-110 group-hover:scale-100 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
          <div class="absolute bottom-8 left-8">
            <div class="text-xs font-bold text-blue-500 uppercase tracking-widest mb-2">Partner Dashboard</div>
            <div class="text-3xl font-black uppercase tracking-tighter">Real-time Performance</div>
          </div>
        </div>
        
        <!-- Floating Elements -->
        <div 
          v-parallax="0.15"
          class="absolute -top-10 -right-10 glass p-6 rounded-2xl border border-white/10 z-20 shadow-2xl animate-bounce"
          style="animation-duration: 5s"
        >
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center">
              <TrendingUp class="w-8 h-8 text-blue-500" />
            </div>
            <div>
              <div class="text-[10px] font-bold text-slate-500 uppercase">Active Operators</div>
              <div class="text-xl font-black text-white">450+</div>
            </div>
          </div>
        </div>

        <div 
          v-parallax="-0.15"
          class="absolute -bottom-10 -left-10 glass p-6 rounded-2xl border border-white/10 z-20 shadow-2xl animate-bounce"
          style="animation-duration: 6s; animation-delay: 1s"
        >
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-blue-400/20 rounded-xl flex items-center justify-center">
              <ShieldCheck class="w-8 h-8 text-blue-400" />
            </div>
            <div>
              <div class="text-[10px] font-bold text-slate-500 uppercase">Daily Transactions</div>
              <div class="text-xl font-black text-white">2.5M+</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
