const MAX_SENTENCES = 5;

const initialProfiles = [
  {
    id: "jordan-m",
    name: "Jordan M.",
    initials: "JM",
    avatarUrl: "",
    theme: "warm-editorial",
    category: "role-model",
    categoryLabel: "Role Model / Mentor",
    status: "Verified",
    headline: "Math & Study Habits Mentor • Ages 9–14",
    metaLine: "Online & Local Demo • Recordings/Recaps on request",
    futureCommitment:
      "I care deeply about the habits your child carries into middle school, high school, and beyond—not just tonight’s worksheet. Helping kids learn how to stay calm when something feels hard gives them a strength they’ll use for life.",
    whyLoveTeaching:
      "I love seeing a student shift from 'I cannot do this' to explaining a solution out loud. Math clicks faster when kids feel safe asking questions without judgment. Watching steady confidence carry over into other classes is why I mentor. I keep sessions focused, encouraging, and practical. Every small win builds real momentum.",
    howHelpSucceed: [
      "Breaks multi-step problems into short, clear checkpoints",
      "Asks students to teach back the rule in their own words",
      "Builds a calm 20-minute daily review habit"
    ],
    extraKnow: [
      "Grades 4–8 focus • Patient step-by-step pacing",
      "Shares a short recap note after each session",
      "Demo background & mentor screening completed"
    ],
    recordingOption: "Online session recordings or written recap notes (with family permission)",
    introVideoUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
    introVideoLabel: "60-second mentoring style intro (sample placeholder)"
  },
  {
    id: "elena-v",
    name: "Dr. / Ms. Elena V.",
    initials: "EV",
    avatarUrl: "",
    theme: "warm-editorial",
    category: "teacher",
    categoryLabel: "Independent Teacher",
    status: "Verified",
    headline: "Independent Homeschool & Online Teacher • Writing & Foundations",
    metaLine: "Homeschool & Online • Structured weekly skill targets",
    futureCommitment:
      "Strong reading and clear writing shape every door a student opens later on. I treat your child’s long-term growth with genuine care and patience so they grow into a confident, independent thinker.",
    whyLoveTeaching:
      "Teaching independently lets me tailor explanations to how an individual child actually thinks. I love watching structured sentences and clear reasoning click into place. Patiently guiding students through rough drafts builds lasting pride in their work. Clear routines remove guesswork for both students and parents.",
    howHelpSucceed: [
      "Uses step-by-step checklists from outline to final draft",
      "Checks understanding with quick warm-ups at the start of class",
      "Shares clear weekly skill targets with families"
    ],
    extraKnow: [
      "Grades 3–10 writing & study foundations",
      "Great for homeschool families wanting structured feedback",
      "Online recordings available with parent consent"
    ],
    recordingOption: "Online class recordings available for review (with parent consent)",
    introVideoUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
    introVideoLabel: "Sample teaching walkthrough video (placeholder)"
  },
  {
    id: "maya-r",
    name: "Maya R.",
    initials: "MR",
    avatarUrl: "",
    theme: "forest-sage",
    category: "role-model",
    categoryLabel: "Role Model / Mentor",
    status: "Verified",
    headline: "Reading Confidence & Leadership Mentor • Ages 8–13",
    metaLine: "Online & Local Demo • Written recap notes included",
    futureCommitment:
      "When a child believes their voice matters and they can figure things out, their whole outlook changes. I’m invested in helping your child build self-belief that lasts long after our sessions end.",
    whyLoveTeaching:
      "Helping a hesitant reader find a book or topic that sparks curiosity is one of the best parts of mentoring. I love watching quiet students speak up with steady confidence. Clear structure helps young learners feel grounded from day one. I focus on effort and growth rather than perfection.",
    howHelpSucceed: [
      "Pairs structured reading practice with high-interest topics",
      "Tracks weekly reading milestones so progress feels visible",
      "Encourages calm self-checking before asking for rescue help"
    ],
    extraKnow: [
      "Supports reluctant or nervous readers without pressure",
      "Includes weekly reading progress check-ins",
      "Demo verified mentor profile"
    ],
    recordingOption: "Written session recap notes & approved online practice clips on request",
    introVideoUrl: "",
    introVideoLabel: "No intro video added yet"
  },
  {
    id: "marcus-h",
    name: "Mr. Marcus H.",
    initials: "MH",
    avatarUrl: "",
    theme: "calm-blue",
    category: "teacher",
    categoryLabel: "Independent Teacher",
    status: "Verified",
    headline: "Independent Online Teacher • STEM & Problem Solving",
    metaLine: "Online Sessions • Worked examples & mistake reviews",
    futureCommitment:
      "I want students to grow up curious, resilient, and unafraid of tough problems. Caring about a student’s future means teaching them how to think—not just what to memorize.",
    whyLoveTeaching:
      "I love helping students see how everyday science and problem solving fit together. When a learner spots their own mistake and fixes it calmly, real mastery begins. I keep lessons active, structured, and easy to follow at home.",
    howHelpSucceed: [
      "Demonstrates worked examples before guided student practice",
      "Turns common mistakes into a quick 'spot-the-trap' review",
      "Provides concise recap notes for at-home reinforcement"
    ],
    extraKnow: [
      "Middle & high school STEM concepts",
      "Focuses on calm error-checking habits",
      "Session recording + recap available on request"
    ],
    recordingOption: "Online session recording + step recap available upon family request",
    introVideoUrl: "",
    introVideoLabel: "No intro video added yet"
  }
];

