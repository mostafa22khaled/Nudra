
document.addEventListener('DOMContentLoaded', function() {
    const productItems = document.querySelectorAll('.object .items');
    
    productItems.forEach(item => {
        const column = item.closest('[id]');
        if (column && column.id) {
            item.style.cursor = 'pointer';
            item.addEventListener('click', function() {
                window.location.href = `./pages/item.html?id=${column.id}`;
            });
        }
    });
});