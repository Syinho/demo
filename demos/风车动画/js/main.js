        const oBtn = document.querySelector('#btn')
        const oWindmill = document.querySelector('.windmill')
        const oRange = document.querySelector('#range')
        let valid = null
        let timer2 = null
        let deg = 0
        let step = 1
        // let increaseStep = 1
        // let reduceStep=1

        oBtn.addEventListener('click', startAndStop, false)
        oRange.addEventListener('change', changeStep, false)

        function startAndStop() {
            if (!valid) {
                valid = setInterval(() => {
                    if (timer2) {
                        if (step === 1 && deg % 45 === 0) {
                            clearInterval(timer2)
                            timer2 = null
                            step = 0
                            console.log(`deg%90===0`)

                            clearInterval(valid)
                            valid = null
                        }
                    }
                    deg += step
                    if (deg >= 360) deg = 0
                    oWindmill.style.transform = "rotateZ(" + deg + 'deg' + ")"
                }, 1000 / 60)
            } else {
                timer2 = setInterval(() => {
                    if (step > 1) {
                        --step
                    } else {
                        step = 1
                    }
                    console.log(`step:${step}`)
                }, 500);
            }
        }

        function changeStep(e) {
            console.log(`重新设置转动频率`)
            if (timer2) return
            step = Number(e.target.value)
        }
    
