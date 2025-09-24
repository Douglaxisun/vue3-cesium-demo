<template>
    <div id="cesiumContainer"></div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import * as Cesium from 'cesium'

// 定义北京的坐标位置（经度, 纬度, 高度）
const beijingPosition = Cesium.Cartesian3.fromDegrees(116.4, 39.9, 20000000);

const viewer = ref(null)

onMounted(async () => {
    // 初始化 Cesium Viewer
    viewer.value = new Cesium.Viewer('cesiumContainer', {
        terrainProvider: await Cesium.CesiumTerrainProvider.fromIonAssetId(1), // 使用 Cesium Ion 提供的全球地形
        // 以下配置用于隐藏一些默认的 UI 控件，使界面更简洁
        animation: true, // 隐藏动画控件
        timeline: true, // 隐藏时间线控件
        geocoder: true, // 隐藏地理编码搜索控件
        homeButton: true, // 隐藏主页按钮
        sceneModePicker: true, // 隐藏场景模式选择器（2D/3D）
        baseLayerPicker: true, // 隐藏基础图层选择器
        navigationHelpButton: true, // 隐藏导航帮助按钮
        fullscreenButton: true, // 隐藏全屏按钮
        infoBox: false, // 隐藏信息框
        selectionIndicator: true // 隐藏选择指示器
    })

    // 可选：去除 Cesium 的版权信息显示（根据实际情况考虑是否保留）
    viewer.value._cesiumWidget._creditContainer.style.display = 'none'

    // 创建一个由开发者自己定义的实体
    viewer.value.entities.add({
        // 自定义名称和位置
        name: '华盛顿特区',
        position: Cesium.Cartesian3.fromDegrees(-77.0369, 38.9072, 1000),

        // 自定义图形：一个点
        point: {
            pixelSize: 10,
            color: Cesium.Color.RED,
            outlineColor: Cesium.Color.WHITE,
            outlineWidth: 2
        },

        // 自定义图形：一个标签
        label: {
            text: '华盛顿特区',
            font: '14pt sans-serif',
            pixelOffset: new Cesium.Cartesian2(0, 30), // 标签在点上方的偏移量
            fillColor: Cesium.Color.BLACK,
            outlineColor: Cesium.Color.WHITE,
            outlineWidth: 2
        }
    });


    // 初始化 Viewer 之后，添加北京标记
    viewer.value.entities.add({
        name: '北京', // 实体的名称，点击时会显示在信息框中
        position: Cesium.Cartesian3.fromDegrees(116.4, 39.9, 0), // 北京的经纬度和高度（米）
        point: {
            pixelSize: 10, // 点的大小（像素）
            color: Cesium.Color.RED, // 点的颜色（红色）
            outlineColor: Cesium.Color.WHITE, // 轮廓颜色（白色）
            outlineWidth: 2 // 轮廓宽度
        },
        label: {
            text: '北京', // 标签显示的文本
            font: '14pt sans-serif', // 字体样式
            fillColor: Cesium.Color.BLACK, // 文字填充颜色（黑色）
            outlineColor: Cesium.Color.WHITE, // 文字轮廓颜色（白色）
            outlineWidth: 2, // 文字轮廓宽度
            pixelOffset: new Cesium.Cartesian2(0, -30) // 文本偏移量（向下偏移30像素）
        }
    });

    returnBeijing();

    // 重载Home按钮事件
    // 获取Home按钮的DOM元素
    const homeButton = viewer.value.homeButton.container;
    // 移除Cesium默认的点击事件
    homeButton.onclick = null;
    // 绑定新的点击事件：飞行到北京
    homeButton.addEventListener('click', () => {
        returnBeijing()
    });

})

onUnmounted(() => {
    // 组件卸载时销毁 Viewer，释放资源
    if (viewer.value) {
        viewer.value.destroy()
    }
})

const returnBeijing = (() => {
    viewer.value.camera.flyTo({
        destination: beijingPosition, // 使用上面定义的北京坐标
        duration: 3.0 // 飞行时间（秒）
    });
})
</script>

<style scoped>
#cesiumContainer {
    width: 100vw;
    /* 100% 的视口宽度 */
    height: 100vh;
    /* 100% 的视口高度 */
    position: fixed;
    /* 或者 absolute, 使其脱离文档流并充满屏幕 */
    top: 0;
    left: 0;
}

/* 可选：通过深度选择器隐藏 Cesium 默认的 Logo 等信息 */
:deep(.cesium-viewer-bottom) {
    display: none;
}
</style>