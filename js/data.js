// 檔案位置：js/data.js

/* --- 1. 預設商品資料 (7項) --- */
const defaultProducts = [
    {
        id: 1,
        name: "招牌其摩蛋餅",
        category: "蛋餅類",
        price: 45,
        image: "../images/products/p1.jpg", // 內頁引用路徑
        description: "酥脆餅皮搭配獨家特調醬料，Chimo 早餐店的人氣王。",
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
        description: "厚實多汁的豬肉排，早晨能量的來源。",
        rating: 4.5,
        reviews: []
    },
    {
        id: 3,
        name: "總匯三明治",
        category: "吐司類",
        price: 55,
        image: "../images/products/p3.jpg",
        description: "四層豐富口感，生菜、火腿、蛋一次滿足。",
        rating: 4.2,
        reviews: []
    },
    {
        id: 4,
        name: "大冰奶 (通暢神器)",
        category: "飲料類",
        price: 25,
        image: "../images/products/p4.jpg",
        description: "早餐店傳說中的通暢神器，甜度適中。",
        rating: 5.0,
        reviews: []
    },
    {
        id: 5,
        name: "黑胡椒鐵板麵",
        category: "麵類",
        price: 70,
        image: "../images/products/p5.jpg",
        description: "香辣黑胡椒醬汁濃郁，加上半熟蛋是絕配。",
        rating: 4.6,
        reviews: []
    },
    {
        id: 6,
        name: "香酥蘿蔔糕",
        category: "點心類",
        price: 35,
        image: "../images/products/p6.jpg",
        description: "外酥內軟的經典蘿蔔糕，搭配蒜醬或醬油膏更對味。",
        rating: 4.4,
        reviews: []
    },
    {
        id: 7,
        name: "巧克力吐司",
        category: "吐司類",
        price: 35,
        image: "../images/products/p7.jpg",
        description: "香濃巧克力抹醬搭配烤吐司，甜而不膩，早餐下午茶都適合。",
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
