        // 获取元素
        let oMainBtn = document.querySelector('.mainBtn')
        let oSubBtn = document.querySelector('.subBtn')
        let aLiBtn = oSubBtn.querySelectorAll('li')


        // 状态变量
        let isOpen = false
        // 主按钮点击旋转
        let btnDeg = 0
        oMainBtn.onclick = function (e) {
            isOpen = !isOpen
            btnDeg += 360
            this.style.transform = 'rotateZ(' + btnDeg + 'deg)'

            // 副按钮飞出
            if (isOpen) {
                for (let i = 0; i < 5; i++) {
                    aLiBtn[i].style.transition = 'transform .5s ease '+i*50+'ms'
                    aLiBtn[i].style.transform = `translate(-${208*Math.sin(Math.PI/180*22.5*i)}px,-${208*Math.cos(Math.PI/180*22.5*i)}px) rotateZ(720deg)`
                }
            }else{
                for (let i = 0; i < 5; i++) {
                    aLiBtn[i].style.transition = 'transform .5s ease '+i*50+'ms'
                    aLiBtn[i].style.transform = `translate(0,0) rotateZ(0deg)`
                }
            }
        }
    
