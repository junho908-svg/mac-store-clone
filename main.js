document.addEventListener('DOMContentLoaded', () => {
    if (typeof SITE_DATA !== 'undefined') {
        renderSite(SITE_DATA);
    } else {
        console.error('SITE_DATA is not defined. Make sure data.js is loaded.');
    }
});

function renderSite(data) {
    // Header Info - Now part of the image header, but keeping benefits summary
    document.getElementById('benefits-text').textContent = data.store_info.benefits;

    // Hero Section
    if (data.hero_section) {
        document.getElementById('hero-title').textContent = data.hero_section.title;
        const heroP = document.querySelector('.hero-content p');
        if (heroP) heroP.textContent = data.hero_section.subtitle;
        const heroBtn = document.querySelector('.hero-content .btn');
        if (heroBtn) heroBtn.textContent = data.hero_section.cta_text;

        const heroBg = document.querySelector('.hero');
        if (heroBg) heroBg.style.backgroundImage = `url('images/${data.hero_section.image}')`;
    }

    // Navigation
    const navUl = document.getElementById('nav-menus');
    data.navigation_menus.forEach(menu => {
        const li = document.createElement('li');
        li.textContent = menu;
        navUl.appendChild(li);
    });

    // Products
    const productGrid = document.getElementById('product-grid');
    data.products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';

        const originalPriceHtml = product.original_price
            ? `<span class="original-price">${product.original_price.toLocaleString()}원</span>`
            : '';

        const discountRateHtml = product.discount_rate
            ? `<span class="discount-rate">${product.discount_rate}%</span>`
            : '';

        const badgeHtml = product.badge
            ? `<div class="badge">${product.badge}</div>`
            : '';

        card.innerHTML = `
            ${badgeHtml}
            <div class="product-image">
                <img src="images/${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="price-container">
                    ${discountRateHtml}
                    <span class="sale-price">${product.sale_price.toLocaleString()}원</span>
                    ${originalPriceHtml}
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });

    // Footer
    document.getElementById('seller-info').textContent = `판매자: ${data.footer_info.seller}`;
    document.getElementById('ceo-info').textContent = `대표자: ${data.footer_info.ceo}`;
    document.getElementById('phone-1').textContent = `결제/쇼핑 문의: ${data.footer_info.customer_center.pay_and_shopping}`;
    document.getElementById('phone-2').textContent = `판매자 문의: ${data.footer_info.customer_center.seller_center}`;
    document.getElementById('email-info').textContent = `이메일: ${data.footer_info.customer_center.email}`;
    document.getElementById('platform-info').textContent = `${data.footer_info.platform} (대표: ${data.footer_info.platform_ceo})`;
    document.getElementById('copyright').textContent = data.footer_info.copyright;
}
