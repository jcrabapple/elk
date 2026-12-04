import { THEME_COLORS } from '~/constants'

export default defineNuxtPlugin(() => {
  const colorMode = useColorMode()
  useHead({
    meta: [{
      id: 'theme-color',
      name: 'theme-color',
      content: () => {
        if (colorMode.value === 'dark')
          return THEME_COLORS.themeDark
        if (colorMode.value === 'dim')
          return THEME_COLORS.themeDim
        return THEME_COLORS.themeLight
      },
    }],
  })
})
