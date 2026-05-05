
function getItemIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return parseInt(urlParams.get('id')) || 1;
}

// ========== Load and display item data ==========
function loadItemData() {
    const itemId = getItemIdFromURL();
    const item = itemsData.find(i => i.id === itemId);
    
    if (!item) {
        console.error('Item not found');
        return;
    }
    
    // ========== Update title ==========
    const titleElement = document.querySelector('.row_1 .title h1');
    if (titleElement) titleElement.textContent = item.title;
    
    // ========== Update meta info ==========
    const metaElement = document.querySelector('.p p');
    if (metaElement) metaElement.textContent = item.meta;
    
    // ========== Update rarity rating ==========
    const rarityValue = document.querySelector('.row_2 .rate span');
    if (rarityValue) rarityValue.textContent = item.rarity.value;
    
    // ========== Update progress bar ==========
    const progressBar = document.querySelector('.row_2 .progress-bar');
    if (progressBar) progressBar.style.width = `${item.rarity.percent}%`;
    
    // ========== Update price ==========
    const priceAmount = document.querySelector('.price-box .price .amount');
    if (priceAmount) priceAmount.textContent = item.price.amount;
    
    const priceCurrency = document.querySelector('.price-box .price .currency');
    if (priceCurrency) priceCurrency.textContent = item.price.currency;
    
    // ========== Update story ==========
    const storyElement = document.querySelector('.row_2 .story + .p p');
    if (storyElement) storyElement.textContent = item.story;
    
    // ========== Update specifications ==========
    const specsList = document.querySelector('.details .list ul');
    if (specsList && item.specifications) {
        specsList.innerHTML = '';
        Object.entries(item.specifications).forEach(([key, value]) => {
            const li = document.createElement('li');
            li.className = 'border-bottom-1 mb-0 d-flex justify-content-between align-items-center';
            li.innerHTML = `
                <div class="p">
                    <p>${key.trim()}</p>
                </div>
                <div class="h4">
                    <h4>${value}</h4>
                </div>
            `;
            specsList.appendChild(li);
        });
    }
    
    // ========== Update images ==========
    const mainImage = document.getElementById("mainImage");
    const thumbsContainer = document.querySelector('.detail');
    
    if (item.images && item.images.length > 0) {
        // ========== Update main image ==========
        if (mainImage) {
            mainImage.src = item.images[0];
            mainImage.alt = item.title;
        }
        
        // ========== Update thumbnails ==========
        if (thumbsContainer) {
            thumbsContainer.innerHTML = '';
            item.images.forEach((imgSrc, index) => {
                const col = document.createElement('div');
                col.className = 'col-auto';
                const thumb = document.createElement('img');
                thumb.src = imgSrc;
                thumb.className = `img-fluid rounded-2 p-1 thumb ${index === 0 ? 'active' : ''}`;
                thumb.alt = item.title;
                col.appendChild(thumb);
                thumbsContainer.appendChild(col);
            });
        }
    }
    
    // ========== Re-initialize thumbnail click handlers after updating ==========
    initializeThumbnails();
}

// ========== Initialize thumbnail click handlers ==========
function initializeThumbnails() {
    const mainImage = document.getElementById("mainImage");
    const thumbs = document.querySelectorAll(".thumb");
    
    if (!mainImage || thumbs.length === 0) return;
    
    thumbs.forEach(img => {
        img.addEventListener("click", () => {
            mainImage.src = img.src;
            
            thumbs.forEach(t => t.classList.remove("active"));
            img.classList.add("active");
        });
    });
}

// ========== Load item data when page loads ==========
document.addEventListener('DOMContentLoaded', function() {
    loadItemData();
});

