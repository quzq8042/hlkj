<template>
  <section class="products">
    <div class="page-hero">
      <div class="hero-deco">
        <div class="circle"></div>
      </div>
      <div class="hero-content">
        <span class="hero-tag">PRODUCT CENTER</span>
        <h1 class="hero-title">产品中心</h1>
        <p class="hero-desc">丰富的产品类型 · 满足多样化需求</p>
      </div>
    </div>

    <div class="section">
      <div class="container">
        <div class="filter-bar">
          <button v-for="cat in categories" :key="cat.value" class="filter-btn" :class="{ active: currentCat === cat.value }" @click="currentCat = cat.value">
            {{ cat.label }}
            <span class="filter-count">{{ cat.count }}</span>
          </button>
        </div>

        <div class="product-grid" v-if="filteredProducts.length">
          <div class="product-card" v-for="item in filteredProducts" :key="item.name" @click="openDetail(item)">
            <div class="product-image">
              <div v-if="item.image" class="image-wrapper">
                <img :src="item.image" :alt="item.name" />
              </div>
              <div v-else class="image-placeholder">
                <div class="placeholder-icon">
                  <el-icon :size="40"><Picture /></el-icon>
                </div>
                <span class="placeholder-text">产品图片</span>
              </div>
            </div>
            <div class="product-info">
              <div class="product-category">{{ item.categoryLabel }}</div>
              <h3 class="product-name">{{ item.name }}</h3>
              <p class="product-desc">{{ item.desc }}</p>
              <div class="product-action" @click="openDetail(item)">
                <span>查看详情</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="empty-state">
          <div class="empty-icon">
            <el-icon :size="64"><Picture /></el-icon>
          </div>
          <p>该分类下暂无产品</p>
        </div>
      </div>
    </div>

    <Teleport to="body">
      <Transition name="modal">
        <div v-if="detailVisible" class="detail-modal" @click.self="closeDetail">
          <div class="detail-dialog" :class="{ 'no-image': !currentDetail?.image }">
            <button class="dialog-close" @click="closeDetail">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <div class="detail-body">
              <div class="detail-text">
                <div class="detail-number">{{ detailIndex + 1 }}</div>
                <div class="detail-cat">{{ currentDetail?.categoryLabel }}</div>
                <h2 class="detail-title">{{ currentDetail?.name }}</h2>
                <div class="detail-intro">{{ currentDetail?.intro }}</div>

                <div class="detail-sections">
                  <div class="detail-section" v-if="currentDetail?.sections?.[0]">
                    <h4>{{ currentDetail.sections[0].title }}</h4>
                    <p>{{ currentDetail.sections[0].content }}</p>
                  </div>
                  <div class="detail-section" v-if="currentDetail?.sections?.[1]">
                    <h4>{{ currentDetail.sections[1].title }}</h4>
                    <p>{{ currentDetail.sections[1].content }}</p>
                  </div>
                  <div class="detail-section" v-if="currentDetail?.sections?.[2]">
                    <h4>{{ currentDetail.sections[2].title }}</h4>
                    <p>{{ currentDetail.sections[2].content }}</p>
                  </div>
                </div>
              </div>

              <div class="detail-image">
                <div class="main-image">
                  <img v-if="currentDetail?.image" :src="currentDetail.image" :alt="currentDetail.name" />
                  <div v-else class="img-placeholder">
                    <el-icon :size="64"><Picture /></el-icon>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Picture } from '@element-plus/icons-vue'

const currentCat = ref('all')
const detailVisible = ref(false)
const currentDetail = ref(null)
const detailIndex = ref(0)

const imgs = import.meta.glob('./imgs/*.{jpg,png,JPG,PNG}', { eager: true, as: 'url' })

const getImg = (n) => {
  const jpg = imgs[`./imgs/${n}.jpg`]
  const png = imgs[`./imgs/${n}.png`]
  return jpg || png || ''
}

