<script setup lang="ts">
// Faixa de alertas da home (§5.3): some quando vazia; cada alerta tem tom (com ícone, nunca só cor) e link opcional.
import { icons } from '../../icons/icon-map'
import type { AlertItem } from '../types'
defineProps<{ items: AlertItem[]; link?: string | object }>()
const isExternal = (to: string) => /^[a-z]+:\/\//i.test(to)
</script>

<template>
  <ul v-if="items.length" class="hl-alerts" aria-label="Precisam de atenção">
    <li v-for="a in items" :key="a.id" :class="a.tone">
      <component :is="a.tone === 'info' ? icons.help : icons.notifications" :size="15" aria-hidden="true" />
      <component :is="a.to && link && !isExternal(a.to) ? link : 'a'" v-if="a.to" v-bind="a.to && link && !isExternal(a.to) ? { to: a.to } : { href: a.to }">{{ a.text }}</component>
      <span v-else>{{ a.text }}</span>
    </li>
  </ul>
</template>
