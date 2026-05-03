let button = [];
for (let i = 1; i <= 12; i++)
{
    button.push(document.getElementById('b' + i));
}

let output = document.querySelector(".output");
let value1 = document.getElementById("input1");
let value2 = document.getElementById("input2");

let activeInput = value1;

value1.addEventListener("focus", () => activeInput = value1);
value2.addEventListener("focus", () => activeInput = value2);

button.forEach((btn, i) =>
{
    btn.addEventListener('click', () =>
    {

        if (i >= 0 && i <= 9)
        {
            activeInput.value += btn.innerText;
        }

        else if (i === 10)
        {
            let val1 = parseInt(value1.value);
            let val2 = parseInt(value2.value);

            if (isNaN(val1) || isNaN(val2))
            {
                output.innerText = "Enter valid numbers";
                return;
            }

            if (val2 > val1)
            {
                output.innerText = "Invalid (r > n)";
                return;
            }

            let a = factorial(val1) / (factorial(val1 - val2) * factorial(val2));
            output.innerText = "Result: " + a;
        }

        // clear
        else if (i === 11)
        {
            output.innerText = '';
            value1.value = '';
            value2.value = '';
        }
    });
});

function factorial(n)
{
    let res = 1;
    for (let i = 2; i <= n; i++)
    {
        res *= i;
    }
    return res;
}