const detailByCategory = {
  optical: {
    intro: '光学镜片是公司核心产品线之一，为各类光学设备提供高精度镜片组件。',
    sections: [
      { title: '产品定位', content: '用于支架面板、装饰盖板、承托板等构件的基础板材材料' },
      { title: '产品特点', content: '表面质感佳、易裁切成型、韧性良好，便于后续丝印、贴合加工' },
      { title: '适用方向', content: '手机支架面板、展示支撑件、装饰面板等消费配件制造环节' },
    ],
  },
  custom: {
    intro: '定制产品可根据客户需求进行个性化设计与生产，满足多样化应用场景。',
    sections: [
      { title: '品类定位', content: '提供从材料选型、结构设计到批量生产的一站式定制服务' },
      { title: '产品特点', content: '灵活度高、响应速度快、品质稳定可靠' },
      { title: '适用方向', content: '工业设备、医疗器械、特殊规格需求等领域' },
    ],
  },
  lens: {
    intro: '精密镜头产品采用先进工艺制造，具备优异的光学性能与耐用性。',
    sections: [
      { title: '品类定位', content: '覆盖从广角到长焦的多焦距段精密成像镜头' },
      { title: '产品特点', content: '分辨率高、畸变控制优秀、温漂小、抗震动' },
      { title: '适用方向', content: '智能制造、品质检测、科研仪器等高精度成像场景' },
    ],
  },
  other: {
    intro: '其他产品涵盖多元化品类，持续满足不断变化的市场需求。',
    sections: [
      { title: '产品定位', content: '持续拓展的产品矩阵，覆盖新兴应用领域' },
      { title: '产品特点', content: '多样化、专业化、可根据客户需求灵活调整' },
      { title: '适用方向', content: '新兴产业、创新应用、特殊定制需求等' },
    ],
  },
}

const groups = [
  {
    category: 'optical',
    categoryLabel: '光学镜片',
    items: [1, 2],
  },
  {
    category: 'custom',
    categoryLabel: '定制产品',
    items: [3, 4, 5],
  },
  {
    category: 'lens',
    categoryLabel: '精密镜头',
    items: [6, 7],
  },
  {
    category: 'other',
    categoryLabel: '其他产品',
    items: [8, 9, 10],
  },
]

const allProducts = groups.flatMap((g) =>
  g.items.map((n) => {
    const d = detailByCategory[g.category] || {}
    return {
      name: `${g.categoryLabel} ${n}`,
      desc: '高品质产品，精益求精，助力产业升级',
      category: g.category,
      categoryLabel: g.categoryLabel,
      image: getImg(n),
      intro: d.intro || '',
      sections: d.sections || [],
    }
  })
)

const filteredProducts = computed(() => {
  if (currentCat.value === 'all') return allProducts
  return allProducts.filter((p) => p.category === currentCat.value)
})

const categories = computed(() => {
  const base = [{ label: '全部产品', value: 'all', count: allProducts.length }]
  return base.concat(
    groups.map((g) => ({
      label: g.categoryLabel,
      value: g.category,
      count: g.items.length,
    }))
  )
})

const openDetail = (item) => {
  currentDetail.value = item
  detailIndex.value = allProducts.indexOf(item)
  detailVisible.value = true
  document.body.style.overflow = 'hidden'
}

const closeDetail = () => {
  detailVisible.value = false
  document.body.style.overflow = ''
}
</script>

<style lang="scss" scoped>
.products {
  width: 100%;
}

