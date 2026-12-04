<script setup lang="ts">
import type { ColorMode } from '~/composables/settings'

const colorMode = useColorMode()

function setColorMode(mode: ColorMode) {
  colorMode.preference = mode
}

const modes = [
  {
    icon: 'i-ri-moon-line',
    label: 'settings.interface.dark_mode',
    mode: 'dark',
  },
  {
    icon: 'i-ri-contrast-2-line',
    label: 'settings.interface.dim_mode',
    mode: 'dim',
  },
  {
    icon: 'i-ri-sun-line',
    label: 'settings.interface.light_mode',
    mode: 'light',
  },
  {
    icon: 'i-ri-computer-line',
    label: 'settings.interface.system_mode',
    mode: 'system',
  },
] as const
</script>

<template>
  <section space-y-2>
    <h2 id="interface-cm" font-medium>
      {{ $t('settings.interface.color_mode') }}
    </h2>
    <div flex="~ gap3 wrap" w-full role="group" aria-labelledby="interface-cm">
      <button
        v-for="{ icon, label, mode } in modes"
        :key="mode"
        type="button"
        btn-text flex-1 flex="~ gap-1.5 center" p3 border="~ rounded" ws-nowrap transition-100
        :aria-pressed="colorMode.preference === mode ? 'true' : 'false'"
        :class="colorMode.preference === mode ? 'pointer-events-none border-primary bg-primary-fade' : 'border-base bg-base filter-saturate-0 hover:bg-active'"
        @click="setColorMode(mode)"
      >
        <span :class="`${icon}`" />
        {{ $t(label) }}
      </button>
    </div>
  </section>
</template>
