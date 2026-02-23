// Login modal
const loginBtn = document.getElementById("loginBtn");
const modal = document.getElementById("loginModal");
const closeBtn = document.querySelector(".close");
const loginSubmit = document.getElementById("loginSubmit");

loginBtn.onclick = () => { modal.style.display = "block"; }
closeBtn.onclick = () => { modal.style.display = "none"; }
window.onclick = (e) => { if(e.target == modal) modal.style.display = "none"; }

// Payment button
document.getElementById("paymentBtn").onclick = () => {
    alert("Redirecting to payment gateway...");
}

// Login submit
loginSubmit.onclick = () => {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    if(username && password) {
        alert(`Bienvenue, ${username}!`);
        modal.style.display = "none";
    } else {
        alert("Veuillez remplir tous les champs");
    }
}