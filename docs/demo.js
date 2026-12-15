if (navigator.clipboard?.writeText) {
  for (const button of document.querySelectorAll("[data-copy]")) {
    const commands = document.getElementById(button.dataset.copy);
    const feedback = button.parentElement.querySelector(".copy-feedback");
    if (!commands || !feedback) continue;

    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(commands.textContent.trim());
        feedback.textContent = "Copied.";
      } catch {
        feedback.textContent = "Select the commands to copy them.";
      }
    });
    button.hidden = false;
  }
}
