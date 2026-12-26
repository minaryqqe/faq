const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-question');
    const icon = item.querySelector('.icon');

    questionBtn.onclick = () => {
        const isAlreadyOpen = item.classList.contains('active');

        faqItems.forEach((otherItem) => {
            otherItem.classList.remove('active');
            otherItem.querySelector('.icon').textContent = '+';
        });
        if (!isAlreadyOpen) {
            item.classList.add('active');
            icon.textContent = '−';
        }
    };
});
