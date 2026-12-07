# demo
some simple animation exercises

每个 demo 一个目录，预览地址 `https://syinho.github.io/demo/demos/<名字>/`，本地 `npm run dev` 起 Vite（改文件自动刷新，根路径列出全部 demo），也可以直接打开 `demos/<名字>/index.html`。公共资源在 `public/`，第三方库在 `public/vendor/`。

## Canvas

- [canvas画板](https://syinho.github.io/demo/demos/canvas画板/)
- [canvas时钟](https://syinho.github.io/demo/demos/canvas时钟/)
- [加刻度canvas时钟](https://syinho.github.io/demo/demos/加刻度canvas时钟/)
- [canvas刮刮卡](https://syinho.github.io/demo/demos/canvas刮刮卡/)
- [canvas灰阶过滤器](https://syinho.github.io/demo/demos/canvas灰阶过滤器/)
- [canvas马赛克制作](https://syinho.github.io/demo/demos/canvas马赛克制作/)
- [canvas飞鸟](https://syinho.github.io/demo/demos/canvas飞鸟/)
- [气泡](https://syinho.github.io/demo/demos/气泡/)
- [利用canvas绘制鼠标](https://syinho.github.io/demo/demos/利用canvas绘制鼠标/)

## 动效

- [删除按钮](https://syinho.github.io/demo/demos/删除按钮/)
- [幽灵按钮](https://syinho.github.io/demo/demos/幽灵按钮/)
- [透明立方体](https://syinho.github.io/demo/demos/透明立方体/)
- [3D立方体相册](https://syinho.github.io/demo/demos/3D立方体相册/)
- [旋转相册](https://syinho.github.io/demo/demos/旋转相册/)
- [开机动画loading向上跳动](https://syinho.github.io/demo/demos/开机动画loading/)
- [打字机效果](https://syinho.github.io/demo/demos/打字机效果/)
- [box-shadow测试器](https://syinho.github.io/demo/demos/box-shadow测试器/)
- [修改鼠标样式](https://syinho.github.io/demo/demos/修改鼠标样式/)
- [js控制的风车动画](https://syinho.github.io/demo/demos/风车动画/)
- [可乐瓶子](https://syinho.github.io/demo/demos/可乐瓶子/)
- [天猫墙](https://syinho.github.io/demo/demos/天猫墙/)
  - 难点在于对于[0-22]的数组，如何拟定函数使
    - 序号0，返回0
    - 序号1，6返回1
    - 序号2，7，12返回3
    - 序号3，8，13，18返回3
    - 序号4，9，14，19返回4
    - ...
  - 通过画坐标轴图样发现它们都是一次函数图样，得到函数 `y=x+(Math.floor(x/6))*-5`

## 组件

- [轮播图](https://syinho.github.io/demo/demos/轮播图/)
- [轮播图swiper.js的封装](https://syinho.github.io/demo/demos/轮播图swiper封装/)
- [日历](https://syinho.github.io/demo/demos/日历/)
- [扇形导航](https://syinho.github.io/demo/demos/扇形导航/)
- [jquery九宫格，允许随意交换位置](https://syinho.github.io/demo/demos/jquery九宫格/)
- [使用mousedown，mousemove，mouseup模拟拖拽](https://syinho.github.io/demo/demos/模拟拖拽九宫格/)
- [cropperjs写的头像裁剪](https://syinho.github.io/demo/demos/cropperjs头像裁剪/)
- [阅读协议](https://syinho.github.io/demo/demos/阅读协议/)

## 练习

- [美团官网头部导航栏](https://syinho.github.io/demo/demos/美团首页头部/)
- [响应式登录页](https://syinho.github.io/demo/demos/响应式登录页/)
- [404动画页](https://syinho.github.io/demo/demos/404动画页/)
- [iconfont图标库](https://syinho.github.io/demo/demos/iconfont图标库/)
