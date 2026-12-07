<template>
  <footer class="app-footer">
    <div class="footer-top">
      <div class="footer-inner">
        <div class="footer-brand">
          <div class="brand-logo">汇力科技</div>
          <p class="brand-desc">专注光学镜片研发与制造，为全球客户提供高品质产品与服务。</p>
        </div>
        <div class="footer-links">
          <h4>快速导航</h4>
          <router-link to="/">首页</router-link>
          <router-link to="/about">关于企业</router-link>
          <router-link to="/products">产品中心</router-link>
          <router-link to="/contact">联系我们</router-link>
        </div>
        <div class="footer-contact">
          <h4>联系方式</h4>
          <p>
            <el-icon><LocationFilled /></el-icon> 广东省惠州市
          </p>
          <p>
            <el-icon><PhoneFilled /></el-icon> 请补充
          </p>
          <p>
            <el-icon><Message /></el-icon> 请补充
          </p>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="footer-inner">
        <span>© {{ currentYear }} 惠州市汇力科技有限公司 版权所有</span>
        <span class="footer-icp">粤ICP备XXXXXXXX号</span>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { LocationFilled, PhoneFilled, Message } from '@element-plus/icons-vue'

const currentYear = computed(() => new Date().getFullYear())
</script>

<style lang="scss" scoped>
.app-footer {
  background: linear-gradient(180deg, #16162a 0%, #0f0f1f 100%);
  color: #c0c0cf;
}

.footer-top {
  padding: 60px 24px 40px;
}

.footer-inner {
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 60px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}

.footer-brand {
  .brand-logo {
    font-size: 22px;
    font-weight: 700;
    color: #fff;
    letter-spacing: 3px;
    margin-bottom: 16px;
  }

  .brand-desc {
    font-size: 14px;
    line-height: 1.8;
    color: #8c8c9a;
    max-width: 380px;
  }
}

.footer-links,
.footer-contact {
  h4 {
    font-size: 15px;
    font-weight: 600;
    color: #fff;
    margin-bottom: 20px;
    padding-bottom: 12px;
    position: relative;

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 28px;
      height: 2px;
      background: linear-gradient(90deg, #e8c16d, transparent);
    }
  }
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 12px;

  a {
    font-size: 14px;
    color: #8c8c9a;
    text-decoration: none;
    transition: all 0.3s ease;

    &:hover {
      color: #e8c16d;
      padding-left: 6px;
    }
  }
}

.footer-contact {
  display: flex;
  flex-direction: column;
  gap: 14px;

  p {
    font-size: 14px;
    color: #8c8c9a;
    display: flex;
    align-items: center;
    gap: 10px;

    .el-icon {
      color: #e8c16d;
      font-size: 16px;
    }
  }
}

.footer-bottom {
  padding: 20px 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);

  .footer-inner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 1280px;
    margin: 0 auto;
    font-size: 13px;
    color: #6c6c7a;

    @media (max-width: 768px) {
      flex-direction: column;
      gap: 8px;
      text-align: center;
    }
  }
}
</style>
