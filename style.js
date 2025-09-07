const S1 = document.querySelector('.S1');
const Q1 = document.querySelector('.Q1');
const Pic1 = document.querySelector('.Pic1');
const yesbtn = document.querySelector('.yes-btn');
const nobtn = document.querySelector('.no-btn');

yesbtn.addEventListener("click", ()=>{
    Q1.innerHTML= "I know u don't mind !";
    Pic1.src =
        "391d5fb23bd2c813cf96e9e3c55b511f.gif" 
    document.querySelector('.Btn-group').style.display = 'none';  
})
nobtn.addEventListener('mouseover',()=>{
    const nobtnRect = nobtn.getBoundingClientRect();
    const maxX = window.innerWidth - nobtnRect.width;
    const maxY = window.innerHeight - nobtnRect.height;

    const randomX = Math.floor(Math.random()* maxX);
    const randomY = Math.floor(Math.random()* maxY);

    nobtn.style.left = randomX + 'px';
    nobtn.style.top = randomY + 'px';
})