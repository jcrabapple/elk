<script setup lang="ts">
import { usePreferences } from '~/composables/settings'

const route = useRoute()
const info = useBuildInfo()

const wideLayout = computed(() => route.meta.wideLayout ?? false)

const showUserPicker = logicAnd(
  usePreferences('experimentalUserPicker'),
  () => useUsers().value.length > 1,
)

const isGrayscale = usePreferences('grayscaleMode')
const instance = computed(() => instanceStorage.value[currentServer.value])
</script>

<template>
  <div h-full :data-mode="isHydrated && isGrayscale ? 'grayscale' : ''">
    <main flex w-full mxa lg:max-w-90rem justify-center>
      <aside class="sm:w-18 xl:w-60 2xl:w-64 shrink-0 zen-hide" hidden sm:flex justify-end relative>
        <div sticky top-0 w-full h-100dvh flex="~ col" lt-xl-items-center>
          <slot name="left">
            <div flex="~ col" overflow-y-auto justify-between h-full w-full max-w-full overflow-x-hidden>
              <NavTitle />
              <NavSide command />
              <div flex-auto />
              <div v-if="isHydrated" flex flex-col sticky bottom-0 bg-base border-t border-base>
                <div hidden xl:block>
                  <UserSignInEntry v-if="!currentUser" />
                </div>
                <div v-if="currentUser" px-2.5 py-2.5 w-full>
                  <div hidden xl-block>
                    <UserPicker v-if="showUserPicker" />
                    <div v-else flex="~" items-center justify-between gap-1>
                      <NuxtLink
                        hidden xl:block
                        rounded-3 text-primary text-start w-full min-w-0
                        hover:bg-active cursor-pointer transition-100
                        :to="getAccountRoute(currentUser.account)"
                      >
                        <AccountInfo :account="currentUser.account" md:break-words square />
                      </NuxtLink>
                      <UserDropdown />
                    </div>
                  </div>
                  <div xl:hidden flex justify-center>
                    <UserDropdown />
                  </div>
                </div>
              </div>
            </div>
          </slot>
        </div>
      </aside>
      <div flex-1 min-w-0 min-h-screen :class="isHydrated && wideLayout ? 'w-full' : 'sm:max-w-760px sm:border-x'" border-base>
        <div min-h="[calc(100vh-3.5rem)]" sm:min-h-screen>
          <slot />
        </div>
        <div sticky inset-is-0 inset-ie-0 bottom-0 z-10 bg-base pb="[env(safe-area-inset-bottom)]" transition="padding 20">
          <CommonOfflineChecker v-if="isHydrated" />
          <NavBottom v-if="isHydrated" sm:hidden />
        </div>
      </div>
      <aside v-if="isHydrated && !wideLayout" class="hidden xl:block xl:w-72 2xl:w-80 shrink-0 zen-hide">
        <div sticky top-0 h-100dvh flex="~ col" gap-2 py-3 px-4>
          <slot name="right">
            <SearchWidget mt-1 hidden xl:block />

            <!-- server info -->
            <div v-if="!currentUser && instance" grid gap-3 m3>
              <span text-size-lg text-primary font-bold>{{ instance.title }}</span>
              <img v-if="instance.thumbnail?.url" rounded-3 :src="instance.thumbnail.url" :alt="$t('server.thumbnail_description', [instance.title])">
              <p text-secondary>
                {{ instance.description }}
              </p>
            </div>

            <div flex-auto />
            <PwaPrompt />
            <PwaInstallPrompt />
            <LazyCommonPreviewPrompt v-if="info.env === 'preview'" />
            <NavFooter />
          </slot>
        </div>
      </aside>
    </main>
    <ModalContainer />
  </div>
</template>
