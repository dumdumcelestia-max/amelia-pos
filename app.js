// ===============================
// Amelia's Eatery POS FINAL
// Part 1-C
// ===============================

// Admin PIN
const ADMIN_PIN = "1234";

// Elements
const adminBtn = document.getElementById("adminBtn");
const adminModal = document.getElementById("adminModal");
const closeAdmin = document.getElementById("closeAdmin");
const loginBtn = document.getElementById("loginBtn");
const adminPanel = document.getElementById("adminPanel");
const adminMenuList = document.getElementById("adminMenuList");
const closePanelBtn = document.getElementById("closePanelBtn");
const addMenuBtn = document.getElementById("addMenuBtn");
const addMenuForm = document.getElementById("addMenuForm");
const newMenuName = document.getElementById("newMenuName");
const newMenuPrice = document.getElementById("newMenuPrice");
const newMenuCategory = document.getElementById("newMenuCategory");
const saveMenuBtn = document.getElementById("saveMenuBtn");
const adminPin = document.getElementById("adminPin");

// Open Admin Login
adminBtn.addEventListener("click", () => {
    adminModal.classList.remove("hidden");
    adminPin.value = "";
    adminPin.focus();
});

// Close Admin Login
closeAdmin.addEventListener("click", () => {
    adminModal.classList.add("hidden");
});

// Login
loginBtn.addEventListener("click", () => {

    if (adminPin.value === ADMIN_PIN) {

        alert("✅ Admin Login Successful!");

adminModal.classList.add("hidden");

adminPanel.classList.remove("hidden");

renderAdminMenu();

    } else {

        alert("❌ Wrong PIN!");

    }

});
// ===============================
// MENU DATABASE
// ===============================

let menu = JSON.parse(localStorage.getItem("menu")) || [

    // ULAM
    { id:1, name:"Adobo", price:50, category:"Ulam" },
    { id:2, name:"Humba", price:50, category:"Ulam" },
    { id:3, name:"Menudo", price:50, category:"Ulam" },
    { id:4, name:"Bicol Express", price:50, category:"Ulam" },
    { id:5, name:"Dinuguan", price:50, category:"Ulam" },
    { id:6, name:"Pakbet", price:35, category:"Ulam" },
    { id:7, name:"Chopsuey", price:35, category:"Ulam" },
    { id:8, name:"Monggo", price:35, category:"Ulam" },
    { id:9, name:"Torta Talong", price:30, category:"Ulam" },
    { id:10, name:"Fried Chicken", price:50, category:"Ulam" },
    { id:11, name:"Porkchop", price:50, category:"Ulam" },
    { id:12, name:"Bulalo", price:75, category:"Ulam" },
    { id:13, name:"Balbacua", price:75, category:"Ulam" },
    { id:14, name:"Chicken Tinola", price:50, category:"Ulam" },

    // RICE
    { id:15, name:"Plain Rice", price:15, category:"Rice" },
    { id:16, name:"Java Rice", price:20, category:"Rice" },

    // DRINKS
    { id:17, name:"Coke", price:20, category:"Drinks" },
    { id:18, name:"Sprite", price:20, category:"Drinks" },
    { id:19, name:"Royal", price:20, category:"Drinks" },
    { id:20, name:"Bottled Water", price:15, category:"Drinks" },

    // EXTRA
    { id:21, name:"Extra Gravy", price:10, category:"Extra" },
    { id:22, name:"Extra Rice", price:15, category:"Extra" }

];

// ===============================
// RENDER MENU
// ===============================

const menuList = document.getElementById("menuList");

function renderMenu(items = menu){

    menuList.innerHTML = "";

    items.forEach(item=>{

        menuList.innerHTML += `
        
        <div class="menu-card">

            <div>

                <h3>${item.name}</h3>

                <p>${item.category}</p>

            </div>

            <div>

                <strong>₱${item.price}</strong>

                <br><br>

                <button class="add-btn" onclick="addToCart(${item.id})">
    Add
</button>

            </div>

        </div>

        `;

    });

}

