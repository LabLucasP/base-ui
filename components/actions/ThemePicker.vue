<script setup lang="ts">
// Escolha do tema neste aparelho (sistema · claro · escuro), para a tela de ajustes. O menu lateral tem o atalho.
import { useTheme, THEME_LABELS, type ThemeChoice } from '../../composables/useTheme'
import { icons } from '../../icons/icon-map'
const { theme, setTheme } = useTheme()
const options: { id: ThemeChoice; icon: unknown }[] = [{ id: 'sistema', icon: icons.themeSystem }, { id: 'claro', icon: icons.themeLight }, { id: 'escuro', icon: icons.themeDark }]
</script>

<template>
  <div class="hl-segmented" role="radiogroup" aria-label="Tema">
    <button v-for="o in options" :key="o.id" type="button" role="radio" :aria-checked="theme === o.id" :class="{ active: theme === o.id }" @click="setTheme(o.id)">
      <component :is="o.icon" :size="16" aria-hidden="true" />{{ THEME_LABELS[o.id] }}
    </button>
  </div>
</template>
