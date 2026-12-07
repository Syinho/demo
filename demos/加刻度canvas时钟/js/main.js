        let cvs = document.querySelector('#cvs')
        let ctx = cvs.getContext('2d')

        let width, height
        // cvs的宽高应该与页面同高
        function init() {
            width = document.documentElement.clientWidth
            height = document.documentElement.clientHeight
            cvs.width = width
            cvs.height = height
        }

        // 计算宽高
        init()
        // 修改坐标点
        ctx.translate(width / 2, height / 2)
        // 视口大小修改后 重新设置cvs的大小和坐标原点
        window.onresize = function () {
            init()
            ctx.translate(w / 2, h / 2)
        }

        // 按每秒60次重绘
        setInterval(() => {
            drawClock(ctx)
        }, 1000 / 60);

        // 绘制时钟
        function drawClock(ctx) {
            // 清除全部图案
            ctx.clearRect(-width / 2, -height / 2, width, height)
            // 绘制背景颜色
            ctx.fillStyle = '#f8d86a'
            ctx.fillRect(-width / 2, -height / 2, width, height)
            // 获取当前时间
            let time = new Date()
            let h = time.getHours()
            let m = time.getMinutes()
            let s = time.getSeconds()

            // 绘制内圆
            ctx.beginPath()
            ctx.lineWidth = 5
            ctx.strokeStyle = '#b7ae8f'
            ctx.moveTo(200, 0)
            ctx.arc(0, 0, 200, 0, Math.PI / 180 * 360, true)
            ctx.stroke()

            // 绘制外圆
            ctx.beginPath()
            ctx.lineWidth = 10
            ctx.moveTo(220, 0)
            ctx.arc(0, 0, 220, 0, Math.PI / 180 * 360, true)
            ctx.stroke()
            // 绘制时钟刻度
            let hourDeg = 30
            for (let i = 0; i < 12; i++) {
                let startX = 165 * Math.cos(Math.PI / 180 * hourDeg * i)
                let startY = 165 * Math.sin(Math.PI / 180 * hourDeg * i)
                let endX = 195 * Math.cos(Math.PI / 180 * hourDeg * i)
                let endY = 195 * Math.sin(Math.PI / 180 * hourDeg * i)
                ctx.beginPath()
                ctx.lineWidth = 5
                ctx.lineCap = 'round'
                ctx.strokeStyle = '#1a3b32'

                ctx.moveTo(startX, startY)
                ctx.lineTo(endX, endY)
                ctx.stroke()
            }

            // 绘制分针刻度
            let minDeg = 6
            for (let i = 0; i < 60; i++) {
                if (i % 5 === 0) continue
                let startX = 180 * Math.cos(Math.PI / 180 * minDeg * i)
                let startY = 180 * Math.sin(Math.PI / 180 * minDeg * i)
                let endX = 195 * Math.cos(Math.PI / 180 * minDeg * i)
                let endY = 195 * Math.sin(Math.PI / 180 * minDeg * i)
                ctx.beginPath()
                ctx.lineWidth = 2
                ctx.lineCap = 'round'
                ctx.strokeStyle = '#5bae23'
                ctx.moveTo(startX, startY)
                ctx.lineTo(endX, endY)
                ctx.stroke()
            }
            // 绘制时间文本
            function drawText() {
                // 绘制文本外框
                ctx.fillStyle='#ccccd6'
                ctx.fillRect(-55,77,110,30)

                let hStr = h.toString().padStart(2, '0')
                let mStr = m.toString().padStart(2, '0')
                let sStr = s.toString().padStart(2, '0')
                let timeStr = `${hStr}:${mStr}:${sStr}`
                let fs = 100
                ctx.font = '100px bold Monospace'
                ctx.fillStyle = '#322f3b'
                while (ctx.measureText(timeStr).width > 100) {
                    fs--
                    ctx.font = fs + 'px bold Monospace'
                }
                ctx.textAlign = 'center'
                ctx.textBaseLine = 'middle'
                ctx.fillText(timeStr, 0, 100)
            }
            drawText()
            // 绘制指针
            function drawTime() {

                // 时针每小时经过30deg 分针每分钟使时针经过30/60deg 秒针每秒使时针经过30/60/60deg
                let hourDeg = h * 30 + m * 30 / 60 + s * 30 / 60 / 60
                let hourX = 100 * Math.cos(Math.PI / 180 * (hourDeg - 90))
                let hourY = 100 * Math.sin(Math.PI / 180 * (hourDeg - 90))
                // 分针每分钟使分针经过360/60deg 秒针每秒使分针经过360/60/60deg
                let minDeg = m * 6 + s * 6 / 60
                let minX = 125 * Math.cos(Math.PI / 180 * (minDeg - 90))
                let minY = 125 * Math.sin(Math.PI / 180 * (minDeg - 90))
                // 秒针每秒使秒针经过360/60deg
                let secDeg = s * 6
                let secX = 150 * Math.cos(Math.PI / 180 * (secDeg - 90))
                let secY = 150 * Math.sin(Math.PI / 180 * (secDeg - 90))
                // 绘制指针
                ctx.beginPath()
                // 绘制时针
                ctx.moveTo(0, 0)
                ctx.strokeStyle = 'black'
                ctx.lineWidth = 5
                ctx.lineCap = 'round'
                ctx.lineTo(hourX, hourY)
                ctx.stroke()
                // 绘制分针
                ctx.beginPath()
                ctx.moveTo(0, 0)
                ctx.lineWidth = 3
                ctx.strokeStyle = '#475164'
                ctx.lineTo(minX, minY)
                ctx.stroke()
                // 绘制秒针
                ctx.beginPath()
                ctx.moveTo(0, 0)
                ctx.strokeStyle = '#1781b5'
                ctx.lineWidth = '1'
                ctx.lineTo(secX, secY)
                ctx.stroke()

                // 绘制中心点
                ctx.beginPath()
                ctx.moveTo(5, 0)
                ctx.strokeStyle = 'black'
                ctx.arc(0, 0, 5, 0, Math.PI / 180 * 360, true)
                ctx.closePath()
                ctx.fillStyle = 'black'
                ctx.fill()
            }
            drawTime()

        }
    
