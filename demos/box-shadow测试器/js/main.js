        // 控制range的value值显示
        let oBox = document.querySelector('#testBox')
        let oControlList = document.querySelector('#controlList')
        let aChk = document.querySelectorAll('input[type="checkbox"]')
        aChk[1].checked = true
        let aRange = document.querySelectorAll('input[type="range"]')
        let x = aRange[0]
        let y = aRange[1]
        let fuzzy = aRange[2]
        let spread = aRange[3]
        let red = aRange[4]
        let green = aRange[5]
        let blue = aRange[6]
        let alpha = aRange[7]

        let isInset = false

        for (let i = 0; i < aChk.length; i++) {
            aChk[i].onchange = function (e) {
                isInset = Boolean(this.value)
                console.log(isInset)
                aChk[0].checked = isInset
                aChk[1].checked = !isInset
                let cssText
                if (isInset) {
                    cssText =
                        `inset ${x.value}px ${y.value}px ${fuzzy.value}px ${spread.value}px rgba(${red.value},${green.value},${blue.value},${alpha.value})`
                } else {
                    cssText =
                        `${x.value}px ${y.value}px ${fuzzy.value}px ${spread.value}px rgba(${red.value},${green.value},${blue.value},${alpha.value})`
                }
                oBox.style.boxShadow = cssText
            }
        }

        oControlList.addEventListener('input', function (e) {
            let el = e.target

            if (el.type === 'range') {
                let oSpan = el.parentNode.querySelectorAll('span')[1]
                let val = el.value
                oSpan.innerText = val
                let cssText
                if (isInset) {
                    cssText =
                        `inset ${x.value}px ${y.value}px ${fuzzy.value}px ${spread.value}px rgba(${red.value},${green.value},${blue.value},${alpha.value})`
                } else {
                    cssText =
                        `${x.value}px ${y.value}px ${fuzzy.value}px ${spread.value}px rgba(${red.value},${green.value},${blue.value},${alpha.value})`
                }
                oBox.style.boxShadow = cssText
            }
        }, {
            passive: true,
            capture: false
        })
    
