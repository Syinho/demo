			//#region 1. 元素与状态
			let oApp = document.querySelector('#app')
			let cvs = document.querySelector('#cvs')
			let ctx = cvs.getContext('2d')
			let colorBtn = document.querySelector('#colorBtn')
			let eraserBtn = document.querySelector('#eraserBtn')
			let undoBtn = document.querySelector('#undoBtn')
			let redoBtn = document.querySelector('#redoBtn')
			let clearBtn = document.querySelector('#clearBtn')
			let saveBtn = document.querySelector('#saveBtn')
			let hint = document.querySelector('#hint')
			let statusText = document.querySelector('#statusText')
			let cursor = document.querySelector('#cursor')
			let aSizeBtn = document.querySelectorAll('.size-btn')

			let penColor = '#111827'
			let penWidth = 6
			let tool = 'pen' // pen | eraser
			let ops = [] // 全部操作记录
			let opIndex = 0 // 已生效的操作数
			let activePointerId = null
			let currentStroke = null
			let resizeFrame = 0
			//#endregion

			//#region 2. 画布尺寸
			function resizeCanvas() {
				let dpr = window.devicePixelRatio || 1
				let width = cvs.clientWidth
				let height = cvs.clientHeight
				cvs.width = Math.round(width * dpr)
				cvs.height = Math.round(height * dpr)
				// 位图按 dpr 放大，绘制坐标仍是 CSS 像素
				ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
			}

			function handleResize() {
				window.cancelAnimationFrame(resizeFrame)
				resizeFrame = window.requestAnimationFrame(function () {
					resizeCanvas()
					replay()
				})
			}
			//#endregion

			//#region 3. 笔画模型
			function getEraserWidth() {
				let minWidth = 16
				let maxWidth = 44
				// 橡皮擦比笔触粗，但不过分
				return Math.min(Math.max(penWidth * 3, minWidth), maxWidth)
			}

			function applyStrokeStyle(stroke) {
				ctx.globalCompositeOperation = stroke.composite
				ctx.strokeStyle = stroke.color
				ctx.lineWidth = stroke.width
				ctx.lineCap = 'round'
				ctx.lineJoin = 'round'
			}

			function beginStroke(point) {
				let isEraser = tool === 'eraser'
				let width = isEraser ? getEraserWidth() : penWidth
				let stroke = {
					type: 'stroke',
					color: isEraser ? '#000000' : penColor,
					width: width,
					composite: isEraser ? 'destination-out' : 'source-over',
					points: [point]
				}

				currentStroke = stroke
				applyStrokeStyle(stroke)
				// 点一下也要留笔迹
				ctx.beginPath()
				ctx.moveTo(point.x, point.y)
				ctx.lineTo(point.x, point.y)
				ctx.stroke()
			}

			function extendStroke(point) {
				let points = currentStroke.points
				let last = points[points.length - 1]
				ctx.beginPath()
				ctx.moveTo(last.x, last.y)
				ctx.lineTo(point.x, point.y)
				ctx.stroke()
				points.push(point)
			}

			function finishStroke() {
				if (currentStroke) {
					commitOp(currentStroke)
					currentStroke = null
				}
			}
			//#endregion

			//#region 4. 重绘与撤销
			function clearBitmap() {
				ctx.save()
				ctx.setTransform(1, 0, 0, 1, 0, 0)
				ctx.clearRect(0, 0, cvs.width, cvs.height)
				ctx.restore()
			}

			function paintStroke(stroke) {
				let points = stroke.points
				applyStrokeStyle(stroke)
				ctx.beginPath()
				points.forEach((point, index) => {
					if (index === 0) {
						ctx.moveTo(point.x, point.y)
					} else {
						ctx.lineTo(point.x, point.y)
					}
				})
				if (points.length === 1) {
					ctx.lineTo(points[0].x, points[0].y)
				}
				ctx.stroke()
			}

			function replay() {
				clearBitmap()
				ops.slice(0, opIndex).forEach((op) => {
					if (op.type === 'clear') {
						clearBitmap()
					} else {
						paintStroke(op)
					}
				})
			}

			function commitOp(op) {
				ops = ops.slice(0, opIndex)
				ops.push(op)
				opIndex = ops.length
				updateHistoryButtons()
			}

			function undo() {
				if (opIndex > 0) {
					opIndex -= 1
					replay()
					updateHistoryButtons()
				}
			}

			function redo() {
				if (opIndex < ops.length) {
					opIndex += 1
					replay()
					updateHistoryButtons()
				}
			}

			function clearCanvas() {
				commitOp({ type: 'clear' })
				replay()
			}

			function updateHistoryButtons() {
				undoBtn.disabled = opIndex === 0
				redoBtn.disabled = opIndex >= ops.length
			}
			//#endregion

			//#region 5. 指针事件
			function getCanvasPoint(e) {
				let rect = cvs.getBoundingClientRect()
				return { x: e.clientX - rect.left, y: e.clientY - rect.top }
			}

			function canStartStroke(e) {
				let isSinglePointer = activePointerId === null
				let isLeftButton = e.pointerType !== 'mouse' || e.button === 0
				return isSinglePointer && isLeftButton
			}

			function onPointerDown(e) {
				if (canStartStroke(e)) {
					activePointerId = e.pointerId
					try {
						cvs.setPointerCapture(e.pointerId)
					} catch (err) {
						// 指针已释放时忽略
					}
					hint.classList.add('is-hidden')
					let point = getCanvasPoint(e)
					positionCursor(point)
					beginStroke(point)
				}
			}

			function onPointerMove(e) {
				let isActivePointer = e.pointerId === activePointerId
				let point = getCanvasPoint(e)
				positionCursor(point)
				if (isActivePointer && currentStroke) {
					extendStroke(point)
				}
			}

			function onPointerEnd(e) {
				if (e.pointerId === activePointerId) {
					finishStroke()
					activePointerId = null
				}
				// 手指抬起后没有悬停，收起光圈
				if (e.pointerType !== 'mouse') {
					hideCursor()
				}
			}
			//#endregion

			//#region 6. 画笔光标
			function getCursorSize() {
				let isEraser = tool === 'eraser'
				// 细笔也留出能看清的最小圈
				return isEraser ? getEraserWidth() : Math.max(penWidth + 2, 9)
			}

			function positionCursor(point) {
				let cvsRect = cvs.getBoundingClientRect()
				let appRect = oApp.getBoundingClientRect()
				let isEraser = tool === 'eraser'
				let size = getCursorSize()
				// 拖到画布外就把光圈收起来
				let isInside = point.x >= 0 && point.y >= 0 && point.x <= cvs.clientWidth && point.y <= cvs.clientHeight

				if (isInside) {
					let x = cvsRect.left - appRect.left + point.x - size / 2
					let y = cvsRect.top - appRect.top + point.y - size / 2
					cursor.style.width = size + 'px'
					cursor.style.height = size + 'px'
					cursor.style.transform = `translate(${x}px, ${y}px)`
					cursor.classList.toggle('is-eraser', isEraser)
					cursor.classList.add('is-visible')
				} else {
					hideCursor()
				}
			}

			function hideCursor() {
				cursor.classList.remove('is-visible')
			}
			//#endregion

			//#region 7. 工具状态
			function updateStatus() {
				let label = penWidth + ' px · ' + penColor
				if (tool === 'eraser') {
					label = '橡皮擦 ' + getEraserWidth() + ' px'
				}
				statusText.textContent = label
			}

			function setTool(next) {
				tool = next
				let isEraser = tool === 'eraser'
				eraserBtn.classList.toggle('is-active', isEraser)
				eraserBtn.setAttribute('aria-pressed', String(isEraser))
				updateStatus()
			}

			function setWidth(next) {
				penWidth = next
				aSizeBtn.forEach((btn) => {
					let isActive = Number(btn.dataset.width) === next
					btn.classList.toggle('is-active', isActive)
					btn.setAttribute('aria-pressed', String(isActive))
				})
				updateStatus()
			}

			function setColor(next) {
				penColor = next
				document.documentElement.style.setProperty('--pc', next)
				updateStatus()
			}
			//#endregion

			//#region 8. 颜色选择器
			function toHexColor(rgba) {
				let parts = [Math.round(rgba[0]), Math.round(rgba[1]), Math.round(rgba[2])]
				let hex = parts
					.map((value) => {
						return value.toString(16).padStart(2, '0')
					})
					.join('')
				return '#' + hex
			}

			function createPickr() {
				let picker = window.Pickr.create({
					el: '#colorBtn',
					useAsButton: true,
					theme: 'nano',
					default: penColor,
					position: 'top',
					swatches: ['#111827', '#6b7280', '#ef4444', '#f97316', '#eab308', '#22c55e', '#14b8a6', '#3b82f6', '#6366f1', '#a855f7', '#ec4899', '#ffffff'],
					components: {
						preview: true,
						opacity: false,
						hue: true,
						interaction: {
							hex: true,
							input: true,
							save: true
						}
					}
				})

				picker.on('change', function (color) {
					setColor(toHexColor(color.toRGBA()))
					if (tool !== 'pen') {
						setTool('pen')
					}
				})

				picker.on('save', function () {
					picker.hide()
				})
			}

			// 离线或路径失效时退回系统取色器
			function createNativePicker() {
				let input = document.createElement('input')
				input.type = 'color'
				input.className = 'native-picker'
				input.value = penColor
				document.body.appendChild(input)

				colorBtn.addEventListener('click', function () {
					input.click()
				})

				input.addEventListener('input', function () {
					setColor(input.value)
				})
			}

			function initPicker() {
				if (typeof window.Pickr === 'function') {
					createPickr()
				} else {
					createNativePicker()
				}
			}
			//#endregion

			//#region 9. 保存与快捷键
			function padNumber(value) {
				return String(value).padStart(2, '0')
			}

			function formatStamp(date) {
				let datePart = date.getFullYear() + padNumber(date.getMonth() + 1) + padNumber(date.getDate())
				let timePart = padNumber(date.getHours()) + padNumber(date.getMinutes())
				return datePart + '-' + timePart
			}

			function saveImage() {
				let out = document.createElement('canvas')
				out.width = cvs.width
				out.height = cvs.height
				let outCtx = out.getContext('2d')
				// 导出补白底，避免透明 PNG 看着像黑底
				outCtx.fillStyle = '#ffffff'
				outCtx.fillRect(0, 0, out.width, out.height)
				outCtx.drawImage(cvs, 0, 0)

				let link = document.createElement('a')
				link.download = 'drawing-' + formatStamp(new Date()) + '.png'
				link.href = out.toDataURL('image/png')
				link.click()
			}

			function onKeyDown(e) {
				let key = e.key.toLowerCase()
				let isMod = e.ctrlKey || e.metaKey
				let isTyping = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement
				let isUndoKey = isMod && key === 'z' && !e.shiftKey
				let isRedoKey = isMod && (key === 'y' || (key === 'z' && e.shiftKey))
				let isSaveKey = isMod && key === 's'
				let isEraserKey = !isMod && key === 'e'
				let isPenKey = !isMod && key === 'b'
				let sizeIndex = Number(key) - 1
				let isSizeKey = !isMod && sizeIndex >= 0 && sizeIndex < aSizeBtn.length

				// 拾色器里输入色值时不要抢按键
				if (isTyping) {
					isUndoKey = false
					isRedoKey = false
					isSaveKey = false
					isEraserKey = false
					isPenKey = false
					isSizeKey = false
				}

				if (isUndoKey) {
					e.preventDefault()
					undo()
				} else if (isRedoKey) {
					e.preventDefault()
					redo()
				} else if (isSaveKey) {
					e.preventDefault()
					saveImage()
				} else if (isEraserKey) {
					setTool('eraser')
				} else if (isPenKey) {
					setTool('pen')
				} else if (isSizeKey) {
					setWidth(Number(aSizeBtn[sizeIndex].dataset.width))
					setTool('pen')
				}
			}
			//#endregion

			//#region 10. 初始化
			resizeCanvas()
			setWidth(penWidth)
			setTool('pen')
			setColor(penColor)
			initPicker()
			updateHistoryButtons()

			cvs.addEventListener('pointerdown', onPointerDown)
			cvs.addEventListener('pointermove', onPointerMove)
			cvs.addEventListener('pointerup', onPointerEnd)
			cvs.addEventListener('pointercancel', onPointerEnd)
			cvs.addEventListener('pointerleave', hideCursor)
			cvs.addEventListener('contextmenu', function (e) {
				e.preventDefault()
			})

			eraserBtn.addEventListener('click', function () {
				let nextTool = tool === 'eraser' ? 'pen' : 'eraser'
				setTool(nextTool)
			})

			aSizeBtn.forEach((btn) => {
				btn.addEventListener('click', function () {
					setWidth(Number(btn.dataset.width))
					setTool('pen')
				})
			})

			undoBtn.addEventListener('click', undo)
			redoBtn.addEventListener('click', redo)
			clearBtn.addEventListener('click', clearCanvas)
			saveBtn.addEventListener('click', saveImage)
			document.addEventListener('keydown', onKeyDown)
			window.addEventListener('resize', handleResize)
			window.addEventListener('orientationchange', handleResize)
			//#endregion
		
