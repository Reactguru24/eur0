<script setup lang="ts">
import Hero from '../components/Hero.vue';
import StatsTicker from '../components/StatsTicker.vue';
import GameGrid from '../components/GameGrid.vue';
import PromotionBento from '../components/PromotionBento.vue';
</script>

<template>
  <div>
    <Hero />
    <div
      class="transition-opacity duration-1000"
    >
      <StatsTicker />
    </div>
    <GameGrid />
    <PromotionBento />
    <section class="py-32 relative overflow-hidden">
      <div class="absolute inset-0 bg-blue-600/5" />
      <div class="container mx-auto px-6 md:px-12 relative z-10 text-center">
        <div
          class="transition-all duration-1000 transform"
        >
          <h2 class="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 leading-none">
            Scale Your <span class="text-blue-500">Business</span>
          </h2>
          <p class="text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-medium">
            Join the network of top-tier operators using EuroVirtuals' high-performance game suite. 
            Ready to integrate?
          </p>
          <router-link 
            to="/contact"
            class="inline-block px-12 py-6 bg-white text-slate-950 font-black uppercase tracking-widest text-lg rounded-2xl transition-all shadow-2xl shadow-white/10 hover:scale-105"
          >
            Contact Sales
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>
