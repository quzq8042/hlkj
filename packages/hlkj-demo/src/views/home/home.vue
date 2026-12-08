<template>
  <section class="home">
    <div class="hero">
      <div class="hero-bg">
        <div class="geo geo-1"></div>
        <div class="geo geo-2"></div>
        <div class="geo geo-3"></div>
        <div class="grid-overlay"></div>
      </div>
      <div class="hero-inner">
        <div class="hero-badge">
          <span class="badge-dot"></span>
          专注光学镜片 · 品质铸造信赖
        </div>
        <h1 class="hero-title">
          <span class="title-cn">惠州市汇力科技有限公司</span>
        </h1>
        <p class="hero-desc">HUIZHOU HUILI TECHNOLOGY CO., LTD.</p>
        <p class="hero-slogan">精工制造 · 为全球客户提供高品质光学解决方案</p>
        <div class="hero-actions">
          <router-link to="/products" class="btn btn-primary">
            浏览产品
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </router-link>
          <router-link to="/contact" class="btn btn-ghost">联系我们</router-link>
        </div>
      </div>
      <div class="scroll-hint">
        <span>向下滚动</span>
        <div class="scroll-line"></div>
      </div>
    </div>

    <div class="section advantages">
      <div class="container">
        <div class="section-head">
          <span class="section-tag">OUR ADVANTAGES</span>
          <h2 class="section-title">为什么选择汇力</h2>
          <p class="section-desc">以匠心精神铸就卓越品质，与客户共创价值</p>
        </div>
        <div class="advantage-grid">
          <div class="advantage-card" v-for="(item, idx) in advantages" :key="item.title" :style="{ '--idx': idx }">
            <div class="advantage-num">0{{ idx + 1 }}</div>
            <div class="advantage-icon">
              <el-icon :size="32"><component :is="item.icon" /></el-icon>
            </div>
            <h3 class="advantage-title">{{ item.title }}</h3>
            <p class="advantage-desc">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="section showcase">
      <div class="container">
        <div class="showcase-inner">
          <div class="showcase-text">
            <span class="section-tag left">QUALITY ASSURANCE</span>
            <h2 class="section-title left">精工细作 · 品质保障</h2>
            <p class="showcase-desc">我们拥有先进的生产设备和经验丰富的专业技术团队，从原材料的严格筛选到每一道生产工序的精细把控， 始终以精益求精的态度，致力于为客户提供精度高、透光率优、一致性好的高品质产品。</p>

            <router-link to="/about" class="btn btn-primary">
              了解更多
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </router-link>
          </div>
          <div class="showcase-visual">
            <div class="visual-card">
              <div class="visual-glow"></div>
              <div class="visual-inner">
                <el-carousel height="380px" :interval="3500" indicator-position="outside" arrow="hover">
                  <el-carousel-item v-for="(img, idx) in productImgs" :key="idx">
                    <img :src="img" alt="" />
                  </el-carousel-item>
                </el-carousel>
              </div>
            </div>
            <div class="visual-float visual-float-1">
              <el-icon :size="28"><Medal /></el-icon>
              <span>品质认证</span>
            </div>
            <div class="visual-float visual-float-2">
              <el-icon :size="28"><TrendCharts /></el-icon>
              <span>产能保障</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section cta">
      <div class="container">
        <div class="cta-card">
          <div class="cta-bg"></div>
          <div class="cta-content">
            <h2>准备好开启合作了吗？</h2>
            <p>无论您是询价、定制还是寻求技术支持，我们都期待与您沟通</p>
            <router-link to="/contact" class="btn btn-cta">立即咨询</router-link>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { Medal, Tools, Clock, Connection, TrendCharts } from '@element-plus/icons-vue'

const allImgs = import.meta.glob('../products/imgs/*.{jpg,png,JPG,PNG}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const productImgs = computed(() => {
  console.log('[ allImgs ] >', allImgs)
  return Object.values(allImgs)
    .map((v) => (typeof v === 'string' ? v : v.default))
    .sort((a, b) => {
      const na = parseInt(a.match(/\/(\d+)\./)?.[1] || '0')
      const nb = parseInt(b.match(/\/(\d+)\./)?.[1] || '0')
      return na - nb
    })
})

const advantages = [
  { title: '品质卓越', desc: '严格的质量管控体系，产品稳定可靠，通过多项行业认证', icon: Medal },
  { title: '工艺精湛', desc: '引进先进生产工艺与设备，以匠心精神打造精品', icon: Tools },
  { title: '交付及时', desc: '高效供应链管理，灵活排产，确保准时交付', icon: Clock },
  { title: '服务贴心', desc: '专业技术团队提供全程支持，快速响应客户需求', icon: Connection },
]
</script>

