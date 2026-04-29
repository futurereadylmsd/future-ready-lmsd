(function () {
  const form = document.querySelector(".petition-form");
  if (!form) return;

  const note = document.getElementById("form-note");
  const isLocalReview =
    window.location.protocol === "file:" ||
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";

  if (!isLocalReview) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const data = Object.fromEntries(new FormData(form).entries());
    data.submitted_at = new Date().toISOString();

    const submissions = JSON.parse(localStorage.getItem("futureReadyLmsdSubmissions") || "[]");
    submissions.push(data);
    localStorage.setItem("futureReadyLmsdSubmissions", JSON.stringify(submissions));

    form.reset();
    if (note) {
      note.textContent =
        "Thank you. This local review submission was saved in this browser. When the site is deployed on Netlify, submissions will be collected through Netlify Forms.";
      note.classList.add("success-note");
    }
  });
})();
