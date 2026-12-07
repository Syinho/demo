        window.onload = function () {
            let canMove = true
            let oUl = document.getElementById('container')
            let aItem = Array.prototype.slice.call(oUl.getElementsByTagName('li'))
            let drag = null
            let animating = 0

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

            /* 页面坐标转容器坐标，去掉边框 */
            function getLocalPoint(e) {
                let rect = oUl.getBoundingClientRect()
                return {
                    x: e.clientX - rect.left - oUl.clientLeft,
                    y: e.clientY - rect.top - oUl.clientTop
                }
            }

            function isInsideBoard(point) {
                return point.x >= 0 && point.y >= 0 && point.x <= oUl.clientWidth && point.y <= oUl.clientHeight
            }

            function getCenter(el) {
                return {
                    x: el.offsetLeft + el.offsetWidth / 2,
                    y: el.offsetTop + el.offsetHeight / 2
                }
            }

            /* 只在固定的 9 个格子里找 */
            function findNearestItem(point) {
                let minDis = Infinity
                let nearest = null
                aItem.forEach(function (item) {
                    let center = getCenter(item)
                    let dis = Math.hypot(center.x - point.x, center.y - point.y)
                    if (dis < minDis) {
                        minDis = dis
                        nearest = item
                    }
                })
                return nearest
            }

            /* 克隆块滑到目标位置，结束时回调 */
            function animateClone(cloneItem, endX, endY, onDone) {
                let name = 'move-' + Date.now() + '-' + Math.floor(Math.random() * 1000)
                let startX = cloneItem.offsetLeft
                let startY = cloneItem.offsetTop
                let oStyle = document.createElement('style')
                oStyle.innerHTML =
                    '@keyframes ' + name + '{0%{left:' + startX + 'px;top:' + startY + 'px;}100%{left:' + endX + 'px;top:' + endY + 'px;}}'
                document.head.appendChild(oStyle)
                cloneItem.style.animation = name + ' .35s ease-out'
                let isDone = false

                function finish() {
                    if (isDone) {
                        return
                    }
                    isDone = true
                    if (cloneItem.parentNode) {
                        cloneItem.parentNode.removeChild(cloneItem)
                    }
                    if (oStyle.parentNode) {
                        oStyle.parentNode.removeChild(oStyle)
                    }
                    onDone()
                    animating -= 1
                    if (animating <= 0) {
                        animating = 0
                        canMove = true
                    }
                }

                cloneItem.addEventListener('animationend', finish)
                /* 动画事件丢了也收尾 */
                setTimeout(finish, 450)
            }

            function startDrag(item, e) {
                let itemRect = item.getBoundingClientRect()
                let clone = item.cloneNode(true)
                clone.className += ' clone'
                clone.style.left = item.offsetLeft + 'px'
                clone.style.top = item.offsetTop + 'px'
                oUl.appendChild(clone)

                drag = {
                    item: item,
                    clone: clone,
                    grabX: e.clientX - itemRect.left,
                    grabY: e.clientY - itemRect.top,
                    originX: item.offsetLeft,
                    originY: item.offsetTop
                }
                canMove = false
                item.classList.add('is-empty')
                item.innerHTML = ''

                /* 监听挂 document，拖出容器也不丢 */
                document.addEventListener('mousemove', onDragMove)
                document.addEventListener('mouseup', onDrop)
                document.addEventListener('keydown', onKeyDown)
                window.addEventListener('blur', onWindowBlur)
            }

            function onDragMove(e) {
                if (drag) {
                    let point = getLocalPoint(e)
                    drag.clone.style.left = point.x - drag.grabX + 'px'
                    drag.clone.style.top = point.y - drag.grabY + 'px'
                    e.preventDefault()
                }
            }

            function onDrop() {
                endDrag(false)
            }

            function onWindowBlur() {
                endDrag(true)
            }

            function onKeyDown(e) {
                if (e.key === 'Escape') {
                    endDrag(true)
                }
            }

            /* 松手统一收尾，多个动画用计数控制 */
            function endDrag(isCancel) {
                document.removeEventListener('mousemove', onDragMove)
                document.removeEventListener('mouseup', onDrop)
                document.removeEventListener('keydown', onKeyDown)
                window.removeEventListener('blur', onWindowBlur)

                if (!drag) {
                    return
                }

                let current = drag
                let clone = current.clone
                drag = null

                let center = {
                    x: clone.offsetLeft + clone.offsetWidth / 2,
                    y: clone.offsetTop + clone.offsetHeight / 2
                }
                let canDrop = !isCancel && isInsideBoard(center)
                let target = canDrop ? findNearestItem(center) : null

                if (!target || target === current.item) {
                    /* 放回原位 */
                    animating += 1
                    animateClone(clone, current.originX, current.originY, function () {
                        current.item.classList.remove('is-empty')
                        current.item.innerHTML = clone.innerHTML
                    })
                } else {
                    /* 和目标格子交换 */
                    let targetClone = target.cloneNode(true)
                    targetClone.className += ' clone'
                    targetClone.style.left = target.offsetLeft + 'px'
                    targetClone.style.top = target.offsetTop + 'px'
                    oUl.appendChild(targetClone)
                    target.classList.add('is-empty')
                    target.innerHTML = ''

                    animating += 2
                    animateClone(clone, target.offsetLeft, target.offsetTop, function () {
                        target.classList.remove('is-empty')
                        target.innerHTML = clone.innerHTML
                    })
                    animateClone(targetClone, current.originX, current.originY, function () {
                        current.item.classList.remove('is-empty')
                        current.item.innerHTML = targetClone.innerHTML
                    })
                }
            }

            aItem.forEach(function (item) {
                item.onmousedown = function (e) {
                    if (canMove) {
                        e.preventDefault()
                        startDrag(item, e)
                    }
                }
            })
        }
