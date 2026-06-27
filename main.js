// Ensure this variable is accessible to both functions
let activatingCode;

async function sendCode() {
    const permission = await Notification.requestPermission();
    
    // Generate a random number between 100 and 999
    activatingCode = Math.floor(Math.random() * 900) + 100;

    if (permission === 'granted') {
        new Notification("Activation Code", {
            body: `Here is the activating code: ${activatingCode}`,
            icon: `https://cdn-icons-png.flaticon.com/128/14090/14090371.png`,
        });
    } else {
        console.log("Notification permission denied.");
    }
}

function verify() {
    // Corrected ID selector (removed the trailing space)
    const inputElement = document.getElementById("inputCode");
    
    if (inputElement && Number(inputElement.value) === activatingCode) {
        alert("Verified");
    } else {
        alert("Retry, you are not Verified");
    }
}
