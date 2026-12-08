<template>
  <section class="contact">
    <div class="page-hero">
      <div class="hero-deco">
        <div class="circle circle-1"></div>
        <div class="circle circle-2"></div>
      </div>
      <div class="hero-content">
        <span class="hero-tag">CONTACT US</span>
        <h1 class="hero-title">联系我们</h1>
        <p class="hero-desc">期待与您合作 · 共创美好未来</p>
      </div>
    </div>

    <div class="section">
      <div class="container">
        <div class="contact-grid">
          <div class="contact-info">
            <span class="section-tag left">GET IN TOUCH</span>
            <h2 class="section-title left">联系方式</h2>
            <p class="intro">欢迎通过以下方式与我们取得联系，我们将尽快为您提供专业的服务。</p>

            <div class="info-list">
              <div class="info-item" v-for="item in contactList" :key="item.label">
                <div class="info-icon" v-html="item.icon"></div>
                <div class="info-content">
                  <div class="info-label">{{ item.label }}</div>
                  <div class="info-value">{{ item.value }}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="wechat-qr-card">
            <div class="qr-header">
              <div class="wechat-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="#07c160">
                  <path
                    d="M8.691 2C4.974 2 2 4.566 2 7.736c0 1.837 1.03 3.493 2.62 4.558l-.655 1.967 2.284-1.145c.62.122 1.262.19 1.919.19.179 0 .356-.01.532-.024-.11-.369-.17-.757-.17-1.156 0-2.72 2.495-4.924 5.57-4.924.175 0 .346.012.517.027C13.88 4.456 11.5 2 8.691 2zM6.197 6.704a.794.794 0 110-1.588.794.794 0 010 1.588zm4.988 0a.794.794 0 110-1.588.794.794 0 010 1.588zm10.815 5.148c0-2.47-2.464-4.475-5.5-4.475-3.036 0-5.5 2.005-5.5 4.475 0 2.47 2.464 4.475 5.5 4.475.586 0 1.15-.088 1.676-.25l1.758.897-.49-1.472c1.394-.919 2.556-2.329 2.556-3.65zm-7.326-.875a.662.662 0 110-1.323.662.662 0 010 1.323zm3.65 0a.662.662 0 110-1.323.662.662 0 010 1.323z"
                  />
                </svg>
              </div>
              <h3>扫码咨询</h3>
              <p>添加微信 · 快速咨询</p>
            </div>
            <div class="qr-body">
              <div class="qr-image-wrapper">
                <img src="https://a0ai.marscode.cn/api/ide/v1/text_to_image?prompt=a+clean+QR+code+on+white+background%2C+high+contrast%2C+square+format&image_size=square" alt="微信二维码" class="qr-image" />
              </div>
            </div>
            <div class="qr-footer">
              <span>微信号：</span>
              <span class="wechat-id">whhcch05941712</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const contactList = [
  {
    label: '公司地址',
    value: '广东省惠州市',
    icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  },
  {
    label: '联系电话',
    value: '15333914497',
    icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  },
  {
    label: '电子邮箱',
    value: '329848356@qq.com',
    icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
  },
  {
    label: '工作时间',
    value: '周一至周五 9:00 - 18:00',
    icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  },
]
</script>

<style lang="scss" scoped>
.contact {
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
    filter: blur(100px);

    &.circle-1 {
      width: 400px;
      height: 400px;
      background: rgba(232, 193, 109, 0.12);
      top: -100px;
      left: -100px;
    }

    &.circle-2 {
      width: 500px;
      height: 500px;
      background: rgba(26, 58, 110, 0.4);
      bottom: -200px;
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
  padding: 80px 24px 100px;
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
}

.section-title {
  font-size: 32px;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 16px;
  letter-spacing: 3px;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 60px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
}

.contact-info {
  .intro {
    font-size: 15px;
    color: #6c6c7a;
    line-height: 1.9;
    margin-bottom: 36px;
  }
}

.info-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.info-item {
  display: flex;
  gap: 20px;
  padding: 24px;
  background: #fff;
  border-radius: 16px;
  border: 1px solid rgba(15, 31, 61, 0.05);
  transition: all 0.3s ease;

  &:hover {
    transform: translateX(4px);
    box-shadow: 0 12px 30px rgba(15, 31, 61, 0.08);
    border-color: rgba(232, 193, 109, 0.3);

    .info-icon {
      background: linear-gradient(135deg, #0f1f3d 0%, #1a3a6e 100%);
      color: #e8c16d;
    }
  }
}

.info-icon {
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  border-radius: 12px;
  background: #f0f2f8;
  color: #0f1f3d;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.info-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.info-label {
  font-size: 12px;
  color: #8c8c9a;
  letter-spacing: 1px;
  margin-bottom: 4px;
}

.info-value {
  font-size: 16px;
  color: #1a1a2e;
  font-weight: 500;
}

.wechat-qr-card {
  background: #fff;
  border-radius: 20px;
  padding: 40px;
  border: 1px solid rgba(15, 31, 61, 0.05);
  box-shadow: 0 20px 50px rgba(15, 31, 61, 0.06);
  display: flex;
  flex-direction: column;
}

.qr-header {
  text-align: center;
  margin-bottom: 28px;
  padding-bottom: 24px;
  border-bottom: 1px dashed rgba(15, 31, 61, 0.08);

  .wechat-icon {
    width: 56px;
    height: 56px;
    margin: 0 auto 16px;
    background: rgba(7, 193, 96, 0.1);
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  h3 {
    font-size: 22px;
    font-weight: 600;
    color: #1a1a2e;
    margin-bottom: 6px;
    letter-spacing: 1px;
  }

  p {
    font-size: 14px;
    color: #8c8c9a;
  }
}

.qr-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.qr-image-wrapper {
  width: 200px;
  height: 200px;
  padding: 12px;
  background: #fff;
  border: 1px solid rgba(15, 31, 61, 0.08);
  border-radius: 16px;
  box-shadow: 0 8px 30px rgba(15, 31, 61, 0.08);
  margin-bottom: 20px;
}

.qr-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 8px;
}

.qr-tip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  background: rgba(15, 31, 61, 0.04);
  border-radius: 20px;
  font-size: 12px;
  color: #8c8c9a;

  .tip-icon {
    color: #e8c16d;
    display: flex;
    align-items: center;
  }
}

.qr-footer {
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px dashed rgba(15, 31, 61, 0.08);
  text-align: center;
  font-size: 14px;
  color: #8c8c9a;

  .wechat-id {
    color: #07c160;
    font-weight: 600;
    letter-spacing: 1px;
  }
}
</style>
