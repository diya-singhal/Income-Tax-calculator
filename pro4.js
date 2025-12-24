const form = document.querySelector('form');
form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const Income= document.querySelector('#Income');
    const amount=parseInt(Income.value);

    
    let totalTax=0;
    if(amount<=1200000)
        totalTax=0;
    
    else if(amount<=1600000){
        totalTax=(amount-1200000)*0.15;
    }
    else if(amount<=2000000){
        totalTax=(amount-1600000)*0.20+60000;
    }
    else if(amount<=2400000){
        totalTax=(amount-2000000)*0.25+80000+60000;
    }
    else{

    totalTax=(amount-2400000)*0.30+80000+60000+100000;
    }
    document.querySelector('h2').textContent=`Total Tax: ${totalTax}`;
    form.reset();
})