// 首页轮播功能实现

function initSwiper() {
    const swiperWrapper = document.querySelector('.swiper-wrapper');
    const slides = document.querySelectorAll('.swiper-slide');
    const pagination = document.querySelector('.swiper-pagination');
    
    if (!swiperWrapper || !slides.length) return;
    
    // 清空并重新创建分页指示器
    pagination.innerHTML = '';
    slides.forEach((slide, index) => {
        const dot = document.createElement('span');
        dot.className = index === 0 ? 'active' : '';
        pagination.appendChild(dot);
    });
    
    const dots = pagination.querySelectorAll('span');
    let currentIndex = 0;
    let timer = null;
    
    // 切换到指定轮播图
    function goToSlide(index) {
        currentIndex = index;
        const slideWidth = swiperWrapper.offsetWidth;
        swiperWrapper.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
        swiperWrapper.style.transition = 'transform 0.5s ease';
        
        // 更新分页指示器
        dots.forEach((dot, i) => {
            dot.className = i === currentIndex ? 'active' : '';
        });
    }
    
    // 自动轮播 - 3张图片轮换播放
    function startAutoPlay() {
        timer = setInterval(() => {
            let nextIndex = currentIndex + 1;
            if (nextIndex >= slides.length) nextIndex = 0;
            goToSlide(nextIndex);
        }, 3000);
    }
    
    // 停止自动轮播
    function stopAutoPlay() {
        if (timer) {
            clearInterval(timer);
            timer = null;
        }
    }
    
    // 触摸事件处理
    let touchStartX = 0;
    let touchEndX = 0;
    let touchStartTime = 0;
    
    swiperWrapper.addEventListener('touchstart', (e) => {
        stopAutoPlay();
        touchStartX = e.touches[0].clientX;
        touchStartTime = Date.now();
    });
    
    swiperWrapper.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].clientX;
        handleSwipe();
        startAutoPlay();
    });
    
    function handleSwipe() {
        const diff = touchEndX - touchStartX;
        const swipeTime = Date.now() - touchStartTime;
        
        // 判断是否为有效滑动
        if (Math.abs(diff) > 50 && swipeTime < 500) {
            if (diff > 0) {
                // 向右滑动，显示上一张
                let prevIndex = currentIndex - 1;
                if (prevIndex < 0) prevIndex = slides.length - 1;
                goToSlide(prevIndex);
            } else {
                // 向左滑动，显示下一张
                let nextIndex = currentIndex + 1;
                if (nextIndex >= slides.length) nextIndex = 0;
                goToSlide(nextIndex);
            }
        }
    }
    
    // 分页点击事件
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
        });
    });
    
    // 初始化轮播
    startAutoPlay();
    
    // 监听窗口大小变化，确保轮播在屏幕尺寸改变时正确显示
    window.addEventListener('resize', () => {
        goToSlide(currentIndex);
    });
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', () => {
    initSwiper();
});