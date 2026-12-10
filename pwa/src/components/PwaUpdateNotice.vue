<template>
  <f7-block v-if="state.needRefresh && !state.updateDismissed" strong class="pwa-update-notice" role="region" aria-label="Atualização do aplicativo" :aria-busy="state.busy">
    <div class="app-content">
      <div role="status" aria-live="polite">
        <p><strong>Nova versão disponível.</strong> Você escolhe quando atualizar.</p>
        <p v-if="state.message" class="app-note">{{ state.message }}</p>
      </div>
      <div class="app-actions">
        <f7-button type="button" fill preloader :loading="state.busy" :disabled="state.busy" :aria-disabled="state.busy" :tabindex="state.busy ? -1 : 0" @click="pwa.applyUpdate">Atualizar agora</f7-button>
        <f7-button type="button" outline :disabled="state.busy" :aria-disabled="state.busy" :tabindex="state.busy ? -1 : 0" @click="pwa.dismissUpdate">Depois</f7-button>
      </div>
    </div>
  </f7-block>
</template>
<script setup>
import { f7Block, f7Button } from 'framework7-vue';
import { pwa, pwaState as state } from '../pwa/index.js';
</script>