<style lang="scss" scoped>
.home {
  width: 100%;
}

.hero {
  position: relative;
  min-height: calc(100vh - 72px);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: linear-gradient(135deg, #0a0a1a 0%, #0f1f3d 40%, #16213e 100%);
  padding: 80px 24px 100px;
}

.hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.geo {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.5;

  &.geo-1 {
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(15, 52, 96, 0.8) 0%, transparent 70%);
    top: -200px;
    right: -100px;
    animation: float 12s ease-in-out infinite;
  }

  &.geo-2 {
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(232, 193, 109, 0.2) 0%, transparent 70%);
    bottom: -100px;
    left: -100px;
    animation: float 15s ease-in-out infinite reverse;
  }

  &.geo-3 {
    width: 300px;
    height: 300px;
    background: radial-gradient(circle, rgba(64, 158, 255, 0.3) 0%, transparent 70%);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    animation: pulse 6s ease-in-out infinite;
  }
}

@keyframes float {
  0%,
  100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(30px, -30px);
  }
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.3;
    transform: translate(-50%, -50%) scale(1);
  }
  50% {
    opacity: 0.6;
    transform: translate(-50%, -50%) scale(1.2);
  }
}

.grid-overlay {
  position: absolute;
  inset: 0;
  background-image: linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 60px 60px;
}

.hero-inner {
  position: relative;
  max-width: 900px;
  text-align: center;
  z-index: 2;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 20px;
  background: rgba(232, 193, 109, 0.1);
  border: 1px solid rgba(232, 193, 109, 0.3);
  border-radius: 100px;
  color: #e8c16d;
  font-size: 13px;
  letter-spacing: 2px;
  margin-bottom: 32px;
  backdrop-filter: blur(10px);

  .badge-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #e8c16d;
    animation: blink 2s ease-in-out infinite;
  }
}

@keyframes blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.3;
  }
}

.hero-title {
  margin-bottom: 16px;

  .title-cn {
    display: block;
    font-size: clamp(32px, 5vw, 56px);
    font-weight: 700;
    color: #fff;
    letter-spacing: 6px;
    line-height: 1.3;
    background: linear-gradient(135deg, #ffffff 0%, #c0d8ff 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
}

.hero-desc {
  font-size: 13px;
  letter-spacing: 5px;
  color: rgba(255, 255, 255, 0.4);
  margin-bottom: 20px;
}

.hero-slogan {
  font-size: 17px;
  color: rgba(255, 255, 255, 0.75);
  letter-spacing: 3px;
  margin-bottom: 44px;
}

.hero-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 32px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.35s ease;
  cursor: pointer;
  border: none;
  letter-spacing: 1px;

  &.btn-primary {
    background: linear-gradient(135deg, #e8c16d 0%, #d4a84b 100%);
    color: #0f1f3d;
    box-shadow: 0 4px 20px rgba(232, 193, 109, 0.3);

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 28px rgba(232, 193, 109, 0.45);
    }
  }

  &.btn-ghost {
    background: rgba(255, 255, 255, 0.08);
    color: #fff;
    border: 1px solid rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(10px);

    &:hover {
      background: rgba(255, 255, 255, 0.15);
      border-color: rgba(255, 255, 255, 0.4);
    }
  }

  &.btn-cta {
    background: #fff;
    color: #0f1f3d;
    padding: 16px 48px;
    font-size: 15px;
    font-weight: 600;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    }
  }
}

.scroll-hint {
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: rgba(255, 255, 255, 0.4);
  font-size: 11px;
  letter-spacing: 3px;

  .scroll-line {
    width: 1px;
    height: 40px;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.3) 0%, transparent 100%);
    animation: scrollMove 2s ease-in-out infinite;
  }
}

@keyframes scrollMove {
  0% {
    transform: scaleY(1);
    transform-origin: top;
  }
  50% {
    transform: scaleY(0.3);
    transform-origin: top;
  }
  51% {
    transform-origin: bottom;
  }
  100% {
    transform: scaleY(1);
    transform-origin: bottom;
  }
}

.section {
  padding: 100px 24px;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
}

.section-head {
  text-align: center;
  margin-bottom: 64px;
}

.section-tag {
  display: block;
  font-size: 12px;
  letter-spacing: 4px;
  color: #e8c16d;
  margin-bottom: 12px;
  font-weight: 600;

  &.left {
    text-align: left;
  }
}

.section-title {
  font-size: 36px;
  font-weight: 700;
  color: #1a1a2e;
  text-align: center;
  margin-bottom: 14px;
  letter-spacing: 3px;

  &.left {
    text-align: left;
  }
}

.section-desc {
  font-size: 15px;
  color: #8c8c9a;
}

