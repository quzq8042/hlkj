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
        <div class="intro-text">
          <span class="section-tag">COMPANY PROFILE</span>
          <h2 class="section-title">公司简介</h2>
          <p>惠州市汇力科技有限公司成立于 2022 年，扎根惠州惠阳，</p>
          <p>我们专注于生产研发各类电子产品保护屏镜片与LOGO标贴，核心对接产品包含手机支架标贴、户外电源产品标贴、安防监控红外镜片、监控显示保护镜片、医疗设备屏幕镜片等品类。</p>
          <a
            class="intro-address"
            href="https://map.baidu.com/search/%E6%83%A0%E5%B7%9E%E5%B8%82%E6%83%A0%E9%98%B3%E5%8C%BAg228%E9%95%BF%E5%B8%83%E5%B8%82%E5%9C%BA%E4%B8%9C%E5%8C%97%E4%BE%A7%E7%BA%A6190%E7%B1%B3/@12732194.012944506,2597273.675,19z?querytype=s&da_src=shareurl&wd=%E6%83%A0%E5%B7%9E%E5%B8%82%E6%83%A0%E9%98%B3%E5%8C%BAG228%E9%95%BF%E5%B8%83%E5%B8%82%E5%9C%BA%E4%B8%9C%E5%8C%97%E4%BE%A7%E7%BA%A6190%E7%B1%B3&c=301&src=0&pn=0&sug=0&l=20&b=(12732089.826064559,2597225.5597314206;12732372.731900001,2597361.349006928)&from=webmap&biz_forward=%7B%22scaler%22:2,%22styles%22:%22pl%22%7D&device_ratio=2"
            target="_blank"
            rel="noopener"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>公司地址：惠州市惠阳区新圩镇长布村羊蹄路 4 号</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M7 17L17 7M7 7h10v10" />
            </svg>
          </a>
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

    <div class="section process-section">
      <div class="container">
        <div class="section-head">
          <span class="section-tag">COOPERATION PROCESS</span>
          <h2 class="section-title">合作流程</h2>
          <p class="section-sub">清晰高效的四步流程，让每一次合作都顺畅无忧</p>
        </div>
        <div class="process-list">
          <div class="process-step" v-for="(step, idx) in processList" :key="step.title">
            <div class="step-card">
              <div class="step-num">{{ idx + 1 }}</div>
              <div class="step-info">
                <h3>{{ step.title }}</h3>
                <p>{{ step.desc }}</p>
              </div>
              <div class="step-check">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <div v-if="idx < processList.length - 1" class="step-arrow">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const philosophy = [
  { title: '匠心品质', desc: '对品质的极致追求，不允许任何瑕疵流入市场' },
  { title: '客户至上', desc: '深刻理解客户需求，提供超出期望的产品与服务' },
  { title: '持续创新', desc: '紧跟行业发展趋势，不断投入研发推动技术进步' },
  { title: '合作共赢', desc: '与合作伙伴共同成长，创造长期价值' },
]

const processList = [
  { title: '需求沟通', desc: '明确材料品类、规格方向与交付要求' },
  { title: '方案与样品确认', desc: '按需求提供配套方案与样品确认' },
  { title: '报价下单', desc: '确认报价与交期后正式下单' },
  { title: '生产与交付跟进', desc: '跟进生产进度与物流交付' },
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

.intro-text {
  max-width: 760px;
  margin: 0 auto;
  text-align: center;

  p {
    font-size: 15px;
    color: #6c6c7a;
    line-height: 2;
    margin-bottom: 16px;
  }
}

.intro-address {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 28px;
  padding: 12px 24px;
  background: linear-gradient(135deg, #f8f9fc 0%, #fff 100%);
  border: 1px solid rgba(15, 31, 61, 0.08);
  border-radius: 100px;
  font-size: 14px;
  color: #0f1f3d;
  font-weight: 500;
  letter-spacing: 0.5px;
  transition: all 0.3s ease;
  text-decoration: none;
  cursor: pointer;

  svg:first-of-type {
    color: #e8c16d;
    flex-shrink: 0;
  }

  svg:last-of-type {
    opacity: 0;
    transform: translate(-4px);
    transition: all 0.3s ease;
    color: #8c8c9a;
  }

  &:hover {
    border-color: rgba(15, 31, 61, 0.2);
    box-shadow: 0 6px 20px rgba(15, 31, 61, 0.08);

    svg:last-of-type {
      opacity: 1;
      transform: translate(0);
    }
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

.process-section {
  background: #fff;
}

.section-sub {
  font-size: 15px;
  color: #8c8c9a;
  margin-top: 8px;
  letter-spacing: 1px;
}

.process-list {
  max-width: 820px;
  margin: 0 auto;
}

.process-step {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.step-card {
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  gap: 28px;
  background: #fff;
  border-radius: 18px;
  padding: 28px 32px;
  border: 1px solid rgba(15, 31, 61, 0.06);
  box-shadow: 0 4px 24px rgba(15, 31, 61, 0.04);
  transition: all 0.4s ease;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 4px;
    background: linear-gradient(180deg, #0f1f3d, #e8c16d);
    border-radius: 4px 0 0 4px;
    transition: width 0.4s ease;
  }

  &:hover {
    transform: translateX(6px);
    box-shadow: 0 12px 40px rgba(15, 31, 61, 0.1);
    border-color: rgba(15, 31, 61, 0.12);

    &::before {
      width: 6px;
    }

    .step-num {
      transform: scale(1.08);
      box-shadow: 0 8px 24px rgba(15, 31, 61, 0.25);
    }

    .step-check {
      background: linear-gradient(135deg, #0f1f3d 0%, #1a3a6e 100%);
      color: #e8c16d;
      transform: rotate(0deg) scale(1);
    }
  }
}

.step-num {
  flex-shrink: 0;
  width: 60px;
  height: 60px;
  border-radius: 16px;
  background: linear-gradient(135deg, #0f1f3d 0%, #1a3a6e 100%);
  color: #e8c16d;
  font-size: 26px;
  font-weight: 700;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.4s ease;
}

.step-info {
  flex: 1;

  h3 {
    font-size: 18px;
    font-weight: 600;
    color: #1a1a2e;
    margin-bottom: 6px;
  }

  p {
    font-size: 14px;
    color: #8c8c9a;
    line-height: 1.7;
  }
}

.step-check {
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #f0f2f8;
  color: #b0b4c0;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: rotate(90deg) scale(0.8);
  transition: all 0.4s ease;
}

.step-arrow {
  color: #c0c4cc;
  padding: 14px 0;
  animation: bounce-down 2s infinite;
}

@keyframes bounce-down {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(6px);
  }
}

@media (max-width: 600px) {
  .step-card {
    padding: 22px 20px;
    gap: 18px;
  }

  .step-num {
    width: 48px;
    height: 48px;
    font-size: 20px;
    border-radius: 12px;
  }

  .step-info h3 {
    font-size: 16px;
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
