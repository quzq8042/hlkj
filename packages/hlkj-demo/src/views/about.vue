<template>
  <section class="about">
    <div class="page-hero">
      <div class="hero-deco">
        <div class="circle circle-1"></div>
        <div class="circle circle-2"></div>
      </div>
      <div class="hero-content">
        <span class="hero-tag">ABOUT US</span>
        <h1 class="hero-title">关于企业</h1>
        <p class="hero-desc">了解汇力科技 · 专业光学镜片制造商</p>
      </div>
    </div>

    <div class="section intro-section">
      <div class="container">
        <div class="intro-grid">
          <div class="intro-text">
            <span class="section-tag left">COMPANY PROFILE</span>
            <h2 class="section-title left">公司简介</h2>
            <p>惠州市汇力科技有限公司是一家专注于光学镜片研发、生产与销售的高新技术企业。公司坐落于广东惠州，拥有现代化生产基地和一批经验丰富的专业技术人员。</p>
            <p>我们始终坚持以客户需求为导向，以技术创新为驱动，不断提升产品品质与服务水平。凭借稳定可靠的产品表现和专业的技术支持，已与众多国内外知名企业建立长期合作关系。</p>
          </div>
          <div class="stats-grid">
            <div class="stat-card" v-for="stat in stats" :key="stat.label">
              <span class="stat-num">{{ stat.num }}</span>
              <span class="stat-label">{{ stat.label }}</span>
              <div class="stat-bar"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="section philosophy-section">
      <div class="container">
        <div class="section-head">
          <span class="section-tag">OUR PHILOSOPHY</span>
          <h2 class="section-title">我们的理念</h2>
        </div>
        <div class="philosophy-grid">
          <div class="philosophy-card" v-for="(item, idx) in philosophy" :key="item.title">
            <div class="philosophy-icon">{{ idx + 1 }}</div>
            <h3>{{ item.title }}</h3>
            <div class="philosophy-line"></div>
            <p>{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="section timeline-section">
      <div class="container">
        <div class="section-head">
          <span class="section-tag">DEVELOPMENT</span>
          <h2 class="section-title">发展历程</h2>
        </div>
        <div class="timeline">
          <div class="timeline-item" v-for="(item, idx) in timeline" :key="item.year" :class="{ reverse: idx % 2 !== 0 }">
            <div class="timeline-card">
              <div class="timeline-year">{{ item.year }}</div>
              <h4>{{ item.title }}</h4>
              <p>{{ item.desc }}</p>
            </div>
            <div class="timeline-dot"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const stats = [
  { num: '10+', label: '行业经验' },
  { num: '50+', label: '合作客户' },
  { num: '99%', label: '客户满意度' },
  { num: 'ISO', label: '质量认证' },
]

const philosophy = [
  { title: '匠心品质', desc: '对品质的极致追求，不允许任何瑕疵流入市场' },
  { title: '客户至上', desc: '深刻理解客户需求，提供超出期望的产品与服务' },
  { title: '持续创新', desc: '紧跟行业发展趋势，不断投入研发推动技术进步' },
  { title: '合作共赢', desc: '与合作伙伴共同成长，创造长期价值' },
]

const timeline = [
  { year: '2024', title: '产能扩张', desc: '新增自动化生产线，产能提升50%' },
  { year: '2022', title: '技术升级', desc: '引入先进检测设备，产品精度达到行业领先水平' },
  { year: '2020', title: '市场拓展', desc: '产品成功进入海外市场，与国际客户建立合作' },
  { year: '2018', title: '公司成立', desc: '惠州市汇力科技有限公司正式成立' },
]
</script>

<style lang="scss" scoped>
.about {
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
    border-radius: 50%;
    filter: blur(80px);

    &.circle-1 {
      width: 400px;
      height: 400px;
      background: rgba(232, 193, 109, 0.15);
      top: -100px;
      left: -100px;
    }

    &.circle-2 {
      width: 500px;
      height: 500px;
      background: rgba(15, 52, 96, 0.5);
      bottom: -150px;
      right: -100px;
    }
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
  padding: 100px 24px;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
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
  font-size: 32px;
  font-weight: 700;
  color: #1a1a2e;
  text-align: center;
  margin-bottom: 14px;
  letter-spacing: 3px;

  &.left {
    text-align: left;
  }
}

.section-head {
  text-align: center;
  margin-bottom: 60px;
}

.intro-section {
  background: #fff;
}

.intro-grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 80px;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 48px;
  }
}

