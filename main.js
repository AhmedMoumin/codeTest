let permission
let activatingCode

async function sendCode() {
    permission = await Notification.requestPermission();
    activatingCode = Math.floor(Math.random() * 1340 + 1)
    while ((activatingCode > 999) || (activatingCode < 100)) {
        activatingCode = Math.floor(Math.random() * 1340 + 1)
    }
    if (permission === `granted`) {
        new Notification("Activation Code", {
            body: `Here is the activating code: ${activatingCode}`,
            icon: `https://cdn-icons-png.flaticon.com/128/14090/14090371.png`,
        })
    }
}

function verify() {
    if (Number(document.getElementById("inputCode ").value) === activatingCode) {
        alert("Verified")
    } else {
        alert("Retry, your not Verified")
    }
}