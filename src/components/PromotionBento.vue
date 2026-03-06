<script setup lang="ts">
import { Zap, Crown, ShieldCheck, TrendingUp } from 'lucide-react';
</script>

<template>
  <section class="py-24 container mx-auto px-6 md:px-12">
    <div class="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-[800px] md:h-[600px]">
      <!-- Main Service -->
      <div 
        class="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden group cursor-pointer border border-white/10 transition-transform hover:scale-[0.98]"
      >
        <img 
          v-parallax="0.1"
          src="https://picsum.photos/seed/api/1200/1200" 
          alt="API Integration" 
          class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div class="absolute inset-0 bg-gradient-to-br from-blue-600/80 via-transparent to-black/80" />
        <div class="absolute inset-0 p-12 flex flex-col justify-between">
          <div class="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20">
            <Zap class="w-8 h-8 text-white" />
          </div>
          <div>
            <h3 class="text-5xl font-black uppercase tracking-tighter mb-4 leading-none">
              Seamless <br />
              <span class="text-blue-400">Integration</span>
            </h3>
            <p class="text-xl font-bold text-white/80 mb-6">One API. 90+ Games. Infinite Possibilities.</p>
            <router-link 
              to="/contact"
              class="inline-block px-8 py-4 bg-white text-slate-950 font-black uppercase tracking-widest rounded-xl transition-all hover:px-10"
            >
              Get API Access
            </router-link>
          </div>
        </div>
      </div>

      <!-- White Label -->
      <div 
        class="md:col-span-2 relative rounded-3xl overflow-hidden group cursor-pointer border border-white/10 bg-slate-900 transition-transform hover:scale-[0.98]"
      >
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-600/20 via-transparent to-transparent" />
        <div class="absolute inset-0 p-8 flex items-center justify-between">
          <div class="max-w-[60%]">
            <div class="flex items-center gap-2 text-blue-500 mb-2">
              <Crown class="w-4 h-4 fill-current" />
              <span class="text-xs font-black uppercase tracking-widest">Premium Service</span>
            </div>
            <h3 class="text-3xl font-black uppercase tracking-tighter mb-2">White Label</h3>
            <p class="text-sm text-slate-400 font-medium">Launch your own brand in weeks with our fully managed turnkey solutions.</p>
          </div>
          <div class="w-24 h-24 bg-blue-600/10 rounded-full flex items-center justify-center border border-blue-600/20 group-hover:rotate-12 transition-transform">
            <ShieldCheck class="w-12 h-12 text-blue-500" />
          </div>
        </div>
      </div>

      <!-- Analytics -->
      <div 
        class="relative rounded-3xl overflow-hidden group cursor-pointer border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 transition-transform hover:scale-[0.98]"
      >
        <div class="absolute inset-0 p-8 flex flex-col justify-between">
          <TrendingUp class="w-10 h-10 text-blue-400" />
          <div>
            <h3 class="text-xl font-black uppercase tracking-tighter mb-1">Analytics</h3>
            <p class="text-xs text-slate-500 font-bold uppercase tracking-widest">Real-time player data</p>
          </div>
        </div>
      </div>

      <!-- Support -->
      <div 
        class="relative rounded-3xl overflow-hidden group cursor-pointer border border-white/10 bg-blue-600/10 transition-transform hover:scale-[0.98]"
      >
        <div class="absolute inset-0 p-8 flex flex-col justify-between">
          <div class="text-4xl font-black text-blue-500">24/7</div>
          <div>
            <h3 class="text-xl font-black uppercase tracking-tighter mb-1">Support</h3>
            <p class="text-xs text-slate-500 font-bold uppercase tracking-widest">Dedicated account managers</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
