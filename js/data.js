// 檔案位置：js/data.js

/* --- 1. 預設商品資料 (7項) --- */
const defaultProducts = [
    {
        id: 1,
        name: "招牌其摩蛋餅",
        category: "蛋餅類",
        price: 45,
        image: "../images/products/p1.jpg", // 內頁引用路徑
        description: "外皮煎到金黃微酥，裡面是滑嫩蛋香，一口咬下去就是熟悉又安心的早餐味。不管是趕上課、趕上班，還是只想好好吃頓早餐，這份蛋餅都能讓你從第一口就「其摩子真好」。簡單，但永遠不會膩，是每天都能點的招牌王者。",
        rating: 4.8,
        reviews: [
            { user: "小明", text: "皮很脆，好吃！", score: 5 },
            { user: "阿華", text: "醬料有點鹹但不錯。", score: 4 }
        ]
    },
    {
        id: 2,
        name: "經典豬肉滿福堡",
        category: "漢堡類",
        price: 65,
        image: "../images/products/p2.jpg",
        description: "香煎豬肉排搭配鬆軟滿福堡麵包，肉汁被牢牢鎖在裡面，每一口都很有存在感。鹹香不膩、份量剛好，早上想吃得有飽足感，選它準沒錯。經典就是：不用花俏，也能一直被記住。",
        rating: 4.5,
        reviews: []
    },
    {
        id: 3,
        name: "總匯三明治",
        category: "吐司類",
        price: 55,
        image: "../images/products/p3.jpg",
        description: "火腿、蛋、生菜層層堆疊，口感豐富到每一口都不一樣。不只是「吃飽」，而是「吃得很滿足」。選擇困難症的救星，因為你想要的，它幾乎都幫你準備好了。",
        rating: 4.2,
        reviews: []
    },
    {
        id: 4,
        name: "大冰奶 (通暢神器)",
        category: "飲料類",
        price: 25,
        image: "../images/products/p4.jpg",
        description: "冰涼順口、奶香濃郁，是早餐店必點的靈魂飲料。喝一口醒腦，喝兩口醒胃，喝到最後你懂的😉早上還在放空嗎？這杯會把你拉回現實。",
        rating: 5.0,
        reviews: []
    },
    {
        id: 5,
        name: "黑胡椒鐵板麵",
        category: "麵類",
        price: 70,
        image: "../images/products/p5.jpg",
        description: "鐵板滋滋作響，黑胡椒香氣直接衝上來。麵條Q彈、醬汁濃郁，鹹香中帶點微辣，超級開胃。不管是早餐還是早午餐，想吃點重口味的時候，點它就對了。",
        rating: 4.6,
        reviews: []
    },
    {
        id: 6,
        name: "香酥蘿蔔糕",
        category: "點心類",
        price: 35,
        image: "../images/products/p6.jpg",
        description: "外皮煎到金黃酥脆，裡面卻是軟嫩綿密。蘿蔔的清甜在嘴裡慢慢散開，越吃越順口。看似低調，但常常是被秒殺的隱藏人氣王。",
        rating: 4.4,
        reviews: []
    },
    {
        id: 7,
        name: "巧克力吐司",
        category: "吐司類",
        price: 35,
        image: "../images/products/p7.jpg",
        description: "吐司烤得剛剛好，抹上濃郁巧克力醬，一入口就是幸福感爆擊。甜而不膩，是早餐、點心、心情不好時的最佳夥伴。就算什麼都不想吃，看到它還是會忍不住點下去。",
        rating: 4.3,
        reviews: []
    }

];

/* --- 2. 預設廣告資料 (3項) --- */
const defaultBanners = [
    {
        id: 1,
        image: "images/banners/b1.jpg", // 首頁引用路徑
        link: "pages/product-detail.html?id=1",
        title: "蛋餅季開跑！"
    },
    {
        id: 2,
        image: "images/banners/b2.jpg",
        link: "pages/product-detail.html?id=4",
        title: "大冰奶買一送一"
    },
    {
        id: 3,
        image: "images/banners/b3.jpg",
        link: "pages/product-detail.html?id=5",
        title: "鐵板麵新上市"
    }
];

/* --- 3. 初始化資料庫函式 --- */
function initDB() {
    // ✅ 只做一次初始化：有資料就不覆蓋
    if (!localStorage.getItem('chimo_products')) {
        localStorage.setItem('chimo_products', JSON.stringify(defaultProducts));
        console.log("Database Initialized: Products");
    }

    if (!localStorage.getItem('chimo_banners')) {
        localStorage.setItem('chimo_banners', JSON.stringify(defaultBanners));
        console.log("Database Initialized: Banners");
    }
}
initDB();
