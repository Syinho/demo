        let cvs = document.querySelector('#cvs')
        let ctx = cvs.getContext('2d')
        // 设置背景文字或图片
        // let fs = 100
        // ctx.font = '100px bold Arial'
        // while (ctx.measureText('恭喜中奖').width > 400) {
        //     fs--
        //     ctx.font = fs + 'px bold Arial'
        // }
        // ctx.fillStyle = '#de3f7c'
        // ctx.textAlign = 'center'
        // ctx.textBaseLine = 'middle'
        // ctx.fillText('恭喜中奖', 400, 300)

        // 不可以设置文字，它会被认为是目标图形的一部分
        // 也不可以设置图片，他也会被认为是目标图形的一部分
        // 通过设置背景图来达到目的

        // let oImg = document.createElement('img')
        // oImg.src = '../img/img (3).jpeg'
        // oImg.onload = function () {
        //     ctx.drawImage(oImg, 0, 0, cvs.width, cvs.height)
        // }

        // 设置覆盖
        ctx.fillStyle = '#4f383e'
        ctx.fillRect(0, 0, cvs.width, cvs.height)

        ctx.globalCompositeOperation = 'destination-out'

        // 设置刮刮卡
        let isDown = false
        cvs.onmousedown = function (e) {
            isDown = true
            ctx.beginPath()
            ctx.lineWidth = 15
            ctx.lineCap = 'round'
            ctx.strokeStyle = ''
            ctx.moveTo(e.offsetX, e.offsetY)
        }
        cvs.onmousemove = function (e) {
            if (!isDown) return
            ctx.lineTo(e.offsetX, e.offsetY)
            ctx.stroke()
        }
        cvs.onmouseup = function (e) {
            isDown = false
        }
    
