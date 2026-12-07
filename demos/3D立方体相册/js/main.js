        let oApp = document.querySelector('#app')
        let oUl = document.querySelector('ul')
        let aLi = oUl.querySelectorAll('li')
        let aImg = oUl.querySelectorAll('img')

        aLi.forEach((item, index, arr) => {
            if (index < 6) {
                item.style.backgroundColor = 'rgba(' + randomColor() + ',.3)'
            } else {
                item.style.backgroundColor = 'rgb(' + randomColor() + ')'
            }
        })
        let deg = 0
        setInterval(() => {
            deg += 1
            oUl.style.transform = `rotateX(${deg}deg) rotateY(${deg}deg)`
        }, 1000 / 60);

        function randomColor() {
            let c1 = Math.floor(Math.random() * 256)
            let c2 = Math.floor(Math.random() * 256)
            let c3 = Math.floor(Math.random() * 256)
            return `${c1},${c2},${c3}`
        }
    
