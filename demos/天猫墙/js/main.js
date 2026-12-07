        let oUl = document.querySelector('ul')
        let aLi = oUl.querySelectorAll('li')
        // 1. 完成html骨架

        aLi.forEach((item, index, arr) => {
            if (index === 23) {
                let oImg = item.querySelector('img')
                oImg.src = './img/refresh.png'
                return
            }
            let oFront = item.querySelector('.front')
            let oFrontImg = oFront.querySelector('img')
            let oBack = item.querySelector('.back')
            let oBackImg = oBack.querySelector('img')
            // oFront.style.transition = oBack.style.transition = 'transform .5s'
            oFrontImg.src = './img/icon' + (index * 2 + 1) + '.jpg'
            oBackImg.src = './img/icon' + (index * 2 + 2) + '.jpg'
            if (index === 22) {
                oBackImg.src = './img/icon1.jpg'
            }

        })

        // 3.设置control-btn的样式
        let oBtn = document.querySelector('.control-btn')
        let oContainer = oBtn.querySelector('.li-container')
        let oImg = oBtn.querySelector('img')
        let oSpan = oBtn.querySelector('span')
        // 状态变量
        let deg = 0
        let liDeg = 0
        // 常规设置
        oBtn.style.transition = 'background-color .5s'
        oSpan.style.transition = 'color .5s'
        oBtn.onmouseenter = function () {
            oImg.src = './img/refresh-white.png'
            oBtn.style.backgroundColor = 'red'
            oSpan.style.color = 'white'
        }

        oBtn.onmouseleave = function () {
            oImg.src = './img/refresh.png'
            oBtn.style.backgroundColor = '#fff'
            oSpan.style.color = 'black'
        }

        oBtn.onclick = function () {
            deg += 360
            liDeg -= 180
            oContainer.style.transition = 'transform .5s'
            oContainer.style.transform = 'rotateZ(' + deg + 'deg)'
            // 4.点击后所有的都翻转
            aLi.forEach((item, index, arr) => {
                // 5.按次序点击
                if (index === 23) {
                    return
                }
                let oContainer = item.querySelector('.li-container')
                let idx = index + (Math.floor(index / 6)) * -5
                oContainer.style.transition = 'transform .5s ' + (idx * 100) + 'ms'
                oContainer.style.transform = 'rotateY(' + liDeg + 'deg)'
            })
        }
    
