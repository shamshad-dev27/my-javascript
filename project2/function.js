const form=document.querySelector('form');

form.addEventListener('submit',function(e){
    e.preventDefault();
    const height=parseInt(document.querySelector('#Height').value);
    const weight=parseInt(document.querySelector('#Weight').value);
    const result=document.querySelector('.result');
    if(height===''||height<0||isNaN(height)){
        result.innerHTML=`Please enter the valid height${height}`;
    }else if(weight===''||weight<0||isNaN(weight)){
        result.innerHTML=`Please enter the valid weight${weight}`;
    }else {
        const bmi=(weight/((height**2)/10000)).toFixed(2)
         result.innerHTML=`your BMI is ${bmi}`
    }
})