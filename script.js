function toggleMenu() {
  const menu = document.getElementById("navLinks");
  const button = document.querySelector(".menu-toggle");
  menu.classList.toggle("open");
  button.setAttribute(
    "aria-expanded",
    menu.classList.contains("open")
  );
}

// Donation amount selection
const amountButtons = document.querySelectorAll(".amount");
const customInput = document.getElementById("customAmount");

amountButtons.forEach(button => {
  button.addEventListener("click", () => {
    amountButtons.forEach(item => item.classList.remove("selected"));
    button.classList.add("selected");
    customInput.value = "";
  });
});

customInput.addEventListener("input", () => {
  amountButtons.forEach(item => item.classList.remove("selected"));
});

function donate() {
  const selected = document.querySelector(".amount.selected");
  const amount = customInput.value ||
    (selected ? selected.dataset.amount : "");

  if (!amount || Number(amount) <= 0) {
    alert("Valitse ensin lahjoitussumma.");
    return;
  }

  // Replace this with your official donation provider URL.
  const donationUrl = "https://YOUR-DONATION-PAGE-URL";

  if (donationUrl.includes("YOUR-DONATION-PAGE-URL")) {
    alert("Valitsemasi lahjoitussumma: " + amount +
      " €. Lahjoituspalvelun osoite tulee vielä lisätä.");
    return;
  }

  window.location.href = donationUrl;
}

// Close mobile menu after navigation
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("open");
    document.querySelector(".menu-toggle")
      .setAttribute("aria-expanded", "false");
  });
});