let profiles = [...initialProfiles];
let activeFilter = "all";
let selectedProfileId = profiles[0].id;
let isLoggedIn = false;
let currentUserEmail = "";
let builderAvatarDataUrl = "";
let builderUploadedVideoUrl = "";

const views = {
  directory: document.getElementById("view-directory"),
  join: document.getElementById("view-join"),
  login: document.getElementById("view-login"),
  signup: document.getElementById("view-signup"),
  builder: document.getElementById("view-builder")
};

const navButtons = document.querySelectorAll(".nav-btn");
const rosterListEl = document.getElementById("rosterList");
const filterButtons = document.querySelectorAll(".filter-btn");

const profileSheetEl = document.getElementById("profileSheet");
const sheetAvatarEl = document.getElementById("sheetAvatar");
const sheetInitialsEl = document.getElementById("sheetInitials");
const sheetStatusEl = document.getElementById("sheetStatus");
const sheetCategoryLabelEl = document.getElementById("sheetCategoryLabel");
const sheetNameEl = document.getElementById("sheetName");
const sheetHeadlineEl = document.getElementById("sheetHeadline");
const sheetMetaLineEl = document.getElementById("sheetMetaLine");
const sheetFutureCommitmentEl = document.getElementById("sheetFutureCommitment");
const sheetWhyEl = document.getElementById("sheetWhy");
const sheetSuccessListEl = document.getElementById("sheetSuccessList");
const sheetExtraListEl = document.getElementById("sheetExtraList");
const sheetVideoCaptionEl = document.getElementById("sheetVideoCaption");
const sheetVideoBoxEl = document.getElementById("sheetVideoBox");
const sheetRecordingTextEl = document.getElementById("sheetRecordingText");

const bookingHeadingEl = document.getElementById("bookingHeading");
const bookingForm = document.getElementById("bookingForm");
const bookingConfirmation = document.getElementById("bookingConfirmation");

