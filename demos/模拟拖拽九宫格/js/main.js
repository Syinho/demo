        window.onload = function () {
            let canMove = true
            let oUl = document.getElementById('container')
            let aLi = oUl.getElementsByTagName('li')

            function debounce(fn, delay) {
                let timer = null
                return function () {
                    let _this = this
                    let args = arguments
                    if (timer) {
                        clearTimeout(timer)
                        timer = null
                    }
                    timer = setTimeout(() => {
                        fn.apply(_this, args)
                    }, delay)
                }
            }

            function throttle(fn, delay) {
                let timeStamp = Date.now()
                return function () {
                    let _this = this
                    let args = arguments
                    if (Date.now() - timeStamp >= delay) {
                        fn.apply(_this, args)
                        timeStamp = Date.now()
                    }
                }
            }



            for (let i = 0; i < aLi.length; i++) {
                aLi[i].onmousedown = function (e) {
                    if (canMove) {
                        canMove = false
                        let initItem = this
                        let initX = e.offsetX
                        let initY = e.offsetY
                        let initItemX = this.offsetLeft
                        let initItemY = this.offsetTop
                        let cloneInitItem = this.cloneNode(true)
                        cloneInitItem.className += ' clone'
                        cloneInitItem.style.top = this.offsetTop + 'px'
                        cloneInitItem.style.left = this.offsetLeft + 'px'
                        initItem.innerHTML = ''
                        oUl.appendChild(cloneInitItem)

                        oUl.onmousemove = function (e) {
                            e.preventDefault()
                            let curX = e.pageX - this.offsetLeft - initX
                            let curY = e.pageY - this.offsetTop - initY
                            // console.log(`${curX}:${curY}`)
                            cloneInitItem.style.top = curY + 'px'
                            cloneInitItem.style.left = curX + 'px'
                        }

                        cloneInitItem.onmouseup = function (e) {
                            oUl.onmousemove = null
                            e.preventDefault()
                            let minDis = 1000
                            let targetItem
                            let curX = cloneInitItem.offsetLeft
                            let curY = cloneInitItem.offsetTop

                            for (let i = 0; i < aLi.length - 1; i++) {
                                let dis = calcDis(cloneInitItem, aLi[i])
                                if (dis < minDis) {
                                    minDis = dis
                                    targetItem = aLi[i]
                                }
                            }
                            if (targetItem !== initItem) {
                                let cloneTargetItem = targetItem.cloneNode(true)
                                let targetX = targetItem.offsetLeft
                                let targetY = targetItem.offsetTop
                                cloneTargetItem.className += ' clone'
                                cloneTargetItem.style.top = targetX + 'px'
                                cloneTargetItem.style.left = targetY + 'px'
                                oUl.appendChild(cloneTargetItem)
                                targetItem.innerHTML = ''

                                setAnimationAndRemoveCloneItem(cloneInitItem, targetItem, curX, curY, targetX, targetY,
                                    'cloneInitItemMove')
                                setAnimationAndRemoveCloneItem(cloneTargetItem, initItem, targetX, targetY, initItemX, initItemY,
                                    'cloneTargetItemMove')
                            } else {
                                setAnimationAndRemoveCloneItem(cloneInitItem, initItem, curX, curY, initItemX, initItemY,
                                    'loneInitItemMove')
                            }

                            function calcDis(clone, target) {
                                let disX = clone.offsetLeft - target.offsetLeft
                                let disY = clone.offsetTop - target.offsetTop
                                return Math.sqrt(disX ** 2 + disY ** 2)
                            }

                            function setAnimationAndRemoveCloneItem(cloneItem, targetItem, startX, startY, endX, endY,
                                animationName) {
                                console.log(arguments)
                                let oStyle = document.createElement('style')
                                oStyle.innerHTML =
                                    `@keyframes ${animationName}{0%{top:${startY}px;left:${startX}px;}100%{top:${endY}px;left:${endX}px;}}`
                                document.head.appendChild(oStyle)
                                cloneItem.setAttribute('style', `animation:${animationName} .5s ease-in`)

                                cloneItem.addEventListener('animationend', (e) => {
                                    console.log(`动画执行结束`)
                                    targetItem.innerHTML = cloneItem.innerHTML
                                    oUl.removeChild(cloneItem)
                                    oStyle.parentNode.removeChild(oStyle)
                                    canMove = true
                                }, false)
                            }
                        }
                    }
                }
            }
        }
    
