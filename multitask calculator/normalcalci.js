

//normal calci js code
let input=document.getElementById("input")
let button=[];
for(let i=1;i<17;i++)
{
   button.push(document.getElementById("b"+i));
}
button.forEach((btn,i)=>
               {
                  btn.addEventListener("click",()=>
                  {
                      if(i===15)
                     {
                        input.value='';
                     }              
                     else if(i===14)
                     {
                        input.value=eval(input.value);
                     }
                     else
                     {
                        input.value+=btn.innerText;
                     }
                  });
                  
               });