function getInitials(name) {
  const parts = (name || "MB")
    .replace(/[^A-Za-z0-9\s]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "MB";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function toEmbedUrl(url) {
  if (!url) return "";
  const trimmed = url.trim();
  const watchMatch = trimmed.match(/[?&]v=([^&]+)/);
  if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;
  const shortMatch = trimmed.match(/youtu\.be\/([^?&]+)/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;
  return trimmed;
}

function countSentences(text) {
  const cleaned = (text || "").trim();
  if (!cleaned) return 0;
  const matches = cleaned.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g);
  return matches ? matches.length : 0;
}

function showView(viewName) {
  if (viewName === "builder" && !isLoggedIn) {
    viewName = "login";
  }

  Object.entries(views).forEach(([key, el]) => {
    if (el) el.hidden = key !== viewName;
  });

  navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderRoster() {
  if (!rosterListEl) return;
  const filtered = profiles.filter((p) => {
    if (activeFilter === "all") return true;
    return p.category === activeFilter;
  });

  rosterListEl.innerHTML = filtered
    .map(
      (p) => `
      <button
        type="button"
        class="roster-name-btn ${p.id === selectedProfileId ? "selected" : ""}"
        data-open-profile="${p.id}"
      >
        <span class="roster-person-name">${p.name}</span>
        <span class="roster-person-role">${p.categoryLabel} • ${p.status}</span>
      </button>
    `
    )
    .join("");
}

function renderVideoIntoBox(container, videoUrl, uploadedUrl, caption) {
  if (!container) return;
  const embedSrc = toEmbedUrl(videoUrl);
  if (embedSrc) {
    container.innerHTML = `
      <iframe class="video-frame" src="${embedSrc}" title="${caption || "Intro video"}" allowfullscreen></iframe>
    `;
  } else if (uploadedUrl) {
    container.innerHTML = `<video class="video-frame" src="${uploadedUrl}" controls playsinline></video>`;
  } else {
    container.innerHTML = `<p class="muted" style="margin:0;">${caption || "No intro video added yet."}</p>`;
  }
}

function renderProfileSheet(profileId) {
  const person = profiles.find((p) => p.id === profileId) || profiles[0];
  if (!person) return;
  selectedProfileId = person.id;

  if (profileSheetEl) {
    profileSheetEl.className = `profile-sheet theme-${person.theme || "warm-editorial"}`;
  }

  if (person.avatarUrl) {
    if (sheetAvatarEl) {
      sheetAvatarEl.src = person.avatarUrl;
      sheetAvatarEl.hidden = false;
    }
    if (sheetInitialsEl) sheetInitialsEl.hidden = true;
  } else {
    if (sheetAvatarEl) {
      sheetAvatarEl.removeAttribute("src");
      sheetAvatarEl.hidden = true;
    }
    if (sheetInitialsEl) {
      sheetInitialsEl.textContent = person.initials || getInitials(person.name);
      sheetInitialsEl.hidden = false;
    }
  }

  if (sheetStatusEl) sheetStatusEl.textContent = person.status;
  if (sheetCategoryLabelEl) sheetCategoryLabelEl.textContent = person.categoryLabel;
  if (sheetNameEl) sheetNameEl.textContent = person.name;
  if (sheetHeadlineEl) sheetHeadlineEl.textContent = person.headline;
  if (sheetMetaLineEl) sheetMetaLineEl.textContent = person.metaLine;
  if (sheetFutureCommitmentEl) {
    sheetFutureCommitmentEl.textContent =
      person.futureCommitment ||
      "Caring about your child’s long-term confidence, habits, and future growth.";
  }
  if (sheetWhyEl) sheetWhyEl.textContent = person.whyLoveTeaching;
  if (sheetRecordingTextEl) sheetRecordingTextEl.textContent = person.recordingOption;
  if (sheetVideoCaptionEl) sheetVideoCaptionEl.textContent = person.introVideoLabel;

  if (sheetSuccessListEl) {
    sheetSuccessListEl.innerHTML = person.howHelpSucceed.map((item) => `<li>${item}</li>`).join("");
  }
  if (sheetExtraListEl) {
    sheetExtraListEl.innerHTML = person.extraKnow.map((item) => `<li>${item}</li>`).join("");
  }

  if (bookingHeadingEl) {
    bookingHeadingEl.textContent = `Book a Session with ${person.name}`;
  }
  if (bookingConfirmation) {
    bookingConfirmation.hidden = true;
  }

  renderVideoIntoBox(sheetVideoBoxEl, person.introVideoUrl, "", person.introVideoLabel);
  renderRoster();
}

document.addEventListener("click", (event) => {
  const viewTrigger = event.target.closest("[data-view]");
  if (viewTrigger) {
    showView(viewTrigger.dataset.view);
    return;
  }

  const profileTrigger = event.target.closest("[data-open-profile]");
  if (profileTrigger) {
    renderProfileSheet(profileTrigger.dataset.openProfile);
  }
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderRoster();
  });
});

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const person = profiles.find((p) => p.id === selectedProfileId) || profiles[0];
    const format = document.getElementById("bookingFormat").value;
    const slot = document.getElementById("bookingSlot").value;
    const rec = document.getElementById("bookingRecording").value;
    const goal =
      document.getElementById("bookingGoal").value.trim() ||
      "Supporting long-term confidence and steady learning habits";

    if (bookingConfirmation) {
      bookingConfirmation.hidden = false;
      bookingConfirmation.innerHTML = `
        <strong>Demo Session Request Confirmed on This Page:</strong> ${person.name} • ${format} • ${slot} • ${rec}<br />
        <span><strong>Future / Growth Focus:</strong> ${goal}</span>
      `;
    }
  });
}

