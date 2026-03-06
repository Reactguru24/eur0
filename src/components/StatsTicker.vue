<script setup lang="ts">
const MOCK_INTEGRATIONS = [
  { id: '1', partner: 'BetWay', game: 'Virtual League', status: 'Live', time: '2m ago' },
  { id: '2', partner: '888Casino', game: 'Aviator', status: 'Integrated', time: '5m ago' },
  { id: '3', partner: 'Stake', game: 'Sky Control', status: 'Live', time: '8m ago' },
  { id: '4', partner: 'Roobet', game: 'Crash Kick', status: 'Live', time: '12m ago' },
  { id: '5', partner: 'BC.Game', game: 'Royal Roulette', status: 'Integrated', time: '15m ago' },
  { id: '6', partner: 'Cloudbet', game: 'Aquatic', status: 'Live', time: '18m ago' },
];

const items = [...MOCK_INTEGRATIONS, ...MOCK_INTEGRATIONS];
</script>

<template>
  <div class="bg-slate-900/50 border-y border-white/5 py-4 overflow-hidden relative">
    <div class="flex animate-marquee whitespace-nowrap">
      <div v-for="(item, idx) in items" :key="`${item.id}-${idx}`" class="flex items-center gap-4 px-8 border-r border-white/5">
        <div class="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-blue-500">
          {{item.partner.substring(0, 2).toUpperCase()}}
        </div>
        <div>
          <span class="text-xs font-bold text-slate-300">{{item.partner}}</span>
          <span class="text-[10px] text-slate-500 mx-2 uppercase">deployed</span>
          <span class="text-xs font-black text-blue-400">{{item.game}}</span>
          <span class="text-[10px] text-blue-500 ml-2 uppercase font-black tracking-widest">{{item.status}}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.animate-marquee {
  animation: marquee 30s linear infinite;
}
</style>