renderMenu();
// ===============================
// CATEGORIES
// ===============================

const categories = ["All", "Ulam", "Rice", "Drinks", "Extra"];
const categoriesDiv = document.getElementById("categories");

function renderCategories() {

    categoriesDiv.innerHTML = "";

    categories.forEach(category => {

        categoriesDiv.innerHTML += `
            <button class="category-btn" onclick="filterCategory('${category}')">
                ${category}
            </button>
        `;

    });

}

function filterCategory(category) {

    if (category === "All") {
        renderMenu(menu);
        return;
    }

    const filtered = menu.filter(item => item.category === category);

    renderMenu(filtered);

}

renderCategories();
// ===============================
// LIVE SEARCH
// ===============================

const search = document.getElementById("search");

search.addEventListener("input", () => {

    const keyword = search.value.toLowerCase().trim();

    const filtered = menu.filter(item =>
        item.name.toLowerCase().includes(keyword) ||
        item.category.toLowerCase().includes(keyword)
    );

    renderMenu(filtered);

});
// ===============================
// CART SYSTEM
// ===============================

let cart = [];

const cartItems = document.getElementById("cartItems");
const total = document.getElementById("total");
const cash = document.getElementById("cash");
const change = document.getElementById("change");

function renderCart(){

    if(cart.length===0){

        cartItems.innerHTML="No items yet.";
        total.textContent="₱0.00";
        return;

    }

    cartItems.innerHTML="";

    let grandTotal=0;

    cart.forEach(item=>{

        grandTotal += item.price * item.qty;

        cartItems.innerHTML += `
        <div class="cart-item">

    <strong>${item.name}</strong>

    <div class="qty-row">

        <button onclick="decreaseQty(${item.id})">−</button>

        <span>${item.qty}</span>

        <button onclick="increaseQty(${item.id})">+</button>

    </div>

    <p>₱${item.price * item.qty}</p>

</div>
        `;

    });

    total.textContent="₱"+grandTotal.toFixed(2);
    updateChange();

}
function addToCart(id){

    const item = menu.find(m=>m.id===id);

    const existing = cart.find(c=>c.id===id);

    if(existing){

        existing.qty++;

    }else{

        cart.push({
            ...item,
            qty:1
        });

    }

    renderCart();

}
function increaseQty(id){

    const item = cart.find(i => i.id === id);

    if(item){

        item.qty++;

        renderCart();

    }

}

function decreaseQty(id){

    const item = cart.find(i => i.id === id);

    if(!item) return;

    item.qty--;

    if(item.qty <= 0){

        cart = cart.filter(i => i.id !== id);

    }

    renderCart();

}
// ===============================
// CASH & CHANGE
// ===============================

cash.addEventListener("input", updateChange);

function updateChange(){

    const totalAmount = cart.reduce((sum, item) => {
        return sum + (item.price * item.qty);
    }, 0);

    const cashAmount = Number(cash.value) || 0;

    const sukli = cashAmount - totalAmount;

    if(sukli >= 0){
        change.textContent = "₱" + sukli.toFixed(2);
    }else{
        change.textContent = "₱0.00";
    }

}
// ===============================
// CHECKOUT
// ===============================

const checkoutBtn = document.getElementById("checkoutBtn");

let receiptNumber = Number(localStorage.getItem("receiptNumber")) || 1;

