document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('clickMe');
    const countDisplay = document.querySelector('#display span');
    let count = 0;

    button.addEventListener('click', function() {
        count++;
        countDisplay.textContent = count;
        
        // 添加一点动画效果
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);
    });
});