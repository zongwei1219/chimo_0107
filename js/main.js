// 檔案位置：js/main.js

document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    checkLoginStatus();
});

// 1. 更新購物車數量 (讀取 LocalStorage)
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('chimo_cart')) || [];
    const countSpan = document.getElementById('cart-count');
    
    if (countSpan) {
        // 計算所有商品的數量總和
        const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
        countSpan.innerText = totalQty;
    }
}

// 2. 檢查會員登入狀態
function checkLoginStatus() {
    const user = JSON.parse(localStorage.getItem('chimo_user'));
    const loginBtn = document.getElementById('login-btn');
    const profileBtn = document.getElementById('profile-btn');
    const logoutBtn = document.getElementById('logout-btn');

    if (user) {
        // 已登入
        if (loginBtn) loginBtn.style.display = 'none';
        if (profileBtn) {
            profileBtn.style.display = 'inline-block';
            profileBtn.innerText = `嗨, ${user.name}`;
        }
        if (logoutBtn) logoutBtn.style.display = 'inline-block';
    } else {
        // 未登入
        if (loginBtn) loginBtn.style.display = 'inline-block';
        if (profileBtn) profileBtn.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'none';
    }
}

// 3. 登出功能（✅ 已修正路徑問題）
function logout() {
    localStorage.removeItem('chimo_user');
    alert('已登出');

    // 🔑 自動判斷目前是否在 pages 資料夾
    const inPagesFolder = window.location.pathname.includes('/pages/');
    window.location.href = inPagesFolder ? '../index.html' : 'index.html';
}
