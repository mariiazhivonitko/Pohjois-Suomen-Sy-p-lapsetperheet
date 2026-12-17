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

// ===== PAYMENT DETAILS =====
// Change the details here; the donation window shows them automatically.
// TARKISTA (check with the organization before publishing)!
const PAYMENT = {
  receiver: "Pohjois-Suomen syöpälapsiperheet",
  iban: "FI61 4600 0011 2371 67",
  message: "Joululahjoitus",
  mobilepayReceiver: "PSSLP Tuki ry",
  mobilepay: "#10630",
  mobilepayMessage: "Joululahjoitus",
  // Card / online bank payment page from the payment provider (e.g. Paytrail, Stripe).
  // Leave empty "" until the organization has an account: the card option stays hidden.
  cardUrl: "",
  permit: "Rahankeräyslupa RA/2022/1458, Poliisihallitus"   // confirmed by the organization
};

const payDialog = document.getElementById("payDialog");

// Put the PAYMENT details into the window
document.querySelectorAll("[data-pay]").forEach(el => {  // dialog + footer
  const key = el.dataset.pay;
  if (PAYMENT[key]) el.textContent = PAYMENT[key];
});

// Show the card option only when a payment page address is set
if (PAYMENT.cardUrl) {
  document.getElementById("payCardLink").href = PAYMENT.cardUrl;
  document.getElementById("payCard").hidden = false;
}

function donate() {
  const selected = document.querySelector(".amount.selected");
  const amount = Number(customInput.value ||
    (selected ? selected.dataset.amount : 0));

  const sumText = amount > 0 ? amount + " €" : "oma valintasi";
  document.getElementById("paySum").textContent =
    amount > 0 ? "Valitsemasi summa: " + amount + " €" : "";
  payDialog.querySelector('[data-pay="amount"]').textContent = sumText;

  payDialog.showModal();
}

function closeDonate() {
  payDialog.close();
}

// Close the window by clicking outside it
payDialog.addEventListener("click", event => {
  if (event.target === payDialog) closeDonate();
});

// "Kopioi" buttons copy the IBAN / message / number
payDialog.querySelectorAll(".copy").forEach(button => {
  button.addEventListener("click", async () => {
    const text = PAYMENT[button.dataset.copy].replace(/^#/, ""); // copy without the #
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      // older browsers: select a hidden text field and copy
      const field = document.createElement("textarea");
      field.value = text;
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    button.textContent = "Kopioitu ✓";
    setTimeout(() => button.textContent = "Kopioi", 2000);
  });
});

// Close mobile menu after navigation
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("open");
    document.querySelector(".menu-toggle")
      .setAttribute("aria-expanded", "false");
  });
});
