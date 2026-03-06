<script setup lang="ts">
import { Play, Zap } from 'lucide-react';
import { GAMES_DATA } from '../../constants';

const featuredGames = GAMES_DATA.slice(0, 8);
</script>

<template>
  <section class="py-24 container mx-auto px-6 md:px-12">
    <div class="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
      <div>
        <h2 class="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">
          Featured <span class="text-blue-500">Titles</span>
        </h2>
        <p class="text-slate-400 font-medium max-w-md">
          Explore our most popular high-performance games, optimized for maximum player retention.
        </p>
      </div>
      <router-link 
        to="/games" 
        class="group flex items-center gap-2 text-sm font-black uppercase tracking-widest text-blue-500 hover:text-white transition-colors"
      >
        View All Games
        <Zap class="w-4 h-4 group-hover:fill-current transition-all" />
      </router-link>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      <div 
        v-for="(game, i) in featuredGames" 
        :key="game.id"
        class="group relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 bg-slate-900 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-600/20"
      >
        <img 
          v-parallax="0.05"
          :src="game.thumbnail" 
          :alt="game.game_name" 
          class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
        
        <div class="absolute inset-0 p-6 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
          <div class="flex items-center gap-2 mb-2">
            <span class="px-2 py-0.5 rounded-md bg-blue-600 text-[10px] font-black uppercase tracking-widest text-white">
              {{game.category}}
            </span>
            <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Live</span>
          </div>
          <h3 class="text-xl font-black uppercase tracking-tight mb-4">{{game.game_name}}</h3>
          
          <div class="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
            <router-link 
              :to="`/game/${game.id}`"
              class="flex-1 py-3 bg-white text-slate-950 text-center text-xs font-black uppercase tracking-widest rounded-xl hover:bg-blue-500 hover:text-white transition-all"
            >
              Details
            </router-link>
            <button class="w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center hover:bg-white/20 transition-all">
              <Play class="w-5 h-5 fill-current" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
