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

function gotoinstagram(){
    window.location.href ="https://www.instagram.com/breee.avi/";
}

function gotox(){
    window.location.href ="https://twitter.com/elonmusk?ref_src=twsrc%5Egoogle%7Ctwcamp%5Eserp%7Ctwgr%5Eauthor";
}

function gotoyoutube(){
    window.location.href ="https://www.youtube.com/@koenigsegg";
}