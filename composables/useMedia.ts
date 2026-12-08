import { reactive } from 'vue'

/** Item do widget `media` (§7.5). Mesmo formato de /api/player/library do midia. */
export interface MediaItem {
  id: string; title: string; subtitle?: string; cover?: string; duration_s?: number
  src: string; mime?: string; chapters?: { start_s: number; title: string }[]; link?: string
}

/**
 * Um player só por página (no hub, vive no shell): o widget é apenas o controle,
 * então a música continua ao trocar de painel. Media Session leva os controles à tela de bloqueio.
 */
export const media = reactive({ current: null as MediaItem | null, playing: false, time: 0, duration: 0 })
let audio: HTMLAudioElement | null = null

function element(): HTMLAudioElement {
  if (audio) return audio
  audio = new Audio()
  audio.preload = 'metadata'
  audio.addEventListener('timeupdate', () => { media.time = audio!.currentTime })
  audio.addEventListener('durationchange', () => { media.duration = audio!.duration })
  audio.addEventListener('play', () => { media.playing = true })
  audio.addEventListener('pause', () => { media.playing = false })
  return audio
}

export async function playMedia(item: MediaItem, at = 0) {
  const a = element()
  if (media.current?.id !== item.id) { a.src = item.src; media.current = item; media.time = at }
  if (at) a.currentTime = at
  await a.play()
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({ title: item.title, artist: item.subtitle ?? '', artwork: item.cover ? [{ src: item.cover }] : [] })
    navigator.mediaSession.setActionHandler('play', () => { void a.play() })
    navigator.mediaSession.setActionHandler('pause', () => a.pause())
  }
}
export function toggleMedia() { const a = element(); if (a.paused) void a.play(); else a.pause() }
export function seekMedia(seconds: number) { element().currentTime = seconds }
export const useMedia = () => ({ media, playMedia, toggleMedia, seekMedia })
