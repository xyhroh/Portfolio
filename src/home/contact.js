// Contact: copy the address for anyone whose browser has no mail app set up.
document.getElementById("copy-email")?.addEventListener("click", async (event) => {
  const button = event.currentTarget;
  try {
    await navigator.clipboard.writeText(button.dataset.email);
    button.textContent = "Email copied";
  } catch {
    button.textContent = button.dataset.email; // clipboard blocked: show it to copy by hand
  }
  setTimeout(() => (button.textContent = "Copy email"), 2500);
});
