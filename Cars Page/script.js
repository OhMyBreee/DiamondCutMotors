function vehicles(){
    window.location.href = "../Cars Page/index.html";
}
function discover(){
    window.location.href = "../About Us Page/index.html";
}
function showroom(){
    window.location.href = "../Showroom Page/index.html";
}
function testdrive(){
    window.location.href = "https://www.mercedes-benz.co.id/test-drive/";
}
function order(){
    window.location.href = "https://www.mercedes-benz.co.id/";

}
function login(){
    if(confirm("This will move you to login page? Are you sure you want to sign Out?")){
        window.location.href = "../Login/index.html";
    }else{
        alert("You disagree");
    }
}
function toggleMenu() {
    const dropdownMenu = document.getElementById('menu');
    dropdownMenu.classList.toggle('show');
}
function home(){
    window.location.href = "../Home Page/index.html";
}

document.addEventListener("DOMContentLoaded",function(){
    console.log("Parsed");
    let slider = document.querySelector('.slider .list');
    let items = document.querySelectorAll('.slider .list .item');
    let next = document.getElementById('next');
    let prev = document.getElementById('prev');
    let dots = document.querySelectorAll('.slider .dots li');
    const mediaElements = document.querySelectorAll('.media-element');
    

    let lengthItems = items.length - 1;
    let active = 0;
    next.onclick = function(){
        active = active + 1 <= lengthItems ? active + 1 : 0;
        reloadSlider();
    }
    prev.onclick = function(){
        active = active - 1 >= 0 ? active - 1 : lengthItems;
        reloadSlider();
    }
    let refreshInterval = setInterval(()=> {next.click()}, 5000);
    function reloadSlider(){
        slider.style.left = -items[active].offsetLeft + 'px';
        // 
        let last_active_dot = document.querySelector('.slider .dots li.active');
        last_active_dot.classList.remove('active');
        dots[active].classList.add('active');

        clearInterval(refreshInterval);
        // refreshInterval = setInterval(()=> {next.click()}, 3000);   
    }
    dots.forEach((li, key) => {
        li.addEventListener('click', ()=>{
            active = key;
            reloadSlider();
        })
    })
    window.onresize = function(event) {
        reloadSlider();
    };

    mediaElements.forEach(element => {
        const mediaElements = document.querySelectorAll('.media-element');
        const subTitle = element.querySelector(".car-sub-title");
        const subTitleItems = subTitle.querySelectorAll("p");
        let isOverflowing = () => subTitle.scrollHeight > subTitle.clientHeight;

        while (isOverflowing() && subTitleItems.length) {
            subTitleItems[subTitleItems.length - 1].style.display = 'none';
            subTitleItems = subTitle.querySelectorAll("p:visible");
        }
    });


    const dropdowns = document.querySelectorAll('.dropdown');

    dropdowns.forEach(dropdown => {
        const select = dropdown.querySelector('.select');
        const caret = dropdown.querySelector('.caret');
        const menu = dropdown.querySelector('.menu');
        const options = dropdown.querySelectorAll('.menu li'); 
        const selected = dropdown.querySelector('.selected');
        const mediaElements = document.querySelectorAll('.media-element');

        select.addEventListener('click', () => {
            select.classList.toggle('select-clicked');
            caret.classList.toggle('caret-rotate');
            menu.classList.toggle('menu-open');
        });

        options.forEach(option => {
            console.log("Clicked")
            option.addEventListener('click', () => {
                selected.innerHTML = option.innerHTML;
                select.classList.remove('select-clicked');
                caret.classList.remove('caret-rotate');
                menu.classList.remove('menu-open');
                options.forEach(option => { 
                    option.classList.remove('active');
                });
                option.classList.add('active');
            });
        });
    });
        
});

function filterMediaElements() {
    console.log("Hello");
        const mediaElements = document.querySelectorAll('.media-element');
        const selectedYear = document.querySelector('.dropdown:nth-of-type(1) .selected').textContent;
        const selectedModel = document.querySelector('.dropdown:nth-of-type(2) .selected').textContent;
        const selectedMileage = document.querySelector('.dropdown:nth-of-type(3) .selected').textContent;
        
        mediaElements.forEach(element => {
            const year = element.getAttribute('data-year');
            const model = element.getAttribute('data-model');
            const mileage = element.getAttribute('data-mileage');
            
            const yearMatch =  selectedYear === 'Year' || selectedYear === year;
            const modelMatch =  selectedModel === 'Model' || selectedModel === model;
            const mileageMatch =  selectedMileage === 'Mileage' || selectedMileage === mileage;

            
            if (yearMatch && modelMatch && mileageMatch) {
                element.style.display = 'block';
            } else {
                element.style.display = 'none';
            }
        });
    }