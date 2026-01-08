// 檔案位置：js/specific/product-detail.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. 取得 URL 參數 (?id=1)
    const params = new URLSearchParams(window.location.search);
    const productId = parseInt(params.get('id')); // 轉成數字

    if (!productId) {
        alert('無效的商品連結');
        window.location.href = 'products.html';
        return;
    }

    // 2. 從 LocalStorage 讀取資料
    let products = JSON.parse(localStorage.getItem('chimo_products')) || [];
    let product = products.find(p => p.id === productId);

    if (!product) {
        alert('找不到此商品');
        window.location.href = 'products.html';
        return;
    }

    // 3. 渲染商品基本資訊
    const view = document.getElementById('product-view');
    view.innerHTML = `
        <div class="detail-container">
            <div class="detail-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="detail-info">
                <h1>${product.name}</h1>
                <p class="category">分類：${product.category}</p>
                <h2 class="price">$${product.price}</h2>
                <div class="rating-display">目前評分：★ ${product.rating}</div>
                <p class="desc">${product.description}</p>
                
                <div class="actions">
                    <input type="number" id="qty" value="1" min="1" max="20">
                    <button id="add-to-cart-btn" class="btn">加入購物車</button>
                </div>
            </div>
        </div>
    `;

    // 4. 渲染評論函式
    const reviewsList = document.getElementById('reviews-list');
    function renderReviews() {
        reviewsList.innerHTML = '';
        if (!product.reviews || product.reviews.length === 0) {
            reviewsList.innerHTML = '<p style="color:#777;">目前尚無評論，快來搶頭香！</p>';
        } else {
            product.reviews.forEach(r => {
                const div = document.createElement('div');
                div.className = 'review-item';
                div.innerHTML = `
                    <div class="review-header">
                        <span>${r.user}</span>
                        <span class="review-score">${'★'.repeat(r.score)}</span>
                    </div>
                    <p>${r.text}</p>
                `;
                reviewsList.appendChild(div);
            });
        }
    }
    renderReviews();

    // 5. [功能] 加入購物車
    document.getElementById('add-to-cart-btn').addEventListener('click', () => {
        const qtyInput = document.getElementById('qty');
        const qty = parseInt(qtyInput.value);

        if (qty <= 0) { alert('數量錯誤'); return; }

        // 讀取購物車
        let cart = JSON.parse(localStorage.getItem('chimo_cart')) || [];
        
        // 檢查是否已存在
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.qty += qty;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                qty: qty
            });
        }
        
        // 存回並更新 UI
        localStorage.setItem('chimo_cart', JSON.stringify(cart));
        updateCartCount(); // 呼叫 main.js 的函式
        alert(`已將 ${qty} 份 "${product.name}" 加入購物車！`);
    });

    // 6. [功能] 送出評論 (符合評分：商品評論、評分)
    document.getElementById('submit-review-btn').addEventListener('click', () => {
        const score = parseInt(document.getElementById('new-rating').value);
        const text = document.getElementById('new-comment').value.trim();
        // 模擬使用者名稱 (若有登入則抓名字，沒有則用訪客)
        const currentUser = JSON.parse(localStorage.getItem('chimo_user'));
        const userName = currentUser ? currentUser.name : '訪客';

        if (!text) {
            alert('請輸入評論內容！');
            return;
        }

        // 建立新評論
        const newReview = { user: userName, text: text, score: score };
        product.reviews.push(newReview);

        // 重新計算平均星數
        const totalScore = product.reviews.reduce((sum, r) => sum + r.score, 0);
        product.rating = (totalScore / product.reviews.length).toFixed(1);

        // 關鍵：更新大陣列中的資料並存回 LocalStorage (模擬後端寫入)
        const index = products.findIndex(p => p.id === productId);
        products[index] = product;
        localStorage.setItem('chimo_products', JSON.stringify(products));

        // 清空表單並重新渲染
        document.getElementById('new-comment').value = '';
        renderReviews();
        // 更新上方顯示的評分
        document.querySelector('.rating-display').innerText = `目前評分：★ ${product.rating}`;
        alert('評論已送出！');
    });
});