/* =====================================================
   PRODUCTS
===================================================== */

const products = [

    {
        id: 1,
        name: "Bluetooth Speaker",
        cat: "Electronics",
        price: 1799,
        e: "🔊",
        d: "Portable speaker with powerful wireless audio."
    },

    {
        id: 2,
        name: "Wireless Headphones",
        cat: "Electronics",
        price: 2499,
        e: "🎧",
        d: "Comfortable headphones with clear sound."
    },

    {
        id: 3,
        name: "Smart LED TV",
        cat: "Electronics",
        price: 24999,
        e: "📺",
        d: "Smart television with excellent picture quality."
    },

    {
        id: 4,
        name: "Smartphone Pro",
        cat: "Mobiles",
        price: 29999,
        e: "📱",
        d: "Powerful smartphone with modern features."
    },

    {
        id: 5,
        name: "Wireless Mobile Charger",
        cat: "Mobiles",
        price: 1299,
        e: "🔋",
        d: "Fast wireless charging for compatible phones."
    },

    {
        id: 6,
        name: "Smart Fitness Watch",
        cat: "Sports",
        price: 3299,
        e: "⌚",
        d: "Track fitness, activity and everyday goals."
    },

    {
        id: 7,
        name: "Football",
        cat: "Sports",
        price: 899,
        e: "⚽",
        d: "Durable football for outdoor sports."
    },

    {
        id: 8,
        name: "Running Shoes",
        cat: "Sports",
        price: 2899,
        e: "👟",
        d: "Comfortable shoes for running and training."
    },

    {
        id: 9,
        name: "Women's Handbag",
        cat: "Women",
        price: 1799,
        e: "👜",
        d: "Stylish handbag suitable for everyday use."
    },

    {
        id: 10,
        name: "Women's Dress",
        cat: "Women",
        price: 2499,
        e: "👗",
        d: "Comfortable and fashionable women's dress."
    },

    {
        id: 11,
        name: "Men's Jacket",
        cat: "Men",
        price: 2999,
        e: "🧥",
        d: "Modern jacket for casual outdoor wear."
    },

    {
        id: 12,
        name: "Men's Watch",
        cat: "Men",
        price: 2199,
        e: "⌚",
        d: "Classic watch with a stylish design."
    },

    {
        id: 13,
        name: "Face Serum",
        cat: "Beauty",
        price: 799,
        e: "🧴",
        d: "Daily skincare serum for healthy-looking skin."
    },

    {
        id: 14,
        name: "Beauty Makeup Kit",
        cat: "Beauty",
        price: 1499,
        e: "💄",
        d: "Complete makeup kit for everyday use."
    },

    {
        id: 15,
        name: "Organic Rice",
        cat: "Grocery",
        price: 699,
        e: "🍚",
        d: "Quality rice for everyday family meals."
    },

    {
        id: 16,
        name: "Fresh Fruits Pack",
        cat: "Grocery",
        price: 499,
        e: "🍎",
        d: "Fresh and healthy seasonal fruits."
    },

    {
        id: 17,
        name: "Kids School Bag",
        cat: "Kids",
        price: 999,
        e: "🎒",
        d: "Lightweight school bag for children."
    },

    {
        id: 18,
        name: "Kids Toy Car",
        cat: "Kids",
        price: 599,
        e: "🚗",
        d: "Fun toy car for kids."
    },

    {
        id: 19,
        name: "Desk Lamp",
        cat: "Home",
        price: 1299,
        e: "💡",
        d: "Modern desk lamp for your workspace."
    },

    {
        id: 20,
        name: "Coffee Set",
        cat: "Home",
        price: 999,
        e: "☕",
        d: "Simple ceramic coffee set for your home."
    }

];


/* =====================================================
   CART
===================================================== */

let cart = JSON.parse(
    localStorage.getItem("ecommerceCart") || "[]"
);


/* =====================================================
   SELECTORS
===================================================== */

const $ = id => document.getElementById(id);

const money = value => {

    return new Intl.NumberFormat(
        "en-IN",
        {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }
    ).format(value);

};


/* =====================================================
   SELECTED CATEGORY
===================================================== */

let selectedCategory = "All";