/* Join -> Demo Next Step (Wait for Approval Email) */
const joinForm = document.getElementById("joinForm");
const joinWhyEl = document.getElementById("joinWhy");
const joinSentenceCounter = document.getElementById("joinSentenceCounter");
const joinNextStepScreen = document.getElementById("joinNextStepScreen");
const approvalEmailLinkBtn = document.getElementById("approvalEmailLinkBtn");
const fillJoinDemoBtn = document.getElementById("fillJoinDemoBtn");
const fromApprovalBanner = document.getElementById("fromApprovalBanner");

if (joinWhyEl && joinSentenceCounter) {
  joinWhyEl.addEventListener("input", () => {
    const c = countSentences(joinWhyEl.value);
    joinSentenceCounter.textContent = `${c} / ${MAX_SENTENCES} sentences`;
  });
}

if (fillJoinDemoBtn) {
  fillJoinDemoBtn.addEventListener("click", () => {
    document.getElementById("joinName").value = "Ms. Elena V.";
    document.getElementById("joinRole").value = "teacher";
    joinWhyEl.value =
      "Teaching independently lets me tailor explanations to how an individual child actually thinks. I love watching structured sentences and clear reasoning click into place. Patiently guiding students through rough drafts builds lasting pride in their work.";
    document.getElementById("joinFuture").value =
      "Helping every student build confidence, clear thinking, and lasting study habits for their future.";
    document.getElementById("joinExtraInfo").value =
      "Homeschool & online ready, Step-by-step writing checklists, Session recaps shared with parents";
    document.getElementById("joinConsent").checked = true;
    joinSentenceCounter.textContent = `${countSentences(joinWhyEl.value)} / ${MAX_SENTENCES} sentences`;
  });
}

if (joinForm) {
  joinForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (joinNextStepScreen) {
      joinNextStepScreen.hidden = false;
      joinNextStepScreen.scrollIntoView({ behavior: "smooth" });
    }
  });
}

if (approvalEmailLinkBtn) {
  approvalEmailLinkBtn.addEventListener("click", () => {
    isLoggedIn = false;
    if (fromApprovalBanner) fromApprovalBanner.hidden = false;
    const prefillName = document.getElementById("joinName")?.value.trim();
    const prefillFuture = document.getElementById("joinFuture")?.value.trim();
    if (prefillName && document.getElementById("builderName") && !document.getElementById("builderName").value) {
      document.getElementById("builderName").value = prefillName;
    }
    if (prefillFuture && document.getElementById("builderFuture") && !document.getElementById("builderFuture").value) {
      document.getElementById("builderFuture").value = prefillFuture;
    }
    showView("login");
  });
}

/* Separate Login & Sign Up -> Profile Sheet Builder */
const loginForm = document.getElementById("loginForm");
const loginUserEl = document.getElementById("loginUser");
const loginPassEl = document.getElementById("loginPass");
const fillLoginDemoBtn = document.getElementById("fillLoginDemoBtn");
const loginErrorEl = document.getElementById("loginError");

const signupForm = document.getElementById("signupForm");
const signupFeedbackEl = document.getElementById("signupFeedback");

const builderWelcomeTitle = document.getElementById("builderWelcomeTitle");
const logoutBuilderBtn = document.getElementById("logoutBuilderBtn");
const publishToDirectoryBtn = document.getElementById("publishToDirectoryBtn");
const editCurrentInBuilderBtn = document.getElementById("editCurrentInBuilderBtn");

const builderNameEl = document.getElementById("builderName");
const builderHeadlineEl = document.getElementById("builderHeadline");
const builderPhotoFileEl = document.getElementById("builderPhotoFile");
const builderThemeEl = document.getElementById("builderTheme");
const builderFutureEl = document.getElementById("builderFuture");
const builderVideoUrlEl = document.getElementById("builderVideoUrl");
const builderVideoFileEl = document.getElementById("builderVideoFile");
const builderWhyEl = document.getElementById("builderWhy");
const builderSuccessEl = document.getElementById("builderSuccess");
const builderExtraEl = document.getElementById("builderExtra");

