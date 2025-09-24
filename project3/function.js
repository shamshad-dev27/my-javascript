let clock=document.getElementById('time1');
setInterval(function(){
    let times=new Date();
    clock.innerHTML=times.toLocaleTimeString();
},1000)