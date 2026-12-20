/* AI assistance: ChatGPT helped draft two DOM queries and
   a click handler that updates visibility, button text,
   and the aria-expanded accessibility attribute. */

const detailsButton = document.querySelector("#details-toggle");
const projectDetails = document.querySelector("#project-details");

function toggleProjectDetails() {
  const willOpen = projectDetails.hidden;

  projectDetails.hidden = !willOpen;
  detailsButton.setAttribute("aria-expanded", String(willOpen));

  detailsButton.textContent = willOpen
    ? "Hide project details"
    : "Show project details";
}

if (detailsButton && projectDetails) {
  detailsButton.addEventListener("click", toggleProjectDetails);
}