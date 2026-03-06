<script setup lang="ts">
import { computed, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { GAMES_DATA } from '../../constants';
import { Play, ArrowLeft, ShieldCheck, Zap, TrendingUp, ExternalLink, Info, Share2, Heart } from 'lucide-react';

const route = useRoute();
const router = useRouter();

const game = computed(() => 
  GAMES_DATA.find(g => g.id.toString() === route.params.id)
);

const relatedGames = computed(() => 
  GAMES_DATA.filter(g => g.category === game.value?.category && g.id !== game.value?.id).slice(0, 4)
);

const scrollToTop = () => {
  window.scrollTo(0, 0);
};

onMounted(scrollToTop);
watch(() => route.params.id, scrollToTop);

const technicalStats = [
  { label: 'RTP', value: '96.5%' },
  { label: 'Volatility', value: 'High' },
  { label: 'Max Win', value: 'x5000' },
  { label: 'Release Date', value: '2024' },
  { label: 'Mobile Ready', value: 'Yes' },
  { label: 'Currencies', value: 'Multi' },
];

const integrationFeatures = [
  { icon: Zap, text: 'Single API Integration' },
  { icon: ShieldCheck, text: 'Certified RNG' },
  { icon: TrendingUp, text: 'Real-time Analytics' },
];
</script>

<template>
  <div v-if="game" class="min-h-screen bg-slate-950 pt-24 pb-20">
    <!-- Hero Section for Game -->
    <section class="relative h-[60vh] md:h-[70vh] overflow-hidden">
      <div class="absolute inset-0">
        <img 
          :src="game.thumbnail" 
          :alt="game.game_name" 
          class="w-full h-full object-cover blur-2xl opacity-30 scale-110"
          referrerPolicy="no-referrer"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
      </div>

      <div class="container mx-auto px-6 md:px-12 h-full flex flex-col justify-end pb-12 relative z-10">
        <button
          @click="router.back()"
          class="absolute top-0 left-6 md:left-12 flex items-center gap-2 text-slate-400 hover:text-white transition-colors group"
        >
          <ArrowLeft class="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span class="text-xs font-black uppercase tracking-widest">Back to Portfolio</span>
        </button>

        <div class="grid lg:grid-cols-2 gap-12 items-end">
          <div
            class="transition-all duration-1000 transform"
          >
            <div class="flex items-center gap-3 mb-6">
              <span class="px-3 py-1 bg-blue-600/20 border border-blue-600/30 rounded-md text-[10px] font-black text-blue-500 uppercase tracking-widest">
                {{game.category}}
              </span>
              <span class="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Partner ID: {{game.partner_id}}
              </span>
            </div>
            <h1 class="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 leading-none">
              {{game.game_name}}
            </h1>
            <p class="text-lg text-slate-400 max-w-xl mb-8 leading-relaxed">
              Experience the next level of {{game.category?.toLowerCase()}} gaming. 
              Our {{game.game_name}} solution offers seamless integration, 
              high-fidelity graphics, and provably fair mechanics for your platform.
            </p>
            
            <div class="flex flex-wrap gap-4">
              <a 
                v-if="game.live_url"
                :href="game.live_url"
                target="_blank"
                rel="noopener noreferrer"
                class="px-10 py-5 bg-white text-slate-950 font-black uppercase tracking-widest rounded-2xl flex items-center gap-3 shadow-2xl shadow-white/10 hover:scale-105 transition-transform"
              >
                <Play class="w-6 h-6 fill-current" />
                Launch Game
              </a>
              <a 
                href="https://www.dev.betkraft.co.uk/#/home"
                target="_blank"
                rel="noopener noreferrer"
                class="px-10 py-5 bg-blue-600 text-white font-black uppercase tracking-widest rounded-2xl flex items-center gap-3 shadow-2xl shadow-blue-600/20 hover:scale-105 transition-transform"
              >
                <ExternalLink class="w-6 h-6" />
                Integration Docs
              </a>
            </div>
          </div>

          <div
            class="hidden lg:block transition-all duration-1000 transform"
          >
            <div class="relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl group">
              <img 
                :src="game.thumbnail" 
                :alt="game.game_name" 
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div class="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
              <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                 <div class="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl">
                   <Play class="w-8 h-8 text-slate-950 fill-current ml-1" />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Game Stats & Info -->
    <section class="py-20 container mx-auto px-6 md:px-12">
      <div class="grid md:grid-cols-3 gap-8">
        <div class="md:col-span-2 space-y-12">
          <div>
            <h3 class="text-2xl font-black uppercase tracking-tight mb-6 flex items-center gap-3">
              <Info class="w-6 h-6 text-blue-500" />
              Technical Specifications
            </h3>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div v-for="(stat, i) in technicalStats" :key="i" class="p-6 rounded-2xl bg-white/5 border border-white/10">
                <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{{stat.label}}</div>
                <div class="text-xl font-black text-white">{{stat.value}}</div>
              </div>
            </div>
          </div>

          <div>
            <h3 class="text-2xl font-black uppercase tracking-tight mb-6">About the Game</h3>
            <p class="text-slate-400 leading-relaxed text-lg">
              {{game.game_name}} is a state-of-the-art gaming solution designed to maximize player engagement and retention. 
              Built on our proprietary engine, it offers ultra-low latency performance and cross-platform compatibility. 
              The game features dynamic bonus rounds, high-resolution assets, and a fully customizable UI to match your brand's aesthetic.
            </p>
          </div>
        </div>

        <div class="space-y-8">
          <div class="p-8 rounded-3xl bg-slate-900 border border-white/10 shadow-2xl">
            <h4 class="text-lg font-black uppercase tracking-tight mb-6">Integration Ready</h4>
            <ul class="space-y-4 mb-8">
              <li v-for="(item, i) in integrationFeatures" :key="i" class="flex items-center gap-3 text-sm text-slate-300 font-medium">
                <component :is="item.icon" class="w-5 h-5 text-blue-500" />
                {{item.text}}
              </li>
            </ul>
            <router-link 
              to="/contact"
              class="block w-full py-4 bg-blue-600 text-white text-center font-black uppercase tracking-widest rounded-xl hover:bg-blue-500 transition-colors"
            >
              Request API Key
            </router-link>
          </div>

          <div class="flex gap-4">
            <button class="flex-1 py-4 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center gap-2 text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-colors">
              <Share2 class="w-4 h-4" />
              Share
            </button>
            <button class="flex-1 py-4 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center gap-2 text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-colors">
              <Heart class="w-4 h-4" />
              Favorite
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Related Games -->
    <section class="py-20 border-t border-white/5">
      <div class="container mx-auto px-6 md:px-12">
        <div class="flex items-end justify-between mb-12">
          <div>
            <h2 class="text-3xl font-black uppercase tracking-tighter mb-2">
              Related <span class="text-blue-500">Games</span>
            </h2>
            <p class="text-slate-500 font-medium">More high-performance titles from our catalog</p>
          </div>
          <router-link to="/games" class="text-xs font-black uppercase tracking-widest text-blue-500 hover:text-white transition-colors">
            View All
          </router-link>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <router-link 
            v-for="g in relatedGames"
            :key="g.id" 
            :to="`/game/${g.id}`"
            class="group relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-slate-900 shadow-xl"
          >
            <img 
              :src="g.thumbnail" 
              :alt="g.game_name" 
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
            <div class="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform">
              <div class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{{g.category}}</div>
              <div class="text-sm font-black uppercase tracking-tighter leading-tight">{{g.game_name}}</div>
            </div>
          </router-link>
        </div>
      </div>
    </section>
  </div>
  <div v-else class="min-h-screen flex flex-col items-center justify-center pt-20">
    <h2 class="text-4xl font-black uppercase mb-4">Game Not Found</h2>
    <router-link to="/" class="px-8 py-4 bg-blue-600 rounded-xl font-black uppercase tracking-widest">
      Back to Lobby
    </router-link>
  </div>
</template>