.intro-text {
  p {
    font-size: 15px;
    color: #6c6c7a;
    line-height: 2;
    margin-bottom: 16px;
  }
}

.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.stat-card {
  position: relative;
  background: linear-gradient(135deg, #f8f9fc 0%, #fff 100%);
  border-radius: 16px;
  padding: 32px 24px;
  text-align: center;
  border: 1px solid rgba(15, 31, 61, 0.05);
  transition: all 0.4s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 40px rgba(15, 31, 61, 0.08);

    .stat-bar {
      width: 100%;
    }
  }

  .stat-num {
    display: block;
    font-size: 36px;
    font-weight: 700;
    color: #0f1f3d;
    margin-bottom: 6px;
  }

  .stat-label {
    font-size: 13px;
    color: #8c8c9a;
  }

  .stat-bar {
    position: absolute;
    bottom: 0;
    left: 0;
    height: 3px;
    width: 40%;
    background: linear-gradient(90deg, #0f1f3d, #e8c16d);
    border-radius: 0 0 16px 16px;
    transition: width 0.4s ease;
  }
}

.philosophy-section {
  background: linear-gradient(180deg, #f8f9fc 0%, #fff 100%);
}

.philosophy-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 28px;
}

.philosophy-card {
  position: relative;
  background: #fff;
  border-radius: 16px;
  padding: 40px 28px;
  text-align: center;
  border: 1px solid rgba(15, 31, 61, 0.05);
  transition: all 0.4s ease;
  overflow: hidden;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 20px 50px rgba(15, 31, 61, 0.1);

    .philosophy-icon {
      background: linear-gradient(135deg, #0f1f3d 0%, #1a3a6e 100%);
      color: #e8c16d;
    }
  }

  .philosophy-icon {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: #f0f2f8;
    color: #0f1f3d;
    font-size: 22px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 20px;
    transition: all 0.4s ease;
  }

  h3 {
    font-size: 18px;
    font-weight: 600;
    color: #1a1a2e;
    margin-bottom: 12px;
  }

  .philosophy-line {
    width: 30px;
    height: 2px;
    background: #e8c16d;
    margin: 0 auto 16px;
    border-radius: 2px;
  }

  p {
    font-size: 14px;
    color: #8c8c9a;
    line-height: 1.8;
  }
}

.timeline-section {
  background: #fff;
}

.timeline {
  position: relative;
  max-width: 900px;
  margin: 0 auto;
  padding: 20px 0;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 2px;
    background: linear-gradient(180deg, transparent 0%, #e8c16d 10%, #0f1f3d 90%, transparent 100%);
  }
}

.timeline-item {
  position: relative;
  display: flex;
  padding: 30px 0;

  @media (max-width: 768px) {
    justify-content: flex-end;
    padding-left: 40px;

    .timeline-card {
      width: 100%;
    }
  }

  &:not(.reverse) {
    justify-content: flex-start;
    padding-right: calc(50% + 40px);
    padding-left: 0;
  }

  &.reverse {
    justify-content: flex-end;
    padding-left: calc(50% + 40px);
    padding-right: 0;
  }
}

.timeline-dot {
  position: absolute;
  top: 40px;
  left: 50%;
  transform: translateX(-50%);
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #fff;
  border: 3px solid #e8c16d;
  box-shadow: 0 0 0 4px rgba(232, 193, 109, 0.15);
  z-index: 2;
}

.timeline-card {
  background: #fff;
  border-radius: 14px;
  padding: 28px;
  box-shadow: 0 4px 20px rgba(15, 31, 61, 0.06);
  border: 1px solid rgba(15, 31, 61, 0.05);
  transition: all 0.3s ease;
  width: 100%;
  max-width: 380px;

  &:hover {
    box-shadow: 0 8px 30px rgba(15, 31, 61, 0.1);
    transform: translateY(-2px);
  }

  .timeline-year {
    display: inline-block;
    font-size: 13px;
    font-weight: 700;
    color: #fff;
    background: linear-gradient(135deg, #0f1f3d 0%, #1a3a6e 100%);
    padding: 4px 14px;
    border-radius: 100px;
    margin-bottom: 14px;
    letter-spacing: 1px;
  }

  h4 {
    font-size: 17px;
    font-weight: 600;
    color: #1a1a2e;
    margin-bottom: 8px;
  }

  p {
    font-size: 14px;
    color: #8c8c9a;
    line-height: 1.7;
  }
}
</style>
