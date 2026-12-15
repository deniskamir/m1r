document.addEventListener('DOMContentLoaded', () => {
    const burgerBtn = document.getElementById('burgerBtn');
    const navList = document.getElementById('navList');

    if (burgerBtn && navList) {
        burgerBtn.addEventListener('click', () => {

            navList.classList.toggle('navigation__list_active');
            
            burgerBtn.classList.toggle('navigation__burger_active');
        });
    }
});