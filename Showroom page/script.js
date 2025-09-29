function vehicles(){
    window.location.href = "../Cars Page/index.html";
}
function discover(){
    window.location.href = "../About Us Page/index.html";
}
function showroom(){
    window.location.href = "../Showroom Page/index.html";
}
function login(){
    if(confirm("This will move you to login page? Are you sure you want to sign Out?")){
        window.location.href = "../Login/index.html";
    }else{
        alert("You disagree");
    }
}
function home(){
    window.location.href = "../Home Page/index.html";
}

function toggleMenu() {
    const dropdownMenu = document.getElementById('menu');
    dropdownMenu.classList.toggle('show');
}

const mediaElements = document.querySelectorAll('.media-element');

    mediaElements.forEach(element => {
        element.addEventListener('click', function() {
            element.classList.toggle('expanded');
        });
    });

    console.log("Parsed");
    let slider = document.querySelector('.slider .list');
    let items = document.querySelectorAll('.slider .list .item');
    let next = document.getElementById('next');
    let prev = document.getElementById('prev');
    let dots = document.querySelectorAll('.slider .dots li');
    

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