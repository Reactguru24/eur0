<script setup lang="ts">
import { Handshake, Globe } from 'lucide-react';

const partners = [
  { name: 'BetWay', logo: 'https://picsum.photos/seed/betway/200/100' },
  { name: '888Casino', logo: 'https://picsum.photos/seed/888/200/100' },
  { name: 'Stake', logo: 'https://picsum.photos/seed/stake/200/100' },
  { name: 'Roobet', logo: 'https://picsum.photos/seed/roobet/200/100' },
  { name: 'BC.Game', logo: 'https://picsum.photos/seed/bcgame/200/100' },
  { name: 'Cloudbet', logo: 'https://picsum.photos/seed/cloudbet/200/100' },
  { name: 'Bet365', logo: 'https://picsum.photos/seed/bet365/200/100' },
  { name: 'William Hill', logo: 'https://picsum.photos/seed/williamhill/200/100' },
];
</script>

<template>
  <div class="pt-24 min-h-screen bg-slate-950 pb-20">
    <div class="container mx-auto px-6 md:px-12 pt-12">
      <h1 class="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">
        Our <span class="text-blue-500">Partners</span>
      </h1>
      <p class="text-xl text-slate-400 max-w-2xl mb-16">
        We collaborate with the world's leading operators to deliver exceptional gaming experiences.
      </p>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
        <div
          v-for="(p, i) in partners"
          :key="i"
          class="aspect-video rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center p-8 grayscale hover:grayscale-0 hover:bg-white/10 transition-all cursor-pointer"
        >
          <img :src="p.logo" :alt="p.name" class="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
        </div>
      </div>

      <div class="grid md:grid-cols-2 gap-12">
        <div class="p-12 rounded-[40px] bg-gradient-to-br from-blue-600/20 to-transparent border border-white/10">
          <Handshake class="w-12 h-12 text-blue-500 mb-6" />
          <h3 class="text-3xl font-black uppercase tracking-tighter mb-4">Become a Partner</h3>
          <p class="text-slate-400 mb-8 leading-relaxed">
            Join our network of successful operators and gain access to our premium game suite and dedicated support.
          </p>
          <router-link to="/contact" class="inline-block px-8 py-4 bg-blue-600 text-white font-black uppercase tracking-widest rounded-xl">
            Apply Now
          </router-link>
        </div>
        <div class="p-12 rounded-[40px] bg-gradient-to-br from-blue-400/20 to-transparent border border-white/10">
          <Globe class="w-12 h-12 text-blue-400 mb-6" />
          <h3 class="text-3xl font-black uppercase tracking-tighter mb-4">Global Reach</h3>
          <p class="text-slate-400 mb-8 leading-relaxed">
            Our games are deployed in over 50 countries, supporting multiple languages and local currencies.
          </p>
          <router-link to="/contact" class="inline-block px-8 py-4 bg-blue-400 text-slate-950 font-black uppercase tracking-widest rounded-xl">
            Market Insights
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>
