import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css' // 引入 Cesium 样式

// 设置 Cesium Ion 访问令牌
Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJlOGZmMmQzOS1lMDYxLTRmNjktYjg4Ny1mOTJkMTAwYzY4ZTkiLCJpZCI6MzQxMzIzLCJpYXQiOjE3NTc5MDUxNzF9.35KTV0MKyROJh2t2RPvpcFn3z_hUnL1r6UaNLIHn6uE' // 替换为你的实际 token

createApp(App).mount('#app')
