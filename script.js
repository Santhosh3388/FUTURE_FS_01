// Typing Effect
const text = "Hello, I'm Santhosh Kumar 👋";
let index = 0;

function typeEffect() {
    if (index < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 100);
    }
}
typeEffect();


// Contact Form Message
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("msg").innerText = "Message sent successfully!";
});