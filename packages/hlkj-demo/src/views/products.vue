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
          <div class="product-card" v-for="item in filteredProducts" :key="item.name">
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
              <div class="product-overlay">
                <span class="overlay-tag">{{ item.tag }}</span>
              </div>
            </div>
            <div class="product-info">
              <div class="product-category">{{ item.categoryLabel }}</div>
              <h3 class="product-name">{{ item.name }}</h3>
              <p class="product-desc">{{ item.desc }}</p>
              <div class="product-action">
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
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Picture } from '@element-plus/icons-vue'

const currentCat = ref('all')

const allProducts = [
  { name: '示例产品一', desc: '产品描述信息待补充', category: 'optical', categoryLabel: '光学镜片', tag: '热卖', image: '' },
  { name: '示例产品二', desc: '产品描述信息待补充', category: 'optical', categoryLabel: '光学镜片', tag: '新品', image: '' },
  { name: '示例产品三', desc: '产品描述信息待补充', category: 'optical', categoryLabel: '光学镜片', tag: '', image: '' },
  { name: '定制产品A', desc: '产品描述信息待补充', category: 'custom', categoryLabel: '定制产品', tag: '定制', image: '' },
  { name: '定制产品B', desc: '产品描述信息待补充', category: 'custom', categoryLabel: '定制产品', tag: '', image: '' },
  { name: '特殊规格C', desc: '产品描述信息待补充', category: 'custom', categoryLabel: '定制产品', tag: '特殊', image: '' },
]

const filteredProducts = computed(() => {
  if (currentCat.value === 'all') return allProducts
  return allProducts.filter((p) => p.category === currentCat.value)
})

const categories = computed(() => [
  { label: '全部产品', value: 'all', count: allProducts.length },
  { label: '光学镜片', value: 'optical', count: allProducts.filter((p) => p.category === 'optical').length },
  { label: '定制产品', value: 'custom', count: allProducts.filter((p) => p.category === 'custom').length },
])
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
</style>
