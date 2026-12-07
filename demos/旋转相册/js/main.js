        let oUl = document.querySelector('ul')
        let aLi = oUl.querySelectorAll('li')
        let oBtn = document.querySelector('button')
        let len = aLi.length
        let step = 0
        aLi.forEach((item, index, arr) => {
            item.style.backgroundColor = randomColor()
            item.style.transform = `rotateY(${index*(360/len)}deg) translateZ(500px)`
        })

        oBtn.onclick = function () {
            step += (360 / len)

            aLi.forEach((item, index, arr) => {
                item.style.transform = `rotateY(${index*(360/len)+step}deg) translateZ(500px)`
            })
        }


        function randomColor() {
            let c1 = Math.floor(Math.random() * 256)
            let c2 = Math.floor(Math.random() * 256)
            let c3 = Math.floor(Math.random() * 256)
            return `rgb(${c1},${c2},${c3})`
        }
    
