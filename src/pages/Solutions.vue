<script setup lang="ts">
import { Zap, ShieldCheck, TrendingUp, Globe, Cpu, Database } from 'lucide-react';

const solutions = [
  {
    title: 'API Integration',
    description: 'A single, robust API to access our entire game portfolio with 99.9% uptime.',
    icon: Zap,
    color: 'text-blue-500'
  },
  {
    title: 'White Label',
    description: 'Turnkey solutions to launch your own betting brand in record time.',
    icon: ShieldCheck,
    color: 'text-blue-400'
  },
  {
    title: 'Real-time Analytics',
    description: 'Deep insights into player behavior and game performance to optimize your revenue.',
    icon: TrendingUp,
    color: 'text-white'
  },
  {
    title: 'Global Compliance',
    description: 'Certified RNG and licensed software meeting international regulatory standards.',
    icon: Globe,
    color: 'text-emerald-400'
  },
  {
    title: 'Custom Development',
    description: 'Bespoke game development tailored to your specific market needs.',
    icon: Cpu,
    color: 'text-blue-600'
  },
  {
    title: 'Scalable Infrastructure',
    description: 'Cloud-native architecture designed to handle millions of concurrent players.',
    icon: Database,
    color: 'text-blue-400'
  }
];
</script>

<template>
  <div class="pt-24 min-h-screen bg-slate-950 pb-20">
    <div class="container mx-auto px-6 md:px-12 pt-12">
      <h1 class="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">
        Our <span class="text-blue-500">Solutions</span>
      </h1>
      <p class="text-xl text-slate-400 max-w-2xl mb-16">
        Comprehensive technical and business solutions for modern betting operators.
      </p>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="(s, i) in solutions"
          :key="i"
          class="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-colors group"
        >
          <div class="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <component :is="s.icon" :class="['w-8 h-8', s.color]" />
          </div>
          <h3 class="text-2xl font-black uppercase tracking-tight mb-4">{{s.title}}</h3>
          <p class="text-slate-400 leading-relaxed">{{s.description}}</p>
        </div>
      </div>
    </div>
  </div>
</template>
