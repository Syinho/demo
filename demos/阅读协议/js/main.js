        function countDown() {
            let oBtn = document.querySelector('#btn')
            let second = 10
            let timer1 = setTimeout(() => {
                timer1 = null
                let timer2 = setInterval(() => {
                    --second
                    if (second >= 1) {
                        oBtn.value = '同意协议(' + second + 's)'
                    } else if (second === 0) {
                        oBtn.value = '同意协议'
                        oBtn.disabled = false
                        clearInterval(timer2)
                    }
                }, 1000)
            }, 1000)
        }
        countDown()
    
