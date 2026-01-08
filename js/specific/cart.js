// 檔案位置：js/specific/cart.js

document.addEventListener('DOMContentLoaded', () => {
    loadCart();

    // 綁定結帳按鈕
    document.getElementById('checkout-btn').addEventListener('click', processCheckout);
});

// 1. 讀取並渲染購物車
function loadCart() {
    const cart = JSON.parse(localStorage.getItem('chimo_cart')) || [];
    const tbody = document.getElementById('cart-list');
    const contentDiv = document.getElementById('cart-content');
    const emptyMsg = document.getElementById('empty-cart-msg');

    // 判斷是否為空
    if (cart.length === 0) {
        contentDiv.style.display = 'none';
        emptyMsg.style.display = 'block';
        return;
    } else {
        contentDiv.style.display = 'flex';
        emptyMsg.style.display = 'none';
    }

    tbody.innerHTML = '';
    let totalQty = 0;
    let totalPrice = 0;

    cart.forEach((item, index) => {
        const subtotal = item.price * item.qty;
        totalQty += item.qty;
        totalPrice += subtotal;

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div class="cart-product-info">
                    <img src="${item.image}" alt="${item.name}">
                    <span>${item.name}</span>
                </div>
            </td>
            <td>$${item.price}</td>
            <td>
                <div class="qty-control">
                    <button class="qty-btn" onclick="updateItemQty(${index}, -1)">-</button>
                    <input type="text" class="qty-value" value="${item.qty}" readonly>
                    <button class="qty-btn" onclick="updateItemQty(${index}, 1)">+</button>
                </div>
            </td>
            <td style="color:#e74c3c; font-weight:bold;">$${subtotal}</td>
            <td>
                <button onclick="removeItem(${index})" style="color:red; background:none; border:none; cursor:pointer;">✕ 刪除</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    // 更新右側摘要
    document.getElementById('total-items').innerText = totalQty;
    document.getElementById('total-price').innerText = `$${totalPrice}`;
}

// 2. 更新數量 (全域函式以便 HTML onclick 呼叫)
window.updateItemQty = function(index, change) {
    let cart = JSON.parse(localStorage.getItem('chimo_cart')) || [];
    
    cart[index].qty += change;

    // 數量不能小於 1
    if (cart[index].qty < 1) {
        cart[index].qty = 1;
    }

    localStorage.setItem('chimo_cart', JSON.stringify(cart));
    loadCart(); // 重新渲染
    updateCartCount(); // 更新導覽列數字 (main.js)
};

// 3. 刪除項目
window.removeItem = function(index) {
    if (!confirm('確定要移除此商品嗎？')) return;

    let cart = JSON.parse(localStorage.getItem('chimo_cart')) || [];
    cart.splice(index, 1); // 移除該索引的元素

    localStorage.setItem('chimo_cart', JSON.stringify(cart));
    loadCart();
    updateCartCount();
};

// 4. 結帳流程 (模擬後端訂單生成)
function processCheckout() {
    const cart = JSON.parse(localStorage.getItem('chimo_cart')) || [];
    if (cart.length === 0) return;

    // 檢查是否有登入 (模擬)
    const user = JSON.parse(localStorage.getItem('chimo_user'));
    if (!user) {
        alert('請先登入會員才能結帳！');
        window.location.href = 'login.html';
        return;
    }

    // 計算總金額
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    // 建立訂單物件
    const newOrder = {
        orderId: 'ORD-' + Date.now(), // 產生唯一編號
        user: user.name, // 來自登入資訊
        date: new Date().toLocaleString(),
        items: cart,
        total: total,
        status: '處理中'
    };

    // 儲存到 chimo_orders (給 Admin 後台看)
    let orders = JSON.parse(localStorage.getItem('chimo_orders')) || [];
    orders.push(newOrder);
    localStorage.setItem('chimo_orders', JSON.stringify(orders));

    // 清空購物車
    localStorage.removeItem('chimo_cart');
    updateCartCount();

    // 成功訊息
    alert(`結帳成功！\n訂單編號: ${newOrder.orderId}\n總金額: $${total}`);
    window.location.href = '../index.html'; // 回首頁
}