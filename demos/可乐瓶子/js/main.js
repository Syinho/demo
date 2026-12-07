        let oBg = document.querySelector('.bgWrapper')
        let left = 0
        setInterval(() => {
            if (left <= -537) {
                left = 0
                oBg.style.left = left
            }
            left--
            oBg.style.left = left + 'px'
        }, 10);
    
