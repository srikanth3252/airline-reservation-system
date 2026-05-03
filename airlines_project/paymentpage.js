// Grab buttons
const sendotp_btn = document.getElementById("sendotp");
const paynow_btn = document.getElementById("paynow");
 let k = document.getElementById("name");
 k.value=localStorage.getItem("name");
 let price=document.getElementById("price");
 price.value=localStorage.getItem('price');

// Send OTP function
async function sendotp(phone) {
    const res = await fetch("http://127.0.0.1:3000/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: phone })
    });
    const data = await res.json();
    return data;
}

// Verify OTP function
async function verifyOtp(phone, otp) {
    const res = await fetch("http://127.0.0.1:3000/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: phone, otp: otp })
    });
    const data = await res.json();
    return data;
}

// Send OTP button
sendotp_btn.addEventListener("click", async () => {
    const name = document.getElementById("name").value;
    const upi = document.getElementById("upi").value;
    const number = document.getElementById("number").value;
    const paymentMethod = document.querySelector("input[name='payment']:checked");

    
    if (!number || !name || !upi || !paymentMethod) {
        alert("Please fill all details before sending OTP");
        return;
    }

    if(number.length!=10)
    {
        alert("enter the valid mobile number");
                return;
    }

    try {
        const res = await sendotp(number);
        alert(res.message);
        console.log("Server output:", res);
    } catch (error) {
        alert("Some error occurred");
        console.log(error);
    }
});

// Pay Now button
paynow_btn.addEventListener("click", async () => {
    const mobile_number = document.getElementById("number").value;
    const entered_otp = document.getElementById("otp").value;
   
    try {
        const res = await verifyOtp(mobile_number, entered_otp);
        if (res.message === "otp is verified") {
            alert("Payment success");
            console.log("Server output:", res);
            window.location.href = "paymentsuccesspage .html";
        } else {
            alert(res.message);
            console.log("Server output:", res);
        }
    } catch (error) {
        alert("Some error occurred");
        console.log(error);
    }
});