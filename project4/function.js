let arr=[];
const randomNumber=Math.floor(Math.random()*(100-1+1))+1
const form=document.getElementById('form');
    const result=document.querySelector('.win');
    const previous1=document.querySelector('.previous')
const remainings=document.querySelector('.remaining')
let number=10;
remainings.innerHTML=number;
form.addEventListener('submit',function(e){
    e.preventDefault()
    const input=parseInt(document.querySelector('.input').value);
    if(input>100||input<0||isNaN(input)){
     result.innerHTML=`Try again`
     return;
    }
    arr.push(input);
    previous1.innerHTML = arr.join(', ');

     if(randomNumber===input){
       result.innerHTML=`🥇🥇🎉YOU WIN `
       form.querySelector('.input').disabled=true;
       return;
    }
    else{
        number--;
        remainings.innerHTML=number;
        if(number===0){
            result.innerHTML='Game over'
            form.querySelector('.input').disabled = true;
            return;
        }else{
            if(randomNumber<input){
             result.innerHTML=`❌guess wrong ,guess number less than ${input}.`
            }else{
                result.innerHTML=`❌guess wrong ,guess number greater than ${input}.`
            }
           
        }
    }
    
})

