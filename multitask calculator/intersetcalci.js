let button=[];
// storing every button in button array.
for(let i=1;i<=12;i++)
{
    button.push(document.getElementById('b'+i));
}

// accessing the input elements
let amount=document.querySelector(".in1");
let date1=document.querySelector(".in2");
let date2=document.querySelector(".in3");
let interest=document.querySelector(".in4");
let output=document.querySelector(".output");

// focus entering the inputs
let activeInput=amount;

amount.addEventListener('focus',()=>activeInput=amount);
interest.addEventListener('focus',()=>activeInput=interest);

//  defining each button function.
button.forEach((btn,i)=>
{    
    btn.addEventListener('click',()=>
    {
        let value=btn.innerText;
        if(i>=0 && i<=9)
             activeInput.value+=value;
        // calculating the final result.    
        else if(i===10)
            {
                // first calculate the differnce between the dates.
                let d1=new Date(date1.value);
                let d2=new Date(date2.value);
                if(date1.value.trim()==='' || date2.value.trim()==='' || amount.value.trim()=='' || interest.value.trim()=='')
                {
                    output.innerText="fill all the inputs";
                    return;
                }
                if (isNaN(d1.getTime()) || isNaN(d2.getTime())) 
                {
                output.innerText = "Invalid dates";
                return;
                }

                if(d1 >d2) [d1,d2]=[d2,d1];

                let years=d2.getFullYear() - d1.getFullYear();
                let months=d2.getMonth() -  d1.getMonth();
                let days=d2.getDate() - d1.getDate();

                if(days < 0)
                {
                    months--;
                    days+=30;
                }
                if(months < 0)
                {
                    years--;
                    months+=12;
                }
                let totalMonths = years * 12 + months + (days / 30);
               let p = parseFloat(amount.value);
                let r=parseFloat(interest.value);
                let si=(p*r*totalMonths)/100;
              output.innerText = `Years: ${years}, Months: ${months}, Days: ${days}
              Total Interest: ${si}
              Total Amount: ${p + si}`;
            }  
        //clearing the inputs.
        else
            {
                amount.value='';
                date1.value='';
                date2.value='';
                interest.value='';
                output.innerText='';
            }      
    });
}
);