.page-hero {
  position: relative;
  background: linear-gradient(135deg, #0a0a1a 0%, #0f1f3d 50%, #16213e 100%);
  padding: 120px 24px 100px;
  text-align: center;
  overflow: hidden;

  .circle {
    position: absolute;
    width: 500px;
    height: 500px;
    border-radius: 50%;
    background: rgba(232, 193, 109, 0.1);
    filter: blur(100px);
    bottom: -200px;
    right: -100px;
  }
}

.hero-content {
  position: relative;
  z-index: 2;
}

.hero-tag {
  display: block;
  font-size: 12px;
  letter-spacing: 6px;
  color: #e8c16d;
  font-weight: 600;
  margin-bottom: 16px;
}

.hero-title {
  font-size: 48px;
  font-weight: 700;
  color: #fff;
  letter-spacing: 6px;
  margin-bottom: 16px;
  background: linear-gradient(135deg, #ffffff 0%, #c0d8ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-desc {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.6);
  letter-spacing: 3px;
}

.section {
  padding: 80px 24px 100px;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
}

.filter-bar {
  display: flex;
  gap: 12px;
  margin-bottom: 48px;
  flex-wrap: wrap;
  justify-content: center;
}

.filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 24px;
  font-size: 14px;
  font-weight: 500;
  color: #6c6c7a;
  background: #fff;
  border: 1px solid #e4e6ef;
  border-radius: 100px;
  cursor: pointer;
  transition: all 0.3s ease;

  .filter-count {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 22px;
    height: 22px;
    font-size: 11px;
    background: #f0f2f8;
    color: #8c8c9a;
    border-radius: 100px;
    padding: 0 6px;
  }

  &:hover {
    color: #0f1f3d;
    border-color: #0f1f3d;

    .filter-count {
      background: #e8c16d;
      color: #0f1f3d;
    }
  }

  &.active {
    color: #fff;
    background: linear-gradient(135deg, #0f1f3d 0%, #1a3a6e 100%);
    border-color: #0f1f3d;

    .filter-count {
      background: #e8c16d;
      color: #0f1f3d;
    }
  }
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 28px;
}

.product-card {
  background: #fff;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid rgba(15, 31, 61, 0.05);
  transition: all 0.4s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 24px 50px rgba(15, 31, 61, 0.12);

    .product-action {
      color: #e8c16d;

      svg {
        transform: translateX(4px);
      }
    }

    .product-image img {
      transform: scale(1.08);
    }
  }
}

.product-image {
  position: relative;
  aspect-ratio: 4 / 3;
  background: linear-gradient(135deg, #f0f2f8 0%, #e4e6ef 100%);
  overflow: hidden;

  .image-wrapper {
    width: 100%;
    height: 100%;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s ease;
    }
  }

  .image-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    color: #c0c4cc;

    .placeholder-icon {
      width: 72px;
      height: 72px;
      border-radius: 50%;
      background: rgba(15, 31, 61, 0.06);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #a0a4b0;
    }

    .placeholder-text {
      font-size: 13px;
      letter-spacing: 2px;
    }
  }

  .product-overlay {
    position: absolute;
    top: 16px;
    right: 16px;

    .overlay-tag {
      display: inline-block;
      padding: 4px 12px;
      font-size: 11px;
      font-weight: 600;
      background: linear-gradient(135deg, #e8c16d 0%, #d4a84b 100%);
      color: #0f1f3d;
      border-radius: 100px;
      letter-spacing: 1px;
    }
  }
}

.product-info {
  padding: 24px 28px;
}

.product-category {
  font-size: 11px;
  color: #e8c16d;
  font-weight: 600;
  letter-spacing: 2px;
  margin-bottom: 8px;
  text-transform: uppercase;
}

.product-name {
  font-size: 18px;
  font-weight: 600;
  color: #1a1a2e;
  margin-bottom: 10px;
}

.product-desc {
  font-size: 14px;
  color: #8c8c9a;
  line-height: 1.7;
  margin-bottom: 18px;
}

.product-action {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
  color: #0f1f3d;
  cursor: pointer;
  transition: color 0.3s ease;

  svg {
    transition: transform 0.3s ease;
  }
}

.empty-state {
  text-align: center;
  padding: 80px 0;
  color: #8c8c9a;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;

  .empty-icon {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background: #f8f9fc;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #c0c4cc;
  }

  p {
    font-size: 15px;
  }
}

.detail-modal {
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(10, 10, 26, 0.65);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 24px;
  overflow-y: auto;
}

.detail-dialog {
  position: relative;
  width: 100%;
  max-width: 1100px;
  background: #fff;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 40px 80px rgba(15, 31, 61, 0.25);

  &.no-image .detail-body {
    grid-template-columns: 1fr;
  }
}

.dialog-close {
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 10;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(15, 31, 61, 0.06);
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6c6c7a;
  transition: all 0.3s ease;

  &:hover {
    background: #0f1f3d;
    color: #fff;
  }
}

.detail-body {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
}

.detail-text {
  padding: 56px 52px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.detail-number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: linear-gradient(135deg, #0f1f3d 0%, #1a3a6e 100%);
  color: #e8c16d;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 1px;
  margin-bottom: 24px;
}

.detail-cat {
  font-size: 13px;
  font-weight: 600;
  color: #0f1f3d;
  letter-spacing: 2px;
  margin-bottom: 12px;
  padding-left: 16px;
  border-left: 3px solid #0f1f3d;
}

.detail-title {
  font-size: 32px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 24px;
  letter-spacing: 1px;
}

.detail-intro {
  font-size: 15px;
  color: #5a5a6e;
  line-height: 1.9;
  padding: 20px 24px;
  background: #f8f9fc;
  border-radius: 12px;
  margin-bottom: 28px;
}

.detail-sections {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.detail-section {
  position: relative;
  padding-left: 16px;
  border-left: 3px solid #0f1f3d;

  h4 {
    font-size: 16px;
    font-weight: 700;
    color: #0f1f3d;
    margin-bottom: 8px;
  }

  p {
    font-size: 14px;
    color: #6c6c7a;
    line-height: 1.8;
  }
}

.detail-image {
  background: linear-gradient(135deg, #f0f2f8 0%, #e4e6ef 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

.main-image {
  width: 100%;
  max-height: 460px;
  border-radius: 16px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 20px 50px rgba(15, 31, 61, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    width: auto;
    height: auto;
  }

  .img-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #c0c4cc;
  }
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;

  .detail-dialog {
    transition: transform 0.35s ease;
  }
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;

  .detail-dialog {
    transform: translateY(30px) scale(0.96);
  }
}

@media (max-width: 900px) {
  .detail-body {
    grid-template-columns: 1fr;
  }

  .detail-text {
    padding: 36px 28px;
  }

  .detail-title {
    font-size: 24px;
  }

  .detail-image {
    padding: 28px;
  }
}
</style>
