        new Swiper('#swiper-container', {
            loop: true, // 是否无缝滚动, 默认值为true
            auto: true, // 是否自动播放, 默认值为true
            delay: 3000, // 自动播放的间隔, 默认值为3000
            pagination: true, // 是否需要显示底部导航点
            // 图片地址对象, 必需
            images: ['./img/1.jpg', './img/2.jpg', './img/3.jpg', './img/4.jpg', './img/5.jpg']
        })
    
