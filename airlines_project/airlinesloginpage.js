let btn_send = document.getElementById("btn1");
let submit = document.getElementById("submit");
let user_otp = document.getElementById("otp");

// Send OTP
async function sendOTP(number) {
    const res = await fetch("http://127.0.0.1:3000/send-otp", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ phone: number })
    });

    const data = await res.json();
    return data;
}

// Verify OTP
async function verifyOTP(number, otp) {
    const res = await fetch("http://127.0.0.1:3000/verify-otp", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ phone: number, otp: otp })
    });

    const data = await res.json();
    return data;
}

// Send button
btn_send.addEventListener("click", async () => {
    let mobile_number = document.getElementById("number").value;

    try {
        let response = await sendOTP(mobile_number);

        alert(response.message);
        console.log("Server response:", response);

    } catch (error) {
        console.log(error);
        alert("Error sending OTP");
    }
});

// Submit button
submit.addEventListener("click", async () => {
    let mobile_number = document.getElementById("number").value;
    let otp = user_otp.value;

    try {
        let response = await verifyOTP(mobile_number, otp);

        console.log("Server response:", response);

        if (response.message === "otp is verified") {
            alert("Login Success ✈️");

            setTimeout(() => {
                window.location.href = "searchflights.html";
            }, 1000);

        } else {
            alert(response.message);
        }

    } catch (error) {
        console.log(error);
        alert("Error verifying OTP");
    }
});