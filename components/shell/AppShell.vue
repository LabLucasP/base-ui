<script setup lang="ts">
// Moldura de toda app: rail + conteúdo + avisos + confirmação. O perfil de cor é o atributo data-perfil no <html>.
import { onMounted, type Component } from 'vue'
import AppRail from './AppRail.vue'
import type { NavItem } from '../types'
import ToastHost from '../actions/ToastHost.vue'
import ConfirmDialog from '../actions/ConfirmDialog.vue'
const props = withDefaults(defineProps<{
  appName: string; profile: 'rastreamento' | 'entretenimento' | 'arquivos' | 'assistente' | 'sistema'
  nav: NavItem[]; appIcon?: Component; link?: string | Component; railOpenByDefault?: boolean; hubUrl?: string
}>(), { railOpenByDefault: false })
onMounted(() => { document.documentElement.dataset.perfil = props.profile })
</script>

<template>
  <div class="hl-shell">
    <AppRail :items="nav" :app-name="appName" :app-icon="appIcon" :link="link" :default-open="railOpenByDefault" :hub-url="hubUrl" />
    <div class="hl-shell-main">
      <slot name="topbar" />
      <main class="hl-shell-content"><slot /></main>
    </div>
    <ToastHost />
    <ConfirmDialog />
  </div>
</template>

