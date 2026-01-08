// 檔案位置：js/specific/products.js

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('product-grid');
    const categoryTitle = document.getElementById('category-title');
    const categoryItems = document.querySelectorAll('#category-list li');
    
    // 1. 讀取商品資料 (優先從 LocalStorage 讀取以獲得最新評論)
    const products = JSON.parse(localStorage.getItem('chimo_products')) || [];

    // 2. 渲染商品函式
    function renderProducts(filterCategory) {
        grid.innerHTML = ''; // 清空現有內容
        
        // 篩選邏輯
        const filtered = filterCategory === 'all' 
            ? products 
            : products.filter(p => p.category === filterCategory);

        if (filtered.length === 0) {
            grid.innerHTML = '<p>此分類暫無商品。</p>';
            return;
        }

        // 生成卡片
        filtered.forEach(p => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="card-img">
                    <img src="${p.image}" alt="${p.name}">
                </div>
                <div class="card-body">
                    <h4>${p.name}</h4>
                    <p class="price">$${p.price}</p>
                    <div class="rating">★ ${p.rating} (${p.reviews.length}則評論)</div>
                    <a href="product-detail.html?id=${p.id}" class="btn-detail">查看詳情</a>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    // 3. 綁定分類點擊事件
    categoryItems.forEach(item => {
        item.addEventListener('click', () => {
            // 切換 active 樣式
            categoryItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            // 執行篩選
            const cat = item.getAttribute('data-cat');
            categoryTitle.innerText = item.innerText;
            renderProducts(cat);
        });
    });

    // 初始執行：顯示全部
    renderProducts('all');
});