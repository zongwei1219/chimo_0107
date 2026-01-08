// 檔案位置：js/specific/home.js


document.addEventListener('DOMContentLoaded', () => {
    initCarousel();
    initFeaturedProducts();
});

/* --- 1. 初始化輪播牆 --- */
function initCarousel() {
    const track = document.getElementById('carousel-track');
    const indicatorContainer = document.getElementById('carousel-indicators');
    
    // 從 LocalStorage 讀取廣告資料 (若無則使用空陣列)
    // 注意：這裡假設 data.js 已經執行並寫入 localStorage
    const banners = JSON.parse(localStorage.getItem('chimo_banners')) || [];

    if (banners.length === 0) {
        track.innerHTML = '<p style="text-align:center; padding:50px;">暫無廣告</p>';
        return;
    }

    // 生成廣告 HTML
    banners.forEach((banner, index) => {
        // 1. 建立 Slide
        const slide = document.createElement('div');
        slide.className = index === 0 ? 'slide active' : 'slide';
        
        // 點擊圖片跳轉 (符合要求：動態廣告要有超連結)
        slide.innerHTML = `
            <a href="${banner.link}" style="width:100%; height:100%;">
                <img src="${banner.image}" alt="${banner.title}">
                <div class="slide-caption">${banner.title}</div>
            </a>
        `;
        track.appendChild(slide);

        // 2. 建立指示點
        const dot = document.createElement('div');
        dot.className = index === 0 ? 'indicator active' : 'indicator';
        dot.onclick = () => goToSlide(index);
        indicatorContainer.appendChild(dot);
    });

    startAutoPlay(banners.length);
}

// 輪播控制變數
let currentSlide = 0;
let slideInterval;

function goToSlide(n) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.indicator');
    const total = slides.length;

    // 移除當前 active
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');

    // 計算新索引 (循環)
    currentSlide = (n + total) % total;

    // 加入新 active
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function startAutoPlay(total) {
    // 按鈕監聽
    document.querySelector('.next-btn').addEventListener('click', () => {
        goToSlide(currentSlide + 1);
        resetTimer();
    });
    document.querySelector('.prev-btn').addEventListener('click', () => {
        goToSlide(currentSlide - 1);
        resetTimer();
    });

    // 自動播放 (每 3 秒)
    function runTimer() {
        slideInterval = setInterval(() => {
            goToSlide(currentSlide + 1);
        }, 3000);
    }
    
    function resetTimer() {
        clearInterval(slideInterval);
        runTimer();
    }

    runTimer();
}

/* --- 2. 初始化熱門推薦 (顯示前3筆) --- */
function initFeaturedProducts() {
    const grid = document.getElementById('featured-grid');
    const products = JSON.parse(localStorage.getItem('chimo_products')) || [];

    // 只取前 3 筆當作熱門商品
    const featured = products.slice(0, 3);

    featured.forEach(p => {
        // 修正圖片路徑：因為 data.js 裡的圖片路徑是 "../images/..." (給內頁用的)
        // 在首頁 (index.html) 需改為 "images/..."
        const imagePath = p.image.replace('../', '');
        
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <a href="pages/product-detail.html?id=${p.id}">
                <img src="${imagePath}" alt="${p.name}">
                <div class="info">
                    <h3>${p.name}</h3>
                    <p class="price">$${p.price}</p>
                </div>
            </a>
        `;
        grid.appendChild(card);
    });
}