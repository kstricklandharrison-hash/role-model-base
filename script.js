const mentors = [
  {
    name: "Jordan M.",
    focus: "Youth Basketball • Math & Goal Setting",
    status: "verified",
    badgeText: "Background Check: Verified",
    rate: "$25 / session",
    story:
      "I worked my way through community college while coaching neighborhood drills. I focus on patience, accountability, and helping kids build confidence when things feel tough."
  },
  {
    name: "Maya R.",
    focus: "Drawing & Creative Writing • Confidence",
    status: "verified",
    badgeText: "Background Check: Verified",
    rate: "$22 / session",
    story:
      "Growing up shy, sketching and journaling helped me find my voice. I love creating a calm, encouraging space where kids can try new ideas without fear of making mistakes."
  },
  {
    name: "Devon T.",
    focus: "Intro to Coding • Everyday Problem Solving",
    status: "pending",
    badgeText: "Screening: In Progress",
    rate: "$25 / session",
    story:
      "I'm a junior IT technician who enjoys breaking big problems into small steps. I want kids to see technology as something they can build with, not just scroll through."
  }
];

function renderMentors(filter = "all") {
  const grid = document.getElementById("mentor-grid");
  if (!grid) return;

  const filtered =
    filter === "all" ? mentors : mentors.filter((m) => m.status === filter);

  grid.innerHTML = "";

  filtered.forEach((mentor) => {
    const card = document.createElement("article");
    card.className = "card mentor-card";

    const top = document.createElement("div");
    top.className = "mentor-top";

    const info = document.createElement("div");
    const nameEl = document.createElement("h3");
    nameEl.textContent = mentor.name;

    const focusEl = document.createElement("p");
    focusEl.className = "role-tag";
    focusEl.textContent = mentor.focus;

    info.append(nameEl, focusEl);

    const badge = document.createElement("span");
    badge.className =
      mentor.status === "verified" ? "badge badge-verified" : "badge badge-pending";
    badge.textContent = mentor.badgeText;

    top.append(info, badge);

    const storyEl = document.createElement("p");
    storyEl.className = "why-box";
    const strong = document.createElement("strong");
    strong.textContent = "Why I'm a good role model: ";
    storyEl.append(strong, mentor.story);

    const footer = document.createElement("div");
    footer.className = "card-footer";

    const rateEl = document.createElement("span");
    rateEl.className = "rate";
    rateEl.textContent = `Sample Rate: ${mentor.rate}`;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-small btn-secondary";
    btn.textContent = "Preview Profile";
    btn.addEventListener("click", () => selectMentor(mentor.name));

    footer.append(rateEl, btn);
    card.append(top, storyEl, footer);
    grid.appendChild(card);
  });
}

function selectMentor(mentorName) {
  const status = document.getElementById("form-status");
  const joinSection = document.getElementById("join");
  if (joinSection) {
    joinSection.scrollIntoView({ behavior: "smooth" });
  }
  if (status) {
    status.textContent = `Previewing demo flow for ${mentorName} (sample profile only).`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderMentors("all");

  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      document
        .querySelectorAll("[data-filter]")
        .forEach((b) => b.classList.remove("btn-primary"));
      button.classList.add("btn-primary");
      renderMentors(button.dataset.filter);
    });
  });

  const form = document.getElementById("demo-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("name");
      const roleSelect = document.getElementById("role-type");
      const status = document.getElementById("form-status");

      const name = nameInput ? nameInput.value.trim() : "";
      const roleType = roleSelect ? roleSelect.value : "Mentor";

      if (status) {
        status.textContent = `Demo entry captured locally for ${name} (${roleType}). Connect a backend/database later to save real submissions.`;
      }
      form.reset();
    });
  }

  let cameraActive = false;
  const cameraBtn = document.getElementById("enable-camera-btn");
  const videoEl = document.getElementById("camera-preview");
  const assessmentForm = document.getElementById("assessment-form");
  const assessmentResult = document.getElementById("assessment-result");

  if (cameraBtn && videoEl) {
    cameraBtn.addEventListener("click", async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (assessmentResult) {
          assessmentResult.textContent =
            "Camera API is not available in this browser context. Use HTTPS or localhost with camera permission.";
        }
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        videoEl.srcObject = stream;
        videoEl.style.display = "block";
        cameraActive = true;
        if (assessmentResult) {
          assessmentResult.textContent = "Camera enabled. Student can now complete the behavioral check.";
        }
      } catch (err) {
        cameraActive = false;
        if (assessmentResult) {
          assessmentResult.textContent =
            "Camera permission was blocked or unavailable. Camera access is required for this test.";
        }
      }
    });
  }

  if (assessmentForm && assessmentResult) {
    assessmentForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const studentName = document.getElementById("student-name")?.value.trim() || "Student";
      const answers = [
        document.getElementById("q-behavior")?.value,
        document.getElementById("q-attitude")?.value,
        document.getElementById("q-discipline")?.value,
        document.getElementById("q-effort")?.value
      ];

      if (!cameraActive) {
        assessmentResult.textContent =
          "Please enable the camera first so we can verify the student is taking the test.";
        return;
      }

      const allPassed = answers.every((val) => val === "pass");
      assessmentResult.textContent = allPassed
        ? `${studentName} passed the behavioral readiness check with camera active (demo preview).`
        : `${studentName}'s responses show areas in behavior, attitude, discipline, or effort to work on before enrolling (demo preview).`;
    });
  }
});