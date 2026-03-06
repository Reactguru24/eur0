<script setup lang="ts">
import { Award, Users, Target, Rocket } from 'lucide-react';

const stats = [
  { label: 'Founded', value: '2018', icon: Award },
  { label: 'Team Members', value: '150+', icon: Users },
  { label: 'Games Delivered', value: '500M+', icon: Rocket },
];
</script>

<template>
  <div class="pt-24 min-h-screen bg-slate-950 pb-20">
    <div class="container mx-auto px-6 md:px-12 pt-12">
      <h1 class="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">
        About <span class="text-blue-500">EuroVirtuals</span>
      </h1>
      <p class="text-xl text-slate-400 max-w-2xl mb-16">
        Pioneers in the virtual sports betting industry, crafting cutting-edge software that provides an unmatched gaming experience globally.
      </p>

      <div class="grid lg:grid-cols-2 gap-16 items-center mb-24">
        <div class="relative rounded-[40px] overflow-hidden border border-white/10 aspect-video">
          <img 
            src="https://picsum.photos/seed/team/1200/800" 
            alt="Our Team" 
            class="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        </div>
        <div>
          <h2 class="text-4xl font-black uppercase tracking-tighter mb-6">Our Vision</h2>
          <p class="text-lg text-slate-400 leading-relaxed mb-8">
            At EuroVirtuals, we believe in the power of innovation to transform the betting landscape. 
            Our team of experts is dedicated to creating immersive, fair, and highly engaging virtual sports and casino games.
          </p>
          <div class="grid grid-cols-2 gap-6">
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-xl bg-blue-600/10 flex items-center justify-center">
                <Target class="w-6 h-6 text-blue-500" />
              </div>
              <span class="text-sm font-black uppercase tracking-widest">Precision</span>
            </div>
            <div class="flex items-center gap-4">
              <div class="w-12 h-12 rounded-xl bg-blue-400/10 flex items-center justify-center">
                <Rocket class="w-6 h-6 text-blue-400" />
              </div>
              <span class="text-sm font-black uppercase tracking-widest">Innovation</span>
            </div>
          </div>
        </div>
      </div>

      <div class="grid md:grid-cols-3 gap-8">
        <div v-for="(stat, i) in stats" :key="i" class="p-12 rounded-[40px] bg-white/5 border border-white/10 text-center">
          <component :is="stat.icon" class="w-12 h-12 text-blue-500 mx-auto mb-6" />
          <div class="text-4xl font-black mb-2">{{stat.value}}</div>
          <div class="text-xs font-bold text-slate-500 uppercase tracking-widest">{{stat.label}}</div>
        </div>
      </div>
    </div>
  </div>
</template>
