<script setup lang="ts">
import { ref } from 'vue';
import { Mail, Phone, MapPin, Send, Zap } from 'lucide-react';

const formState = ref({
  name: '',
  email: '',
  company: '',
  message: '',
  interest: 'API Integration'
});

const handleSubmit = () => {
  // In a real app, this would send data to a server
  alert('Thank you for reaching out! Our team will contact you shortly.');
};

const contactItems = [
  { icon: Mail, label: 'Email Us', value: 'partnership@eurovirtuals.com', color: 'text-blue-500' },
  { icon: Phone, label: 'Call Us', value: '+44 20 7946 0123', color: 'text-blue-400' },
  { icon: MapPin, label: 'Visit Us', value: '123 Tech Plaza, London, UK', color: 'text-white' },
];
</script>

<template>
  <div class="pt-24 min-h-screen bg-slate-950 pb-20">
    <div class="container mx-auto px-6 md:px-12 pt-12">
      <div class="grid lg:grid-cols-2 gap-16 items-start">
        <div
          class="transition-all duration-1000 transform"
        >
          <h1 class="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
            Get in <span class="text-blue-500">Touch</span>
          </h1>
          <p class="text-xl text-slate-400 max-w-lg mb-12 leading-relaxed">
            Ready to elevate your gaming platform? Our team of experts is here to help you integrate our world-class virtual sports suite.
          </p>

          <div class="space-y-8">
            <div v-for="(item, i) in contactItems" :key="i" class="flex items-center gap-6 group cursor-pointer">
              <div class="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-blue-500/50 transition-colors">
                <component :is="item.icon" :class="['w-6 h-6', item.color]" />
              </div>
              <div>
                <div class="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">{{item.label}}</div>
                <div class="text-lg font-bold text-white tracking-tight">{{item.value}}</div>
              </div>
            </div>
          </div>

          <div class="mt-16 p-8 rounded-3xl bg-blue-600/5 border border-blue-600/10">
            <div class="flex items-center gap-4 mb-4">
              <Zap class="w-6 h-6 text-blue-500" />
              <h3 class="text-lg font-black uppercase tracking-tight">Fast Integration</h3>
            </div>
            <p class="text-sm text-slate-400 leading-relaxed">
              Our technical support team is available 24/7 to assist with API documentation and integration queries. Average response time: &lt; 2 hours.
            </p>
          </div>
        </div>

        <div
          class="p-8 md:p-12 rounded-[40px] bg-white/5 border border-white/10 backdrop-blur-sm relative overflow-hidden transition-all duration-1000 transform"
        >
          <div class="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px] -mr-32 -mt-32" />
          
          <form @submit.prevent="handleSubmit" class="relative z-10 space-y-6">
            <div class="grid md:grid-cols-2 gap-6">
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Full Name</label>
                <input 
                  v-model="formState.name"
                  type="text" 
                  required
                  class="w-full px-6 py-4 bg-slate-900 border border-white/10 rounded-2xl focus:border-blue-500 outline-none transition-colors text-white font-bold"
                  placeholder="John Doe"
                />
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Email Address</label>
                <input 
                  v-model="formState.email"
                  type="email" 
                  required
                  class="w-full px-6 py-4 bg-slate-900 border border-white/10 rounded-2xl focus:border-blue-500 outline-none transition-colors text-white font-bold"
                  placeholder="john@company.com"
                />
              </div>
            </div>

            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Company Name</label>
              <input 
                v-model="formState.company"
                type="text" 
                class="w-full px-6 py-4 bg-slate-900 border border-white/10 rounded-2xl focus:border-blue-500 outline-none transition-colors text-white font-bold"
                placeholder="EuroBet Ltd"
              />
            </div>

            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Interested In</label>
              <select 
                v-model="formState.interest"
                class="w-full px-6 py-4 bg-slate-900 border border-white/10 rounded-2xl focus:border-blue-500 outline-none transition-colors text-white font-bold appearance-none"
              >
                <option>API Integration</option>
                <option>White Label Solution</option>
                <option>Custom Game Development</option>
                <option>Partnership Inquiry</option>
              </select>
            </div>

            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Message</label>
              <textarea 
                v-model="formState.message"
                rows={4}
                class="w-full px-6 py-4 bg-slate-900 border border-white/10 rounded-2xl focus:border-blue-500 outline-none transition-colors text-white font-bold resize-none"
                placeholder="Tell us about your project..."
              />
            </div>

            <button 
              type="submit"
              class="w-full py-5 bg-blue-600 text-white font-black uppercase tracking-widest rounded-2xl hover:bg-blue-500 transition-all flex items-center justify-center gap-3 shadow-xl shadow-blue-600/20"
            >
              <Send class="w-5 h-5" />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>
