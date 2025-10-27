window.onload = onload();

function onload() {
    menuStart('Main');
}

document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.icon-bar a');

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
});

function changePage(pageId) {
    const pages = document.querySelectorAll('.Page');
    pages.forEach(page => {
        if (page.id === pageId) {
            page.classList.add('focus');
            page.style.display = ''; // show selected page (use default/CSS)
        } else {
            page.classList.remove('focus');
            page.style.display = 'none'; // hide other pages
        }
    });
    console.log(`Changed to page: ${pageId}`);
}

function changeCover(navId) {
    const navLinks = document.querySelectorAll('.icon-bar a');
    navLinks.forEach(link => {
        if (link.getAttribute('onclick').includes(navId)) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    console.log(`Changed to page: ${navId}`);
}

function menuStart(MenuId) {
    changePage(MenuId);
    changeCover(MenuId);
}

function gameshowcase(gameShowcaseClass) {
    const showcases = document.querySelectorAll('.Game-Showcase');
    showcases.forEach(showcase => { 
        if (showcase.id === gameShowcaseClass) {
            showcase.classList.add('show');
            showcase.style.display = ''; // show selected showcase (use default/CSS)
        } else {
            showcase.classList.remove('show');
            showcase.style.display = 'none'; // hide other showcases
        }
    });
    console.log(`Changed to showcase: ${gameShowcaseClass}`);
} 