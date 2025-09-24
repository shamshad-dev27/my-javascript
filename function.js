const body=document.querySelector('body');
const buttoms=document.querySelectorAll('.buttom');
buttoms.forEach(function(buttom){
    buttom.addEventListener('click',function(e){
       
        const key=e.target.id;
        console.log(key)
        switch(key){
            case 'gray':
                body.style.backgroundColor=e.target.id
                break;
            case 'white':
                body.style.backgroundColor=e.target.id
                break;
            case 'blue':
                body.style.backgroundColor=e.target.id
                break;
            case 'yellow':
                body.style.backgroundColor=e.target.id
                break;
        }
    })
})