const builderLiveSheetEl = document.getElementById("builderLiveSheet");
const builderPreviewAvatarEl = document.getElementById("builderPreviewAvatar");
const builderPreviewInitialsEl = document.getElementById("builderPreviewInitials");
const builderPreviewNameEl = document.getElementById("builderPreviewName");
const builderPreviewHeadlineEl = document.getElementById("builderPreviewHeadline");
const builderPreviewFutureEl = document.getElementById("builderPreviewFuture");
const builderPreviewWhyEl = document.getElementById("builderPreviewWhy");
const builderPreviewSuccessEl = document.getElementById("builderPreviewSuccess");
const builderPreviewExtraEl = document.getElementById("builderPreviewExtra");
const builderPreviewVideoEl = document.getElementById("builderPreviewVideo");

function syncBuilderPreview() {
  const name = builderNameEl?.value.trim() || "Your Name";
  const headline = builderHeadlineEl?.value.trim() || "Your Teaching / Mentoring Focus";
  const theme = builderThemeEl?.value || "warm-editorial";
  const future =
    builderFutureEl?.value.trim() ||
    "I care about your child’s long-term confidence, habits, and future growth just as much as you do.";
  const why =
    builderWhyEl?.value.trim() ||
    "Share why you love teaching or mentoring in a few clear sentences.";
  const successList = (builderSuccessEl?.value || "Structured practice, Calm encouragement")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const extraList = (builderExtraEl?.value || "Session recaps available, Demo profile preview")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  if (builderLiveSheetEl) builderLiveSheetEl.className = `profile-sheet theme-${theme}`;
  if (builderPreviewNameEl) builderPreviewNameEl.textContent = name;
  if (builderPreviewHeadlineEl) builderPreviewHeadlineEl.textContent = headline;
  if (builderPreviewFutureEl) builderPreviewFutureEl.textContent = future;
  if (builderPreviewWhyEl) builderPreviewWhyEl.textContent = why;

  if (builderAvatarDataUrl) {
    if (builderPreviewAvatarEl) {
      builderPreviewAvatarEl.src = builderAvatarDataUrl;
      builderPreviewAvatarEl.hidden = false;
    }
    if (builderPreviewInitialsEl) builderPreviewInitialsEl.hidden = true;
  } else {
    if (builderPreviewAvatarEl) {
      builderPreviewAvatarEl.removeAttribute("src");
      builderPreviewAvatarEl.hidden = true;
    }
    if (builderPreviewInitialsEl) {
      builderPreviewInitialsEl.textContent = getInitials(name);
      builderPreviewInitialsEl.hidden = false;
    }
  }

  if (builderPreviewSuccessEl) {
    builderPreviewSuccessEl.innerHTML = successList.map((i) => `<li>${i}</li>`).join("");
  }
  if (builderPreviewExtraEl) {
    builderPreviewExtraEl.innerHTML = extraList.map((i) => `<li>${i}</li>`).join("");
  }

  renderVideoIntoBox(
    builderPreviewVideoEl,
    builderVideoUrlEl?.value.trim() || "",
    builderUploadedVideoUrl,
    "Add a YouTube/MP4 link or upload a short intro video to preview it here."
  );
}

if (fillLoginDemoBtn) {
  fillLoginDemoBtn.addEventListener("click", () => {
    if (loginUserEl) loginUserEl.value = "elena.demo@mentorbridge.org";
    if (loginPassEl) loginPassEl.value = "DEMO-2026";
    if (loginErrorEl) loginErrorEl.hidden = true;
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const u = loginUserEl?.value.trim() || "";
    const p = loginPassEl?.value.trim() || "";
    if (!u || !p) {
      if (loginErrorEl) loginErrorEl.hidden = false;
      return;
    }
    if (loginErrorEl) loginErrorEl.hidden = true;
    isLoggedIn = true;
    currentUserEmail = u;
    if (builderWelcomeTitle) {
      builderWelcomeTitle.textContent = `Profile Sheet Builder • ${u}`;
    }
    if (builderNameEl && !builderNameEl.value.trim()) {
      builderNameEl.value = "Ms. Elena V.";
    }
    syncBuilderPreview();
    showView("builder");
  });
}

if (signupForm) {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const sName = document.getElementById("signupName")?.value.trim() || "Demo Member";
    const sEmail = document.getElementById("signupEmail")?.value.trim() || "elena.demo@mentorbridge.org";
    const sPass = document.getElementById("signupPass")?.value.trim() || "";
    if (!sPass) {
      if (signupFeedbackEl) {
        signupFeedbackEl.hidden = false;
        signupFeedbackEl.textContent = "Please create a demo passcode first.";
      }
      return;
    }
    if (loginUserEl) loginUserEl.value = sEmail;
    if (builderNameEl && !builderNameEl.value.trim()) builderNameEl.value = sName;
    if (signupFeedbackEl) {
      signupFeedbackEl.hidden = false;
      signupFeedbackEl.textContent = `Demo account created for ${sName}. Use Login when ready to open your Profile Sheet.`;
    }
  });
}