/* =====================================================
   SAVE CART
===================================================== */

function saveCart() {

    localStorage.setItem(
        "ecommerceCart",
        JSON.stringify(cart)
    );

}


/* =====================================================
   TOAST
===================================================== */

function toast(message) {

    const box = $("toast");

    box.textContent = message;

    box.classList.add("show");

    setTimeout(() => {

        box.classList.remove("show");

    }, 1800);

}


/* =====================================================
   RENDER PRODUCTS
===================================================== */

function render() {

    const query =
        $("search").value
            .toLowerCase()
            .trim();


    const filteredProducts =
        products.filter(product => {

            const categoryMatch =
                selectedCategory === "All" ||
                product.cat === selectedCategory;


            const searchMatch =
                product.name
                    .toLowerCase()
                    .includes(query) ||

                product.cat
                    .toLowerCase()
                    .includes(query);


            return categoryMatch && searchMatch;

        });


    $("grid").innerHTML =
        filteredProducts.map(product => {

            return `

                <article class="card">

                    <div class="pic">
                        ${product.e}
                    </div>


                    <div class="info">

                        <span class="cat">
                            ${product.cat}
                        </span>


                        <h3>
                            ${product.name}
                        </h3>


                        <p>
                            ${product.d}
                        </p>


                        <div class="bottom">

                            <b>
                                ${money(product.price)}
                            </b>


                            <button
                                class="add"
                                onclick="add(${product.id})"
                            >
                                Add to cart
                            </button>

                        </div>

                    </div>

                </article>

            `;

        }).join("");

}


/* =====================================================
   CART TOTAL
===================================================== */

function getTotal() {

    return cart.reduce(
        (sum, item) => {

            const product =
                products.find(
                    p => p.id === item.id
                );

            return sum +
                product.price * item.qty;

        },
        0
    );

}


/* =====================================================
   ADD TO CART
===================================================== */

function add(id) {

    const existing =
        cart.find(item => item.id === id);


    if (existing) {

        existing.qty++;

    } else {

        cart.push({
            id: id,
            qty: 1
        });

    }


    saveCart();

    renderCart();

    openCart();

    toast("Added to cart ✓");

}


/* =====================================================
   RENDER CART
===================================================== */

function renderCart() {

    const count =
        cart.reduce(
            (sum, item) => sum + item.qty,
            0
        );


    $("count").textContent = count;


    if (!cart.length) {

        $("items").innerHTML = `

            <div class="empty">

                🛒

                <br><br>

                Your cart is empty.

                <br>

                Add something you like!

            </div>

        `;

        $("total").textContent =
            money(0);

        return;

    }


    $("items").innerHTML =

        cart.map(item => {

            const product =
                products.find(
                    p => p.id === item.id
                );


            return `

                <div class="row">

                    <div class="emoji">
                        ${product.e}
                    </div>


                    <div>

                        <b>
                            ${product.name}
                        </b>


                        <small>
                            ${money(product.price)}
                            each
                        </small>


                        <div class="qty">

                            <button
                                onclick="qty(${product.id}, -1)"
                            >
                                −
                            </button>


                            <b>
                                ${item.qty}
                            </b>


                            <button
                                onclick="qty(${product.id}, 1)"
                            >
                                +
                            </button>

                        </div>

                    </div>


                    <div class="price">

                        ${money(
                            product.price *
                            item.qty
                        )}


                        <button
                            class="remove"
                            onclick="removeItem(${product.id})"
                        >
                            Remove
                        </button>

                    </div>

                </div>

            `;

        }).join("");


    $("total").textContent =
        money(getTotal());

}


/* =====================================================
   CHANGE QUANTITY
===================================================== */

function qty(id, change) {

    const item =
        cart.find(
            x => x.id === id
        );


    if (!item) {
        return;
    }


    item.qty += change;


    if (item.qty <= 0) {

        cart =
            cart.filter(
                x => x.id !== id
            );

    }


    saveCart();

    renderCart();

}


/* =====================================================
   REMOVE ITEM
===================================================== */

function removeItem(id) {

    cart =
        cart.filter(
            item => item.id !== id
        );


    saveCart();

    renderCart();

    toast("Item removed");

}


