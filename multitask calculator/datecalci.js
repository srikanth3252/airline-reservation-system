let resultBtn = document.getElementById("b1");
let clearBtn = document.getElementById("b2");

let in1 = document.querySelector('.in1');
let in2 = document.querySelector('.in2');
let output = document.querySelector('.output');

// RESULT
resultBtn.addEventListener('click', () => {

    if (!in1.value || !in2.value) {
        output.innerText = "Select both dates";
        return;
    }

    let d1 = new Date(in1.value);
    let d2 = new Date(in2.value);

    if (isNaN(d1.getTime()) || isNaN(d2.getTime())) {
        output.innerText = "Invalid date";
        return;
    }

    if (d1 > d2) [d1, d2] = [d2, d1];

    let diff = d2 - d1;
    let totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));

    let years = d2.getFullYear() - d1.getFullYear();
    let months = d2.getMonth() - d1.getMonth();
    let days = d2.getDate() - d1.getDate();

    if (days < 0) {
        months--;
        let prevMonth = new Date(d2.getFullYear(), d2.getMonth(), 0);
        days += prevMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    output.innerText =
        `Total Days: ${totalDays}
${years} Years, ${months} Months, ${days} Days`;
});

// CLEAR
clearBtn.addEventListener('click', () => {
    in1.value = '';
    in2.value = '';
    output.innerText = '';
});