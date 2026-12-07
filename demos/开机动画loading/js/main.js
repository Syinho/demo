        let oLoading = document.querySelector('#loading')
        let aSpan = oLoading.querySelectorAll('span')
        let len = aSpan.length
        aSpan.forEach((item, index, arr) => {
            item.style.color = color()
            item.style.animationDelay = index * (1500 / len) + 'ms'
        })

        function color() {
            let c1 = Math.floor(Math.random() * 256)
            let c2 = Math.floor(Math.random() * 256)
            let c3 = Math.floor(Math.random() * 256)
            return `rgb(${c1},${c2},${c3})`
        }
    
