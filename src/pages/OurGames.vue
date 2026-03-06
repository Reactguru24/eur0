<script setup lang="ts">
import GameGrid from '../components/GameGrid.vue';
</script>

<template>
  <div class="pt-24 min-h-screen bg-slate-950">
    <div class="container mx-auto px-6 md:px-12 pt-12">
      <h1 class="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">
        Our <span class="text-blue-500">Games</span>
      </h1>
      <p class="text-xl text-slate-400 max-w-2xl mb-12">
        Explore our complete catalog of high-performance virtual sports, crash games, and casino classics.
      </p>
    </div>
    <GameGrid />
  </div>
</template>
