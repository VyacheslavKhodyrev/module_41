const btn1 = document.querySelector('.j-btn-default');
const btn2 = document.querySelector('.j-btn-active');

btn1.addEventListener('click', () => {
  
    btn1.style.display = "none";
    btn2.style.display = "flex";

});

btn2.addEventListener('click', () => {
  
    btn2.style.display = "none";
    btn1.style.display = "flex";

});