checkoutBtn.addEventListener("click", () => {

    if(cart.length === 0){

        alert("Cart is empty!");
        return;

    }

    const totalAmount = cart.reduce((sum,item)=>{

        return sum + (item.price * item.qty);

    },0);

    const cashAmount = Number(cash.value);

    if(cashAmount < totalAmount){

        alert("Insufficient cash!");
        return;

    }

const now = new Date();
const receiptDate = now.toLocaleDateString();
const receiptTime = now.toLocaleTimeString();
    const receiptHTML = `
<h3>✅ Payment Successful!</h3>

<p><strong>Receipt No:</strong> OR-${String(receiptNumber).padStart(6,"0")}</p>
<p><strong>Date:</strong> ${receiptDate}</p>
<p><strong>Time:</strong> ${receiptTime}</p>
<p><strong>Total:</strong> ₱${totalAmount.toFixed(2)}</p>

<p><strong>Cash:</strong> ₱${cashAmount.toFixed(2)}</p>

<p><strong>Change:</strong> ₱${(cashAmount-totalAmount).toFixed(2)}</p>
`;

showReceipt(receiptHTML);

    receiptNumber++;

    localStorage.setItem("receiptNumber", receiptNumber);

    cart=[];

    cash.value="";

    renderCart();

});
// ===============================
// ADMIN PANEL
// ===============================

function renderAdminMenu(){

    adminMenuList.innerHTML="";

    menu.forEach(item=>{

        adminMenuList.innerHTML += `

        <div class="admin-item">

            <strong>${item.name}</strong>

            <br>

            ₱${item.price}

            <br>

            ${item.category}

            <br><br>

            <button onclick="editMenu(${item.id})">

                Edit

            </button>

            <button onclick="deleteMenu(${item.id})">

                Delete

            </button>

            <hr><br>

        </div>

        `;

    });

}

closePanelBtn.onclick=()=>{

    adminPanel.classList.add("hidden");

};

function editMenu(id){

    const item = menu.find(m => m.id === id);

    if(!item) return;

    const newName = prompt("Menu Name:", item.name);

    if(newName === null) return;

    const newPrice = prompt("Price:", item.price);

    if(newPrice === null) return;

    const newCategory = prompt(
        "Category (Ulam/Rice/Drinks/Extra):",
        item.category
    );

    if(newCategory === null) return;

    item.name = newName.trim();
    item.price = Number(newPrice);
    item.category = newCategory.trim();

    saveMenuData();

    renderMenu();
    renderAdminMenu();

    alert("✅ Menu Updated!");

}

function deleteMenu(id){

    if(!confirm("Delete this menu?")) return;

    menu = menu.filter(item => item.id !== id);

    saveMenuData();

    renderMenu();

    renderAdminMenu();

}
// ===============================
// ADD MENU
// ===============================

addMenuBtn.onclick = () => {

    addMenuForm.classList.toggle("hidden");

};

saveMenuBtn.onclick = () => {

    const name = newMenuName.value.trim();
    const price = Number(newMenuPrice.value);
    const category = newMenuCategory.value;

    if(name === "" || price <= 0){

        alert("Complete all fields.");

        return;

    }

    menu.push({
    id: Date.now(),
    name,
    price,
    category
});

saveMenuData();

renderMenu();
renderAdminMenu();

    newMenuName.value = "";
    newMenuPrice.value = "";

    addMenuForm.classList.add("hidden");

};
// ===============================
// SAVE MENU
// ===============================

function saveMenuData(){
    localStorage.setItem("menu", JSON.stringify(menu));
}
// ================================
// RECEIPT ELEMENTS
// ================================

const receiptModal = document.getElementById("receiptModal");
const receiptContent = document.getElementById("receiptContent");
const printReceiptBtn = document.getElementById("printReceiptBtn");
const closeReceiptBtn = document.getElementById("closeReceiptBtn");
// ================================
// CLOSE RECEIPT
// ================================

closeReceiptBtn.onclick = () => {
    receiptModal.classList.add("hidden");
};
// ================================
// SHOW RECEIPT
// ================================

function showReceipt(receiptHTML){

    receiptContent.innerHTML = receiptHTML;

    receiptModal.classList.remove("hidden");

}
printReceiptBtn.onclick = () => {

    const win = window.open("", "_blank");

    win.document.write(`
        <html>
        <head>
            <title>Receipt</title>
            <style>
                body{
                    font-family: Arial;
                    padding:20px;
                }
            </style>
        </head>
        <body>
            ${receiptContent.innerHTML}
        </body>
        </html>
    `);

    win.document.close();
    win.print();

};