/* =====================================================
   OPEN CART
===================================================== */

function openCart() {

    $("cart")
        .classList
        .add("open");


    $("shade")
        .classList
        .remove("hidden");

}


/* =====================================================
   CLOSE CART
===================================================== */

function closeCart() {

    $("cart")
        .classList
        .remove("open");


    $("shade")
        .classList
        .add("hidden");

}


/* =====================================================
   OPEN CHECKOUT
===================================================== */

function openCheckout() {

    if (!cart.length) {

        toast("Your cart is empty");

        return;

    }


    $("sumItems").textContent =
        cart.reduce(
            (sum, item) =>
                sum + item.qty,
            0
        );


    $("sumTotal").textContent =
        money(getTotal());


    $("checkoutBox")
        .classList
        .remove("hidden");


    closeCart();

}


/* =====================================================
   CLOSE CHECKOUT
===================================================== */

function closeCheckout() {

    $("checkoutBox")
        .classList
        .add("hidden");

}


/* =====================================================
   PAYMENT DETAILS
===================================================== */

function updatePaymentDetails() {

    const selected =
        document.querySelector(
            'input[name="pay"]:checked'
        );


    if (!selected) {
        return;
    }


    const payment =
        selected.value;


    const box =
        $("payDetails");


    if (payment === "UPI") {

        box.innerHTML = `

            <label>

                UPI ID

                <input
                    id="upi"
                    type="text"
                    placeholder="example@upi"
                >

            </label>

        `;

    }


    else if (payment === "CARD") {

        box.innerHTML = `

            <div class="two">

                <label>

                    Card Number

                    <input
                        id="cardNumber"
                        type="text"
                        maxlength="19"
                        placeholder="XXXX XXXX XXXX XXXX"
                    >

                </label>


                <label>

                    Name on Card

                    <input
                        id="cardName"
                        type="text"
                        placeholder="Name"
                    >

                </label>

            </div>


            <div class="two">

                <label>

                    Expiry

                    <input
                        id="expiry"
                        type="text"
                        placeholder="MM/YY"
                    >

                </label>


                <label>

                    CVV

                    <input
                        id="cvv"
                        type="password"
                        maxlength="4"
                        placeholder="CVV"
                    >

                </label>

            </div>

        `;

    }


    else if (payment === "NET BANKING") {

        box.innerHTML = `

            <label>

                Select Bank

                <select id="bank">

                    <option value="">
                        Choose your bank
                    </option>

                    <option>
                        State Bank of India
                    </option>

                    <option>
                        HDFC Bank
                    </option>

                    <option>
                        ICICI Bank
                    </option>

                    <option>
                        Axis Bank
                    </option>

                    <option>
                        Kotak Mahindra Bank
                    </option>

                </select>

            </label>

        `;

    }


    else {

        box.innerHTML = `

            <div
                style="
                    background:#f5f9ff;
                    border:1px solid #dce7f1;
                    padding:14px;
                    border-radius:10px;
                "
            >

                💵

                <strong>
                    Cash on Delivery
                </strong>

                <p
                    style="
                        color:#718296;
                        font-size:12px;
                        margin-bottom:0;
                    "
                >
                    Pay when your order is delivered.
                </p>

            </div>

        `;

    }

}


/* =====================================================
   CATEGORY DROPDOWN
===================================================== */

const categoryDropdown =
    $("categoryDropdown");

const categorySelected =
    $("categorySelected");


categorySelected.addEventListener(
    "click",
    function(event) {

        event.stopPropagation();

        categoryDropdown
            .classList
            .toggle("open");

    }
);


/* =====================================================
   SELECT CATEGORY
===================================================== */

document
    .querySelectorAll(".category-option")
    .forEach(option => {

        option.addEventListener(
            "click",
            function() {

                selectedCategory =
                    this.dataset.category;


                categorySelected
                    .querySelector(
                        "span:first-child"
                    )
                    .textContent =
                    this.textContent.trim();


                document
                    .querySelectorAll(
                        ".category-option"
                    )
                    .forEach(item => {

                        item.classList
                            .remove("active");

                    });


                this.classList
                    .add("active");


                categoryDropdown
                    .classList
                    .remove("open");


                render();

            }
        );

    });


