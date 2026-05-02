const colorDots = document.querySelectorAll('.color-dot');
const mainImg = document.getElementById('mainProductImg');
const colorNameText = document.getElementById('colorName');

colorDots.forEach(dot => {
    dot.addEventListener('click', () => {
        document.querySelector('.color-dot.active').classList.remove('active');
        dot.classList.add('active');
        mainImg.src = dot.dataset.img;
        colorNameText.innerText = dot.dataset.color;
    });
});

const sizeBtns = document.querySelectorAll('.size-btn');
const currentPriceEl = document.getElementById('currentPrice');
const oldPriceEl = document.getElementById('oldPrice');

sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.size-btn.active').classList.remove('active');
        btn.classList.add('active');
        currentPriceEl.innerText = btn.dataset.price ;
        oldPriceEl.innerText = btn.dataset.old + " EGP";
    });
});


const defaultReviews = [
    { name: "محمد علي", stars: "5", text: "خامة ممتازة وتلبيس الـ 6XL مريح جداً." },
    { name: "سارة أحمد", stars: "5", text: "أفضل أوفرسايز اشتريته في مصر، اللون الأسود مش بيبهت." },
    { name: "إبراهيم حسن", stars: "4", text: "التقفيل محترم جداً والشحن وصل في يومين." },
    { name: "محمود شاكر", stars: "5", text: "التيشرت تقيل وفعلاً يستاهل السعر ده." },
    { name: "ياسين عبده", stars: "5", text: "تجربة ممتازة، خدمة العملاء ذوق جداً في اختيار المقاس." }
];

function displayReviews() {
    const reviewsList = document.getElementById('reviewsList');
    let storedReviews = JSON.parse(localStorage.getItem('myTshirtReviews')) || defaultReviews;
    
    reviewsList.innerHTML = '';
    
    storedReviews.forEach(rev => {
const starSVG = `
<svg class="star-icon" viewBox="0 0 24 24" fill="var(--main-yellow)" xmlns="http://www.w3.org/2000/svg" style="width:18px; height:18px; margin-left:2px;">
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
</svg>`;

const starIcons = starSVG.repeat(parseInt(rev.stars));    
    reviewsList.innerHTML += `
            <div class="review-item">
                <div class="stars">${starIcons}</div>
                <span class="name">${rev.name}</span>
                <p class="text">${rev.text}</p>
            </div>
        `;
    });
}

function addReview() {
    const name = document.getElementById('reviewerName').value;
    const stars = document.getElementById('reviewStars').value;
    const text = document.getElementById('reviewText').value;

    if (name === "" || text === "") {
        alert("برجاء ملء جميع الحقول");
        return;
    }

    const newReview = { name, stars, text };
    
    let storedReviews = JSON.parse(localStorage.getItem('myTshirtReviews')) || defaultReviews;
    storedReviews.unshift(newReview); 
    
    localStorage.setItem('myTshirtReviews', JSON.stringify(storedReviews));
    
    document.getElementById('reviewerName').value = '';
    document.getElementById('reviewText').value = '';
    displayReviews();
}

window.onload = displayReviews;




document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        
        document.querySelectorAll('.faq-item').forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        item.classList.toggle('active');
    });
});



const unitPrice = 550; 
const qtyInput = document.getElementById('productQty');
const container = document.getElementById('productOptionsContainer');
const govSelect = document.getElementById('governorate');

function updateProductOptions() {
    const qty = parseInt(qtyInput.value);
    container.innerHTML = '';
    
    for (let i = 1; i <= qty; i++) {
        container.innerHTML += `
            <div class="product-item-selection">
                <p><strong>القطعة رقم (${i}):</strong></p>
                <div class="input-grid">
                    <select required>
                        <option value="">اختر اللون</option>
                        <option>أبيض</option><option>أسود</option><option>أحمر</option><option>أصفر</option><option>بني</option>
                    </select>
                    <select required>
                        <option value="">اختر المقاس</option>
                        <option>2XL</option><option>3XL</option><option>4XL</option><option>5XL</option>
                    </select>
                </div>
            </div>
        `;
    }
    calculateTotal();
}

function calculateTotal() {
    const qty = parseInt(qtyInput.value);
    const subtotal = qty * unitPrice;
    const shipping = parseInt(govSelect.options[govSelect.selectedIndex]?.dataset.shipping || 0);
    
    document.getElementById('subtotal').innerText = subtotal;
    document.getElementById('shippingCost').innerText = shipping;
    document.getElementById('finalTotal').innerText = subtotal + shipping;
}

qtyInput.addEventListener('change', updateProductOptions);
govSelect.addEventListener('change', calculateTotal);

updateProductOptions();






