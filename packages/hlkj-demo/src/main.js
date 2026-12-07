import { createApp } from 'vue'

import './utils/rem'

import Cookies from 'js-cookie'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import locale from 'element-plus/es/locale/lang/zh-cn'

import '@/assets/styles/index.scss'

import App from './App'
import store from './store'
import router from './router'
import directive from './directive'

import plugins from './plugins'

import 'virtual:svg-icons-register'
import SvgIcon from '@/components/SvgIcon'
import elementIcons from '@/components/SvgIcon/svgicon'

import './permission'

const app = createApp(App)

app.use(router)
app.use(store)
app.use(plugins)
app.use(elementIcons)
app.component('SvgIcon', SvgIcon)

directive(app)

app.use(ElementPlus, {
  locale: locale,
  size: Cookies.get('size') || 'default',
})

import { ElTable, ElTableColumn } from 'element-plus'
const patchResizable = (comp) => {
  if (!comp?.props?.resizable) return
  comp.props.resizable = { ...comp.props.resizable, default: false }
}
patchResizable(ElTable)
patchResizable(ElTableColumn)

app.mount('#app')
