        let cvs = document.querySelector('#cvs')
        let ctx = cvs.getContext('2d')
        // 设定绘制图片的宽度和高度
        let width = 100
        // 图片的标识
        let index = 0
        // 设置起始位置
        let left = 0
        // 绘制飞鸟
        setInterval(() => {
            ctx.clearRect(0, 0, cvs.width, cvs.height)
            let oImg = document.createElement('img')
            oImg.src = './img/q_r' + (index % 8 + 1) + '.jpg'
            oImg.onload = function () {
                let height = this.height / this.width * 100
                ctx.drawImage(oImg, left += 10, (cvs.height - height) / 2, width, height)
            }
            index++
        }, 1000 / 10);
    
