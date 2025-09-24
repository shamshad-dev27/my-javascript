const randomColor= function(){
    const hexcode="123456789abcdef";
    let color="#";
    for(let i=0;i<6;i++){
        color+=hexcode[Math.floor(Math.random()*16)];
    }
    return color;
}

 let setInter;
 let interval =function(){
   if(!setInter){
     setInter=setInterval(function(){
        document.body.style.backgroundColor=randomColor();
    },1000)
   }
 }
 let interclean =function(){
    clearInterval(setInter);
    setInter=null;
 }
  document.querySelector("#start").addEventListener('click', interval);
 document.querySelector("#stop").addEventListener('click',interclean);