if (logoutBuilderBtn) {
  logoutBuilderBtn.addEventListener("click", () => {
    isLoggedIn = false;
    if (loginPassEl) loginPassEl.value = "";
    showView("login");
  });
}

if (editCurrentInBuilderBtn) {
  editCurrentInBuilderBtn.addEventListener("click", () => {
    const person = profiles.find((p) => p.id === selectedProfileId) || profiles[0];
    if (builderNameEl) builderNameEl.value = person.name;
    if (builderHeadlineEl) builderHeadlineEl.value = person.headline;
    if (builderThemeEl) builderThemeEl.value = person.theme || "warm-editorial";
    if (builderFutureEl) builderFutureEl.value = person.futureCommitment || "";
    if (builderVideoUrlEl) builderVideoUrlEl.value = person.introVideoUrl || "";
    if (builderWhyEl) builderWhyEl.value = person.whyLoveTeaching;
    if (builderSuccessEl) builderSuccessEl.value = person.howHelpSucceed.join(", ");
    if (builderExtraEl) builderExtraEl.value = person.extraKnow.join(", ");
    builderAvatarDataUrl = person.avatarUrl || "";
    syncBuilderPreview();
    showView("builder");
  });
}

if (publishToDirectoryBtn) {
  publishToDirectoryBtn.addEventListener("click", () => {
    const name = builderNameEl?.value.trim() || "New Mentor / Teacher";
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "custom-profile";
    const newProfile = {
      id,
      name,
      initials: getInitials(name),
      avatarUrl: builderAvatarDataUrl,
      theme: builderThemeEl?.value || "warm-editorial",
      category: "teacher",
      categoryLabel: "Independent Teacher / Mentor",
      status: "Approved (Demo)",
      headline: builderHeadlineEl?.value.trim() || "Custom Demo Profile",
      metaLine: currentUserEmail ? `Demo Account • ${currentUserEmail}` : "Custom Demo Profile",
      futureCommitment:
        builderFutureEl?.value.trim() ||
        "Caring about your child’s long-term confidence, habits, and future growth just as much as you do.",
      whyLoveTeaching: builderWhyEl?.value.trim() || "Passionate about helping students grow.",
      howHelpSucceed: (builderSuccessEl?.value || "Clear guidance, Steady practice")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      extraKnow: (builderExtraEl?.value || "Custom demo profile sheet")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      recordingOption: "Recording & recap preferences set per family",
      introVideoUrl: builderVideoUrlEl?.value.trim() || "",
      introVideoLabel: builderVideoUrlEl?.value.trim()
        ? "Intro video attached"
        : builderUploadedVideoUrl
        ? "Uploaded session video preview"
        : "No intro video added yet"
    };

    const existingIdx = profiles.findIndex((p) => p.id === id);
    if (existingIdx >= 0) {
      profiles[existingIdx] = newProfile;
    } else {
      profiles.unshift(newProfile);
    }

    selectedProfileId = newProfile.id;
    renderProfileSheet(newProfile.id);
    showView("directory");
  });
}

if (builderPhotoFileEl) {
  builderPhotoFileEl.addEventListener("change", () => {
    const file = builderPhotoFileEl.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        builderAvatarDataUrl = reader.result;
        syncBuilderPreview();
      }
    };
    reader.readAsDataURL(file);
  });
}

if (builderVideoFileEl) {
  builderVideoFileEl.addEventListener("change", () => {
    const file = builderVideoFileEl.files?.[0];
    if (!file) return;
    if (builderUploadedVideoUrl) URL.revokeObjectURL(builderUploadedVideoUrl);
    builderUploadedVideoUrl = URL.createObjectURL(file);
    syncBuilderPreview();
  });
}

[
  builderNameEl,
  builderHeadlineEl,
  builderThemeEl,
  builderFutureEl,
  builderVideoUrlEl,
  builderWhyEl,
  builderSuccessEl,
  builderExtraEl
].forEach((el) => {
  if (el) el.addEventListener("input", syncBuilderPreview);
});

renderProfileSheet(selectedProfileId);
syncBuilderPreview();
showView("directory");
