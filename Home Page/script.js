// window.addEventListener('scroll', function() {
//     var image = document.getElementById('tagline-img');
//     var scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
//     var maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
//     var opacity =  scrollTop/ maxScroll;
    
//     // Ensure the opacity stays between 0 and 1
//     if (opacity > 1) opacity = 1;
//     if (opacity < 0) opacity = 0;

//     image.style.opacity = opacity;
// });

document.addEventListener('DOMContentLoaded', function() {
    // console.log("Parsed");
    document.addEventListener('scroll', function() {
        const box = document.getElementById('tagline-img');
        const windowHeight = window.innerHeight;
        const boxRect = box.getBoundingClientRect();
        const boxTop = boxRect.top;
        const boxHeight = boxRect.height;
    
        // console.log("windowHeight"+ windowHeight);
        // console.log("boxTop"+ boxTop);
        if (boxTop < windowHeight && (boxTop + boxHeight) > 0) {
            const visibleHeight = Math.min(windowHeight - boxTop, boxHeight);
            const opacity = Math.min(1, Math.max(0, visibleHeight / boxHeight));
            // console.log("opacity" + opacity);
            box.style.opacity = opacity;
        } else {
            box.style.opacity = 0;
        }
        // if(windowHeight>boxTop){
        //     box.style.opacity = 1;
        // }
    });
    
    window.addEventListener('resize', function() {
        document.dispatchEvent(new Event('scroll'));
    });
    

});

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

// function toggleMenu() {
//     const dropdownMenu = document.getElementById('menu');
//     if (dropdownMenu.style.display === 'flex') {
//         dropdownMenu.style.display = 'none';
//     } else {
//         dropdownMenu.style.display = 'flex';
//     }
// }

function toggleMenu() {
    const dropdownMenu = document.getElementById('menu');
    dropdownMenu.classList.toggle('show');
}

  