.advantages {
  background: linear-gradient(180deg, #f8f9fc 0%, #fff 100%);
}

.advantage-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 28px;
}

.advantage-card {
  position: relative;
  background: #fff;
  border-radius: 16px;
  padding: 44px 32px;
  text-align: left;
  border: 1px solid rgba(15, 52, 96, 0.05);
  transition: all 0.4s ease;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, #0f1f3d, #e8c16d);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.4s ease;
  }

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 50px rgba(15, 31, 61, 0.1);

    &::before {
      transform: scaleX(1);
    }

    .advantage-icon {
      transform: scale(1.1) rotate(5deg);
    }
  }
}

.advantage-num {
  position: absolute;
  top: 20px;
  right: 24px;
  font-size: 48px;
  font-weight: 700;
  color: rgba(15, 31, 61, 0.06);
  font-family: serif;
}

.advantage-icon {
  width: 64px;
  height: 64px;
  border-radius: 14px;
  background: linear-gradient(135deg, #0f1f3d 0%, #1a3a6e 100%);
  color: #e8c16d;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
  transition: transform 0.4s ease;
}

.advantage-title {
  font-size: 19px;
  font-weight: 600;
  color: #1a1a2e;
  margin-bottom: 12px;
}

.advantage-desc {
  font-size: 14px;
  color: #8c8c9a;
  line-height: 1.8;
}

.showcase-inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 48px;
  }
}

.showcase-text {
  .section-title {
    text-align: left;
    margin-bottom: 20px;
  }
}

.showcase-desc {
  font-size: 15px;
  color: #6c6c7a;
  line-height: 2;
  margin-bottom: 36px;
}

.showcase-stats {
  display: flex;
  gap: 32px;
  margin-bottom: 40px;
  padding-bottom: 32px;
  border-bottom: 1px solid rgba(15, 31, 61, 0.08);
}

.show-stat {
  strong {
    display: block;
    font-size: 32px;
    font-weight: 700;
    color: #0f1f3d;
    margin-bottom: 4px;
  }

  span {
    font-size: 13px;
    color: #8c8c9a;
  }
}

.showcase-visual {
  position: relative;
  min-height: 420px;
}

.visual-card {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 20px;
  background: linear-gradient(135deg, #0f1f3d 0%, #1a3a6e 100%);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 30px 60px -20px rgba(15, 31, 61, 0.3);

  .visual-glow {
    position: absolute;
    width: 200px;
    height: 200px;
    background: radial-gradient(circle, rgba(232, 193, 109, 0.4) 0%, transparent 70%);
    top: 20%;
    right: 10%;
    animation: pulse 4s ease-in-out infinite;
  }

  .visual-inner {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100%;
    padding: 12px;

    :deep(.el-carousel) {
      border-radius: 12px;
      overflow: hidden;
    }

    :deep(.el-carousel__item) {
      background: linear-gradient(135deg, #0f1f3d 0%, #1a3a6e 100%);
      img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
    }

    :deep(.el-carousel__indicators--outside) {
      margin-top: 4px;
    }

    :deep(.el-carousel__indicator .el-carousel__button) {
      background: rgba(255, 255, 255, 0.4);
    }

    :deep(.el-carousel__indicator.is-active .el-carousel__button) {
      background: #e8c16d;
    }
  }
}

.visual-float {
  position: absolute;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 20px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  font-size: 13px;
  font-weight: 500;
  color: #1a1a2e;

  .el-icon {
    color: #e8c16d;
  }

  &.visual-float-1 {
    top: -20px;
    left: -30px;
    animation: floatCard 5s ease-in-out infinite;
  }

  &.visual-float-2 {
    bottom: -20px;
    right: -20px;
    animation: floatCard 5s ease-in-out infinite reverse;
  }
}

@keyframes floatCard {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.cta {
  padding-top: 0;
}

.cta-card {
  position: relative;
  border-radius: 24px;
  overflow: hidden;
  background: linear-gradient(135deg, #0f1f3d 0%, #1a3a6e 100%);
  padding: 80px 40px;
  text-align: center;
  box-shadow: 0 30px 60px -20px rgba(15, 31, 61, 0.3);

  .cta-bg {
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 20% 50%, rgba(232, 193, 109, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(64, 158, 255, 0.15) 0%, transparent 50%);
  }

  .cta-content {
    position: relative;
    z-index: 2;

    h2 {
      font-size: 32px;
      font-weight: 700;
      color: #fff;
      margin-bottom: 12px;
      letter-spacing: 2px;
    }

    p {
      font-size: 15px;
      color: rgba(255, 255, 255, 0.7);
      margin-bottom: 32px;
      letter-spacing: 1px;
    }
  }
}
</style>
