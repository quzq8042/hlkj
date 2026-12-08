<template>
  <header class="app-header" :class="{ scrolled: isScrolled }">
    <div class="header-inner">
      <div class="logo" @click="handleLogoClick">
        <div class="logo-icon">H</div>
        <div class="logo-text-group">
          <span class="logo-cn">汇力科技</span>
          <span class="logo-en">HUILI TECHNOLOGY</span>
        </div>
      </div>
      <nav class="header-nav">
        <router-link v-for="route in navRoutes" :key="route.path" :to="route.path" class="nav-item" active-class="active">
          {{ route.meta.title }}
        </router-link>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const router = useRouter()
const isScrolled = ref(false)

const navRoutes = computed(() => {
  return router.options.routes
    .map((route) => {
      if (route.hidden) return null
      if (route.children && route.children.length > 0) {
        const child = route.children.find((c) => !c.hidden && c.meta && c.meta.title)
        if (child) {
          return { path: route.path, meta: child.meta }
        }
      }
      if (route.meta && route.meta.title) {
        return { path: route.path, meta: route.meta }
      }
      return null
    })
    .filter(Boolean)
})

const handleLogoClick = () => {
  router.push({ path: '/' })
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<style lang="scss" scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  transition: all 0.35s ease;
  border-bottom: 1px solid transparent;

  &.scrolled {
    background: rgba(255, 255, 255, 0.95);
    border-bottom-color: rgba(0, 0, 0, 0.06);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  }
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1280px;
  margin: 0 auto;
  height: 72px;
  padding: 0 32px;
}

.logo {
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 14px;

  .logo-icon {
    width: 42px;
    height: 42px;
    border-radius: 10px;
    background: linear-gradient(135deg, #0f3460 0%, #16537e 100%);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    font-weight: 700;
    letter-spacing: 0;
    position: relative;

    &::after {
      content: '';
      position: absolute;
      bottom: -4px;
      right: -4px;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: linear-gradient(135deg, #e8c16d 0%, #d4a84b 100%);
    }
  }

  .logo-text-group {
    display: flex;
    flex-direction: column;
    line-height: 1.1;
  }

  .logo-cn {
    font-size: 18px;
    font-weight: 700;
    color: #1a1a2e;
    letter-spacing: 2px;
  }

  .logo-en {
    font-size: 10px;
    color: #8c8c9a;
    letter-spacing: 1.5px;
    text-transform: uppercase;
  }
}

.header-nav {
  display: flex;
  gap: 4px;
}

.nav-item {
  position: relative;
  padding: 10px 22px;
  color: #555566;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 1px;
  transition: color 0.3s ease;
  border-bottom: none;

  &::after {
    content: '';
    position: absolute;
    bottom: 6px;
    left: 50%;
    transform: translateX(-50%) scaleX(0);
    width: 24px;
    height: 2px;
    background: linear-gradient(90deg, #0f3460, #e8c16d);
    transition: transform 0.3s ease;
    border-radius: 2px;
  }

  &:hover {
    color: #0f3460;

    &::after {
      transform: translateX(-50%) scaleX(1);
    }
  }

  &.active {
    color: #0f3460;

    &::after {
      transform: translateX(-50%) scaleX(1);
    }
  }
}
</style>
