let count=0;
const countDisplay=document.getElementById("count");
const increaseBtn=document.getElementById("increase");
const decreaseBtn=document.getElementById("decrease");
const resetBtn= document.getElementById("reset");

function updateCount(){
    countDisplay.textContent=count;
    }
increaseBtn.addEventListener("click",function(){
    count++;
    updateCount();
});
decreaseBtn.addEventListener("click",function(){
    count--;
    updateCount();
});
resetBtn.addEventListener("click",function(){
    count=0;
    updateCount();
});
