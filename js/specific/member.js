document.addEventListener('DOMContentLoaded', () => {
    // 根據目前的頁面，執行對應的初始化函式
    if (document.getElementById('login-form')) initLogin();
    if (document.getElementById('register-form')) initRegister();
    if (document.getElementById('profile-name')) initProfile();
});

// --- 1. 註冊邏輯 ---
function initRegister() {
    const form = document.getElementById('register-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('reg-name').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;
        const confirm = document.getElementById('reg-confirm').value;

        if (password !== confirm) {
            alert('兩次密碼輸入不一致');
            return;
        }

        // 讀取現有使用者列表
        let users = JSON.parse(localStorage.getItem('chimo_users')) || [];

        // 檢查 Email 是否已存在
        if (users.find(u => u.email === email)) {
            alert('此 Email 已經註冊過了');
            return;
        }

        // 新增使用者
        users.push({ name, email, password });
        localStorage.setItem('chimo_users', JSON.stringify(users));

        alert('註冊成功！請重新登入。');
        window.location.href = 'login.html';
    });
}

// --- 2. 登入邏輯 ---
function initLogin() {
    const form = document.getElementById('login-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        // 讀取使用者資料庫
        let users = JSON.parse(localStorage.getItem('chimo_users')) || [];

        // 比對帳密
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            // 登入成功：寫入 session (chimo_user)
            // 注意：這裡只存 name 和 email，不存密碼，模擬安全
            localStorage.setItem('chimo_user', JSON.stringify({ name: user.name, email: user.email }));
            alert(`歡迎回來，${user.name}！`);
            window.location.href = '../index.html'; // 回首頁
        } else {
            alert('帳號或密碼錯誤');
        }
    });
}

// --- 3. 會員中心邏輯 (Profile) ---
function initProfile() {
    // 檢查是否登入
    const currentUser = JSON.parse(localStorage.getItem('chimo_user'));
    if (!currentUser) {
        alert('請先登入');
        window.location.href = 'login.html';
        return;
    }

    // A. 顯示基本資料
    document.getElementById('profile-name').innerText = currentUser.name;
    document.getElementById('profile-email').innerText = currentUser.email;

    // B. 顯示歷史消費紀錄 (從 chimo_orders 撈取該使用者的訂單)
    const orders = JSON.parse(localStorage.getItem('chimo_orders')) || [];
    const myOrders = orders.filter(o => o.user === currentUser.name); // 根據名字篩選
    const orderList = document.getElementById('order-history-list');

    if (myOrders.length === 0) {
        orderList.innerHTML = '<p>尚無消費紀錄，快去點餐吧！</p>';
    } else {
        orderList.innerHTML = '';
        // 反轉陣列讓新訂單在上面
        myOrders.reverse().forEach(order => {
            let itemsHtml = '';
            order.items.forEach(item => {
                itemsHtml += `<li>${item.name} x ${item.qty}</li>`;
            });

            const div = document.createElement('div');
            div.className = 'order-item';
            div.innerHTML = `
                <div class="order-header">
                    <span>${order.date}</span>
                    <span style="color:#e74c3c;">總計: $${order.total}</span>
                </div>
                <div class="order-detail">
                    訂單編號: ${order.orderId} <br>
                    狀態: <span style="color:green">${order.status}</span>
                    <ul>${itemsHtml}</ul>
                </div>
            `;
            orderList.appendChild(div);
        });
    }

    // C. 顯示我的評論 (從 chimo_products 撈取該使用者的評論)
    // 這是進階操作：因為評論藏在每個商品裡，需要雙重迴圈去撈
    const products = JSON.parse(localStorage.getItem('chimo_products')) || [];
    const reviewList = document.getElementById('my-reviews-list');
    let hasReviews = false;

    reviewList.innerHTML = '';
    products.forEach(p => {
        if (p.reviews) {
            p.reviews.forEach(r => {
                if (r.user === currentUser.name) {
                    hasReviews = true;
                    const div = document.createElement('div');
                    div.className = 'my-review-item';
                    div.innerHTML = `
                        <strong>${p.name}</strong> 
                        <span style="color:#f1c40f;">${'★'.repeat(r.score)}</span>
                        <p>${r.text}</p>
                    `;
                    reviewList.appendChild(div);
                }
            });
        }
    });

    if (!hasReviews) {
        reviewList.innerHTML = '<p>您尚未發表過評論。</p>';
    }
}