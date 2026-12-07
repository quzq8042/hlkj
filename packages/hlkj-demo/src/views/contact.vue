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

          <div class="contact-form">
            <div class="form-header">
              <h3>在线留言</h3>
              <p>填写以下信息，我们会尽快与您联系</p>
            </div>
            <el-form :model="form" class="hlkj-form" @submit.prevent>
              <el-form-item>
                <el-input v-model="form.name" placeholder="您的姓名" size="large" clearable />
              </el-form-item>
              <div class="form-row">
                <el-form-item>
                  <el-input v-model="form.phone" placeholder="联系电话" size="large" clearable />
                </el-form-item>
                <el-form-item>
                  <el-input v-model="form.email" placeholder="电子邮箱" size="large" clearable />
                </el-form-item>
              </div>
              <el-form-item>
                <el-input v-model="form.subject" placeholder="咨询主题" size="large" clearable />
              </el-form-item>
              <el-form-item>
                <el-input v-model="form.message" type="textarea" :rows="5" placeholder="请详细描述您的需求..." resize="none" />
              </el-form-item>
              <button type="button" class="submit-btn" @click="handleSubmit">
                提交留言
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </el-form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'

const form = reactive({
  name: '',
  phone: '',
  email: '',
  subject: '',
  message: '',
})

const contactList = [
  {
    label: '公司地址',
    value: '广东省惠州市',
    icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  },
  {
    label: '联系电话',
    value: '400-000-0000',
    icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  },
  {
    label: '电子邮箱',
    value: 'contact@huili.com',
    icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
  },
  {
    label: '工作时间',
    value: '周一至周五 9:00 - 18:00',
    icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  },
]

const handleSubmit = () => {
  if (!form.name) {
    ElMessage.warning('请填写您的姓名')
    return
  }
  ElMessage.success('留言提交成功，我们会尽快与您联系！')
  Object.assign(form, { name: '', phone: '', email: '', subject: '', message: '' })
}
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

.contact-form {
  background: #fff;
  border-radius: 20px;
  padding: 40px;
  border: 1px solid rgba(15, 31, 61, 0.05);
  box-shadow: 0 20px 50px rgba(15, 31, 61, 0.06);
}

.form-header {
  margin-bottom: 28px;

  h3 {
    font-size: 24px;
    font-weight: 600;
    color: #1a1a2e;
    margin-bottom: 8px;
  }

  p {
    font-size: 14px;
    color: #8c8c9a;
  }
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
}

.hlkj-form {
  :deep(.el-form-item) {
    margin-bottom: 20px;
  }

  :deep(.el-input__wrapper) {
    background: #f8f9fc;
    border: 1px solid transparent;
    border-radius: 12px;
    box-shadow: none;
    padding: 4px 16px;
    transition: all 0.3s ease;

    &:hover {
      border-color: rgba(15, 31, 61, 0.1);
    }

    &.is-focus {
      border-color: #0f1f3d;
      background: #fff;
      box-shadow: 0 0 0 3px rgba(15, 31, 61, 0.06);
    }
  }

  :deep(.el-textarea__inner) {
    background: #f8f9fc;
    border: 1px solid transparent;
    border-radius: 12px;
    padding: 14px 16px;
    font-family: inherit;
    transition: all 0.3s ease;
    resize: none;

    &:focus {
      border-color: #0f1f3d;
      background: #fff;
      box-shadow: 0 0 0 3px rgba(15, 31, 61, 0.06);
    }
  }

  :deep(.el-input__inner) {
    font-size: 14px;
    color: #1a1a2e;

    &::placeholder {
      color: #a0a4b0;
    }
  }
}

.submit-btn {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 32px;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 2px;
  color: #fff;
  background: linear-gradient(135deg, #0f1f3d 0%, #1a3a6e 100%);
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 8px;

  svg {
    transition: transform 0.3s ease;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(15, 31, 61, 0.3);

    svg {
      transform: translateX(4px);
    }
  }

  &:active {
    transform: translateY(0);
  }
}
</style>
