<script setup lang="ts">
// Widget `media` (D25): capa, faixa atual, tocar/pausar, capítulos. Controla o player único (useMedia).
import { computed } from 'vue'
import { media, playMedia, toggleMedia, seekMedia, type MediaItem } from '../../composables/useMedia'
import { duration } from '../../composables/useFormat'
import { icons } from '../../icons/icon-map'
import IconButton from '../actions/IconButton.vue'
const props = defineProps<{ items: MediaItem[] }>()
const current = computed(() => (media.current && props.items.some((i) => i.id === media.current!.id) ? media.current : props.items[0]))
const isCurrent = (item?: MediaItem) => !!item && media.current?.id === item.id
const chapter = computed(() => {
  const chs = current.value?.chapters ?? []
  let found: { start_s: number; title: string } | undefined
  if (isCurrent(current.value)) for (const c of chs) if (c.start_s <= media.time + 0.5) found = c
  return found
})
function toggle() { if (!current.value) return; if (isCurrent(current.value)) toggleMedia(); else void playMedia(current.value) }
</script>

<template>
  <div v-if="current" class="hl-media" :class="{ 'has-cover': !!current.cover }">
    <img v-if="current.cover" :src="current.cover" alt="" class="cover">
    <div class="info">
      <strong :title="current.title">{{ current.title }}</strong>
      <span class="muted">{{ chapter?.title ?? current.subtitle }}</span>
      <input type="range" min="0" :max="(isCurrent(current) ? media.duration : current.duration_s) || 0" step="1"
        :value="isCurrent(current) ? media.time : 0" :aria-label="`Posição em ${current.title}`" @input="seekMedia(Number(($event.target as HTMLInputElement).value))">
      <span class="muted tabular time">{{ duration(isCurrent(current) ? media.time : 0) }} / {{ duration((isCurrent(current) ? media.duration : current.duration_s) || 0) }}</span>
    </div>
    <IconButton :icon="isCurrent(current) && media.playing ? icons.pause : icons.play" :label="isCurrent(current) && media.playing ? 'Pausar' : 'Tocar'" variant="primary" size="lg" @click="toggle" />
    <ul v-if="items.length > 1" class="queue">
      <li v-for="item in items" :key="item.id"><button type="button" :class="{ on: isCurrent(item) }" @click="playMedia(item)">{{ item.title }}</button></li>
    </ul>
  </div>
</template>

<style>
.hl-media { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--sp-3); align-items: center; }
.hl-media.has-cover { grid-template-columns: 72px minmax(0, 1fr) auto; }
.hl-media .cover { width: 72px; height: 72px; object-fit: cover; border-radius: var(--radius-control); }
.hl-media .info { display: grid; gap: 2px; min-width: 0; }
.hl-media .info strong { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hl-media .info input[type=range] { width: 100%; min-height: auto; padding: 0; accent-color: var(--accent); }
.hl-media .time { font-size: var(--fs-12); }
.hl-media .queue { grid-column: 1 / -1; list-style: none; margin: 0; padding: 0; display: grid; gap: 2px; max-height: 120px; overflow: auto; }
.hl-media .queue button { width: 100%; text-align: left; background: none; border: 0; padding: 4px 6px; border-radius: var(--radius-control); color: var(--text-muted); cursor: pointer; }
.hl-media .queue button:hover, .hl-media .queue button.on { background: var(--surface-2); color: var(--text); }
</style>
