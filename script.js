// Smooth scrolling
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        document.querySelector(link.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});

// Search clubs
const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".club-card");

searchInput.addEventListener("keyup", () => {
    const text = searchInput.value.toLowerCase();
    cards.forEach(card => {
        card.style.display = card.innerText.toLowerCase().includes(text)
            ? "block" : "none";
    });
});

// Dark mode
document.getElementById("darkModeBtn").onclick = () => {
    document.body.classList.toggle("dark");
};

// Join club modal
const modal = document.getElementById("joinModal");
const closeBtn = document.getElementById("closeModal");

document.querySelectorAll(".join-btn").forEach(btn => {
    btn.onclick = () => modal.style.display = "block";
});

closeBtn.onclick = () => modal.style.display = "none";

// Form validation
document.getElementById("joinForm").addEventListener("submit", e => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const msg = document.getElementById("formMsg");

    if (name === "" || email === "") {
        msg.innerText = "❌ All fields are required";
        msg.style.color = "red";
    } else {
        msg.innerText = "✅ Successfully applied!";
        msg.style.color = "green";
        e.target.reset();
    }
});