/* =====================================================
   CLOSE DROPDOWN OUTSIDE
===================================================== */

document.addEventListener(
    "click",
    function(event) {

        if (
            !categoryDropdown
                .contains(event.target)
        ) {

            categoryDropdown
                .classList
                .remove("open");

        }

    }
);


/* =====================================================
   SEARCH
===================================================== */

$("search").addEventListener(
    "input",
    render
);


/* =====================================================
   CART BUTTON
===================================================== */

$("cartBtn").addEventListener(
    "click",
    openCart
);


/* =====================================================
   CLOSE CART
===================================================== */

$("closeCart").addEventListener(
    "click",
    closeCart
);


/* =====================================================
   OVERLAY
===================================================== */

$("shade").addEventListener(
    "click",
    closeCart
);


/* =====================================================
   CHECKOUT BUTTON
===================================================== */

$("checkout").addEventListener(
    "click",
    openCheckout
);


/* =====================================================
   CLOSE CHECKOUT
===================================================== */

$("closeCheckout").addEventListener(
    "click",
    closeCheckout
);


/* =====================================================
   PAYMENT RADIO BUTTONS
===================================================== */

document
    .querySelectorAll(
        'input[name="pay"]'
    )
    .forEach(radio => {

        radio.addEventListener(
            "change",
            updatePaymentDetails
        );

    });


/* =====================================================
   CHECKOUT FORM
===================================================== */

$("form").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const payment =
            document.querySelector(
                'input[name="pay"]:checked'
            ).value;


        /* UPI validation */

        if (payment === "UPI") {

            const upi =
                $("upi").value.trim();


            if (!upi) {

                toast(
                    "Please enter your UPI ID"
                );

                return;

            }

        }


        /* Card validation */

        if (payment === "CARD") {

            const card =
                $("cardNumber")
                    .value
                    .trim();


            const name =
                $("cardName")
                    .value
                    .trim();


            const expiry =
                $("expiry")
                    .value
                    .trim();


            const cvv =
                $("cvv")
                    .value
                    .trim();


            if (
                !card ||
                !name ||
                !expiry ||
                !cvv
            ) {

                toast(
                    "Please fill card details"
                );

                return;

            }

        }


        /* Net banking */

        if (payment === "NET BANKING") {

            const bank =
                $("bank").value;


            if (!bank) {

                toast(
                    "Please select your bank"
                );

                return;

            }

        }


        /* Create demo order */

        const orderId =
            "ORD" +
            Date.now()
                .toString()
                .slice(-8);


        const customerName =
            $("name").value;


        const finalTotal =
            getTotal();


        $("msg").innerHTML = `

            Thank you,
            <b>${customerName}</b>.

            <br><br>

            Your order

            <b>
                ${orderId}
            </b>

            has been created successfully.

            <br><br>

            Payment Method:

            <b>
                ${payment}
            </b>

            <br><br>

            Total:

            <b>
                ${money(finalTotal)}
            </b>

        `;


        /* Empty cart */

        cart = [];


        saveCart();

        renderCart();


        /* Close checkout */

        $("checkoutBox")
            .classList
            .add("hidden");


        /* Show success */

        $("success")
            .classList
            .remove("hidden");

    }
);


/* =====================================================
   CONTINUE SHOPPING
===================================================== */

$("continue").addEventListener(
    "click",
    function() {

        $("success")
            .classList
            .add("hidden");

    }
);


/* =====================================================
   DARK MODE
===================================================== */

$("theme").addEventListener(
    "click",
    function() {

        document.body
            .classList
            .toggle("dark");


        const dark =
            document.body
                .classList
                .contains("dark");


        this.textContent =
            dark ? "☀" : "☾";


        localStorage.setItem(
            "ecommerceDark",
            dark
        );

    }
);


/* =====================================================
   LOAD DARK MODE
===================================================== */

if (
    localStorage.getItem(
        "ecommerceDark"
    ) === "true"
) {

    document.body
        .classList
        .add("dark");


    $("theme").textContent = "☀";

}


/* =====================================================
   INITIAL LOAD
===================================================== */

render();

renderCart();

updatePaymentDetails();