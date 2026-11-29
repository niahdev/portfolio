const encodedContact = "d3cxMTAwNDdAbmF2ZXIuY29t";
const contactButtons = [...document.querySelectorAll(".email-reveal")];

function revealContact(event) {
  const email = atob(encodedContact);
  const label = document.querySelector("#contact-email");
  if (label) label.textContent = email;

  for (const button of contactButtons) {
    const link = document.createElement("a");
    link.className = button.className;
    link.classList.remove("email-reveal");
    link.href = `mailto:${email}`;
    link.textContent = "이메일 보내기 ↗";
    button.replaceWith(link);
    if (button === event.currentTarget) link.focus({ preventScroll: true });
  }
}

for (const button of contactButtons) {
  button.hidden = false;
  button.addEventListener("click", revealContact, { once: true });
}
