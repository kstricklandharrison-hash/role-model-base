const MAX_SENTENCES = 5;

const profiles = [
  {
    id: "jordan-m",
    name: "Jordan M.",
    category: "role-model",
    status: "Verified",
    headline: "Math & Study Habits Mentor • Ages 9–14",
    whyLoveTeaching:
      "I love seeing a student shift from 'I cannot do this' to explaining a solution out loud. Math clicks faster when kids feel safe asking questions without judgment. Watching steady confidence carry over into other classes is why I mentor. I keep sessions focused, encouraging, and practical. Every small win builds real momentum.",
    howHelpSucceed: [
      "Breaks multi-step problems into short, clear checkpoints",
      "Asks students to teach back the rule in their own words",
      "Builds a calm 20-minute daily review habit"
    ],
    recordingOption: "Online session recordings or written recap notes (with family permission)",
    introVideoUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
    introVideoLabel: "60-second mentoring style intro (sample placeholder)"
  },
  {
    id: "maya-r",
    name: "Maya R.",
    category: "role-model",
    status: "Verified",
    headline: "Reading Confidence & Leadership Mentor • Ages 8–13",
    whyLoveTeaching:
      "Helping a hesitant reader find a book or topic that sparks curiosity is one of the best parts of mentoring. I love watching quiet students speak up with steady confidence. Clear structure helps young learners feel grounded from day one. I focus on effort and growth rather than perfection.",
    howHelpSucceed: [
      "Pairs structured reading practice with high-interest topics",
      "Tracks weekly reading milestones so progress feels visible",
      "Encourages calm self-checking before asking for rescue help"
    ],
    recordingOption: "Written session recap notes & approved online practice clips on request",
    introVideoUrl: "",
    introVideoLabel: "No intro video added yet (text & recap summary only)"
  },
  {
    id: "devon-t",
    name: "Devon T.",
    category: "role-model",
    status: "Screening",
    headline: "Goal-Setting & Sports/Focus Mentor • Ages 10–16",
    whyLoveTeaching:
      "I enjoy helping young people connect daily discipline with goals they actually care about. When a student learns how to reset after a tough day, their focus changes everywhere. I keep expectations clear, steady, and supportive. Consistency matters more than flashy pep talks.",
    howHelpSucceed: [
      "Sets one clear weekly goal with simple daily check-ins",
      "Uses quick focus resets for homework and practice blocks",
      "Reinforces accountability and respectful communication"
    ],
    recordingOption: "Session recap sheet after each meeting (no video recording during screening)",
    introVideoUrl: "",
    introVideoLabel: "Optional intro video slot ready"
  },
  {
    id: "elena-v",
    name: "Coach / Ms. Elena V.",
    category: "teacher",
    status: "Verified",
    headline: "Independent Homeschool & Online Teacher • Writing & Foundations",
    whyLoveTeaching:
      "Teaching independently lets me tailor explanations to how an individual child actually thinks. I love watching structured sentences and clear reasoning click into place. Patiently guiding students through rough drafts builds lasting pride in their work. Clear routines remove guesswork for both students and parents.",
    howHelpSucceed: [
      "Uses step-by-step checklists from outline to final draft",
      "Checks understanding with quick warm-ups at the start of class",
      "Shares clear weekly skill targets with families"
    ],
    recordingOption: "Online class recordings available for review (with parent consent)",
    introVideoUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
    introVideoLabel: "Sample teaching walkthrough video (placeholder)"
  },
  {
    id: "marcus-h",
    name: "Mr. Marcus H.",
    category: "teacher",
    status: "Verified",
    headline: "Independent Online Teacher • STEM & Problem Solving",
    whyLoveTeaching:
      "I love helping students see how everyday science and problem solving fit together. When a learner spots their own mistake and fixes it calmly, real mastery begins. I keep lessons active, structured, and easy to follow at home.",
    howHelpSucceed: [
      "Demonstrates worked examples before guided student practice",
      "Turns common mistakes into a quick 'spot-the-trap' review",
      "Provides concise recap notes for at-home reinforcement"
    ],
    recordingOption: "Online session recording + step recap available upon family request",
    introVideoUrl: "",
    introVideoLabel: "No intro video added yet"
  }
];

const roleModelGrid = document.getElementById("roleModelGrid");
const teacherGrid = document.getElementById("teacherGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

const detailName = document.getElementById("detailName");
const detailRole = document.getElementById("detailRole");
const detailStatus = document.getElementById("detailStatus");
const detailWhy = document.getElementById("detailWhy");
const detailSuccessList = document.getElementById("detailSuccessList");
const detailRecording = document.getElementById("detailRecording");
const detailVideoInfo = document.getElementById("detailVideoInfo");
const detailVideoPreview = document.getElementById("detailVideoPreview");
const jumpToBookingBtn = document.getElementById("jumpToBookingBtn");

const bookingProvider = document.getElementById("bookingProvider");
const bookingFormat = document.getElementById("bookingFormat");
const bookingSlot = document.getElementById("bookingSlot");
const bookingRecording = document.getElementById("bookingRecording");
const bookingGoal = document.getElementById("bookingGoal");
const bookingForm = document.getElementById("bookingForm");
const bookingConfirmation = document.getElementById("bookingConfirmation");

const pitchForm = document.getElementById("pitchForm");
const pitchWhy = document.getElementById("pitchWhy");
const sentenceCounter = document.getElementById("sentenceCounter");
const sentenceWarning = document.getElementById("sentenceWarning");
const pitchPreviewOutput = document.getElementById("pitchPreviewOutput");

const idUploadInput = document.getElementById("idUploadInput");
const credentialsUploadInput = document.getElementById("credentialsUploadInput");
const idFileStatus = document.getElementById("idFileStatus");
const credentialsFileStatus = document.getElementById("credentialsFileStatus");
const bgLegalNameInput = document.getElementById("bgLegalName");
const bgDobInput = document.getElementById("bgDob");
const bgJurisdictionInput = document.getElementById("bgJurisdiction");
const bgAddressHistoryInput = document.getElementById("bgAddressHistory");
const bgExperienceNoteInput = document.getElementById("bgExperienceNote");
const bgScreeningDocsInput = document.getElementById("bgScreeningDocsInput");
const bgScreeningDocsStatus = document.getElementById("bgScreeningDocsStatus");
const bgConsentDocInput = document.getElementById("bgConsentDocInput");
const bgFingerprintDocInput = document.getElementById("bgFingerprintDocInput");
const bgAdditionalDocsInput = document.getElementById("bgAdditionalDocsInput");
const bgConsentDocStatus = document.getElementById("bgConsentDocStatus");
const bgFingerprintDocStatus = document.getElementById("bgFingerprintDocStatus");
const bgAdditionalDocsStatus = document.getElementById("bgAdditionalDocsStatus");
const bgConsentCheckbox = document.getElementById("bgConsentCheckbox");
const fillVerificationSampleBtn = document.getElementById("fillVerificationSampleBtn");
const clearScreeningDocsBtn = document.getElementById("clearScreeningDocsBtn");

const pitchVideoModeEl = document.getElementById("pitchVideoMode");
const videoUrlPanelEl = document.getElementById("videoUrlPanel");
const videoUploadPanelEl = document.getElementById("videoUploadPanel");
const videoRecordPanelEl = document.getElementById("videoRecordPanel");
const pitchVideoFileInputEl = document.getElementById("pitchVideoFileInput");
const pitchVideoFileStatusEl = document.getElementById("pitchVideoFileStatus");
const startRecordVideoBtnEl = document.getElementById("startRecordVideoBtn");
const stopRecordVideoBtnEl = document.getElementById("stopRecordVideoBtn");
const clearRecordedVideoBtnEl = document.getElementById("clearRecordedVideoBtn");
const recordVideoStatusEl = document.getElementById("recordVideoStatus");
const pitchRecordedVideoPreviewEl = document.getElementById("pitchRecordedVideoPreview");

const idSourceModeEl = document.getElementById("idSourceMode");
const idUploadPanelEl = document.getElementById("idUploadPanel");
const idCameraPanelEl = document.getElementById("idCameraPanel");
const startIdCameraBtnEl = document.getElementById("startIdCameraBtn");
const captureIdPhotoBtnEl = document.getElementById("captureIdPhotoBtn");
const clearIdSourceBtnEl = document.getElementById("clearIdSourceBtn");
const idCameraLiveVideoEl = document.getElementById("idCameraLiveVideo");
const idCapturedImagePreviewEl = document.getElementById("idCapturedImagePreview");

const credentialsSourceModeEl = document.getElementById("credentialsSourceMode");
const credentialsUploadPanelEl = document.getElementById("credentialsUploadPanel");
const credentialsCameraPanelEl = document.getElementById("credentialsCameraPanel");
const startCredCameraBtnEl = document.getElementById("startCredCameraBtn");
const captureCredPhotoBtnEl = document.getElementById("captureCredPhotoBtn");
const clearCredSourceBtnEl = document.getElementById("clearCredSourceBtn");
const credCameraLiveVideoEl = document.getElementById("credCameraLiveVideo");
const credCapturedImagePreviewEl = document.getElementById("credCapturedImagePreview");

let activeFilter = "all";
let selectedProfileId = profiles[0].id;

let mediaRecorder = null;
let recordedChunks = [];
let activeStream = null;
let activeVideoObjectUrl = "";
let activeVideoSummary = "";

let idStream = null;
let idCapturedSummary = "";

let credStream = null;
let credCapturedSummary = "";

let sampleScreeningDocsSummary = "";
let sampleBgDocsSummary = null;

function stopStream(streamRef) {
  if (streamRef) {
    streamRef.getTracks().forEach((track) => track.stop());
  }
}

function countSentences(text) {
  const cleaned = (text || "").trim();
  if (!cleaned) return 0;

  // Mask common abbreviations, multi-letter initials, and decimals so periods inside them aren't counted
  const protectedText = cleaned
    .replace(/\b(?:Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs|etc|approx|e\.g|i\.e)\./gi, (match) =>
      match.replace(/\./g, "DOT")
    )
    .replace(/\b([A-Za-z]\.){2,}/g, (match) => match.replace(/\./g, "DOT"))
    .replace(/(\d)\.(\d)/g, "$1DOT$2");

  const segments = protectedText.match(/[^.!?]+(?:[.!?]+|$)/g);
  if (!segments) return 0;

  return segments
    .map((part) => part.replace(/DOT/g, ".").trim())
    .filter((part) => /[A-Za-z0-9]/.test(part)).length;
}

function toEmbedUrl(url) {
  if (!url) return "";
  const trimmed = url.trim();
  const watchMatch = trimmed.match(/[?&]v=([^&]+)/);
  if (watchMatch) {
    return `https://www.youtube.com/embed/${watchMatch[1]}`;
  }
  const shortMatch = trimmed.match(/youtu\.be\/([^?&]+)/);
  if (shortMatch) {
    return `https://www.youtube.com/embed/${shortMatch[1]}`;
  }
  return trimmed;
}

function createProfileCard(profile) {
  const card = document.createElement("article");
  card.className = "profile-card";

  const bulletsHtml = profile.howHelpSucceed
    .map((item) => `<li>${item}</li>`)
    .join("");

  const videoTag = profile.introVideoUrl
    ? `<span class="info-tag">Intro video included</span>`
    : `<span class="info-tag">Optional video slot</span>`;

  card.innerHTML = `
    <div>
      <div class="card-top">
        <div>
          <h3>${profile.name}</h3>
          <p class="muted">${profile.headline}</p>
        </div>
        <span class="badge">${profile.status}</span>
      </div>

      <p class="why-quote">${profile.whyLoveTeaching}</p>

      <ul class="clean-list">
        ${bulletsHtml}
      </ul>
    </div>

    <div>
      <div class="tag-row">
        <span class="info-tag">${profile.recordingOption}</span>
        ${videoTag}
      </div>

      <div class="card-actions">
        <button type="button" class="btn" data-preview-id="${profile.id}">Preview Profile</button>
        <button type="button" class="btn btn-primary" data-book-id="${profile.id}">Book Session</button>
      </div>
    </div>
  `;

  return card;
}

function renderCards() {
  roleModelGrid.innerHTML = "";
  teacherGrid.innerHTML = "";

  const roleModels = profiles.filter((p) => {
    if (p.category !== "role-model") return false;
    if (activeFilter === "verified") return p.status === "Verified";
    if (activeFilter === "screening") return p.status === "Screening";
    return true;
  });

  if (roleModels.length === 0) {
    roleModelGrid.innerHTML = `<p class="muted">No sample role models match this filter.</p>`;
  } else {
    roleModels.forEach((p) => roleModelGrid.appendChild(createProfileCard(p)));
  }

  const teachers = profiles.filter((p) => p.category === "teacher");
  teachers.forEach((p) => teacherGrid.appendChild(createProfileCard(p)));
}

function renderProfileDetail(profileId, scrollIntoView = false) {
  const profile = profiles.find((p) => p.id === profileId) || profiles[0];
  selectedProfileId = profile.id;

  detailStatus.textContent = profile.status;
  detailName.textContent = profile.name;
  detailRole.textContent = profile.headline;
  detailWhy.textContent = profile.whyLoveTeaching;
  detailRecording.textContent = profile.recordingOption;

  detailSuccessList.innerHTML = profile.howHelpSucceed
    .map((item) => `<li>${item}</li>`)
    .join("");

  const embedSrc = toEmbedUrl(profile.introVideoUrl);
  if (embedSrc) {
    detailVideoInfo.textContent = profile.introVideoLabel;
    detailVideoPreview.hidden = false;
    detailVideoPreview.innerHTML = `
      <iframe
        class="video-frame"
        src="${embedSrc}"
        title="${profile.name} intro video preview"
        allowfullscreen
      ></iframe>
    `;
  } else {
    detailVideoInfo.textContent = profile.introVideoLabel;
    detailVideoPreview.hidden = true;
    detailVideoPreview.innerHTML = "";
  }

  if (scrollIntoView) {
    document.getElementById("profileDetail").scrollIntoView({ behavior: "smooth" });
  }
}

function populateBookingDropdown() {
  bookingProvider.innerHTML = profiles
    .map((p) => `<option value="${p.id}">${p.name} — ${p.headline}</option>`)
    .join("");
  bookingProvider.value = selectedProfileId;
}

function updateSentenceCounter() {
  if (!pitchWhy || !sentenceCounter) return;
  const count = countSentences(pitchWhy.value);
  sentenceCounter.textContent = `${count} / ${MAX_SENTENCES} sentences`;

  const overLimit = count > MAX_SENTENCES;
  sentenceCounter.classList.toggle("over-limit", overLimit);
  if (sentenceWarning) {
    sentenceWarning.hidden = !overLimit;
  }
}

function formatFileSummary(inputEl, fallbackText) {
  const file = inputEl && inputEl.files && inputEl.files[0];
  if (!file) return fallbackText;
  const sizeKb = Math.max(1, Math.round(file.size / 1024));
  return `${file.name} (${sizeKb} KB)`;
}

function formatFilesList(inputEl, fallbackText) {
  const files = inputEl && inputEl.files ? Array.from(inputEl.files) : [];
  if (files.length === 0) return fallbackText;

  return files
    .map((file) => {
      const kb = Math.max(1, Math.round(file.size / 1024));
      return `${file.name} (${kb} KB)`;
    })
    .join(", ");
}

function getScreeningDocsSummary() {
  const hasRealFiles = Boolean(
    bgScreeningDocsInput && bgScreeningDocsInput.files && bgScreeningDocsInput.files.length
  );
  if (hasRealFiles) {
    const count = bgScreeningDocsInput.files.length;
    return `${count} file(s): ${formatFilesList(
      bgScreeningDocsInput,
      "None uploaded (demo)"
    )}`;
  }
  if (sampleScreeningDocsSummary) {
    return sampleScreeningDocsSummary;
  }
  return "None uploaded (demo)";
}

function getBackgroundDocsSummary() {
  const hasRealFiles =
    Boolean(bgConsentDocInput && bgConsentDocInput.files && bgConsentDocInput.files.length) ||
    Boolean(bgFingerprintDocInput && bgFingerprintDocInput.files && bgFingerprintDocInput.files.length) ||
    Boolean(bgAdditionalDocsInput && bgAdditionalDocsInput.files && bgAdditionalDocsInput.files.length);

  if (hasRealFiles) {
    return {
      consentDoc: formatFileSummary(bgConsentDocInput, "Not uploaded (demo)"),
      fingerprintDoc: formatFileSummary(bgFingerprintDocInput, "Not uploaded (demo)"),
      extraDocs: formatFilesList(bgAdditionalDocsInput, "Not uploaded (demo)")
    };
  }

  if (sampleBgDocsSummary) {
    return sampleBgDocsSummary;
  }

  return {
    consentDoc: "Not uploaded (demo)",
    fingerprintDoc: "Not uploaded (demo)",
    extraDocs: "Not uploaded (demo)"
  };
}

function getCurrentVideoSummary() {
  const mode = pitchVideoModeEl ? pitchVideoModeEl.value : "url";
  if (mode === "url") {
    const urlVal = document.getElementById("pitchVideoUrl").value.trim();
    return urlVal || "None added (optional)";
  }
  if (mode === "upload") {
    const file = pitchVideoFileInputEl && pitchVideoFileInputEl.files && pitchVideoFileInputEl.files[0];
    if (!file) return "No video file selected yet";
    const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
    return `Uploaded file: ${file.name} (${sizeMb} MB • session preview)`;
  }
  return activeVideoSummary || "No recorded video yet";
}

function getActiveIdSummary() {
  const mode = idSourceModeEl ? idSourceModeEl.value : "upload";
  if (mode === "upload") {
    return formatFileSummary(idUploadInput, "Not uploaded (demo optional)");
  }
  return idCapturedSummary || "No camera ID photo captured yet";
}

function getActiveCredentialsSummary() {
  const mode = credentialsSourceModeEl ? credentialsSourceModeEl.value : "upload";
  if (mode === "upload") {
    return formatFileSummary(credentialsUploadInput, "Not uploaded (demo optional)");
  }
  return credCapturedSummary || "No camera credential photo captured yet";
}

function renderPitchVerificationPacket({ idLabel, credsLabel } = {}) {
  const name = document.getElementById("pitchName").value.trim() || "Sample Mentor / Teacher";
  const roleType = document.getElementById("pitchRoleType").value;
  const whyText = pitchWhy.value.trim() || "Sample teaching motivation preview.";
  const sentenceCount = countSentences(whyText);
  const recordingChoice = document.getElementById("pitchRecording").value;

  const successItems = (document.getElementById("pitchSuccess").value || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  if (sentenceCount > MAX_SENTENCES) {
    updateSentenceCounter();
    pitchWhy.focus();
    return;
  }

  const finalIdLabel = idLabel || getActiveIdSummary();
  const finalCredsLabel = credsLabel || getActiveCredentialsSummary();
  const screeningDocsText = getScreeningDocsSummary();
  const bgDocs = getBackgroundDocsSummary();
  const videoLine = getCurrentVideoSummary();
  const legalName = (bgLegalNameInput && bgLegalNameInput.value.trim()) || "Not provided in demo";
  const dobValue = (bgDobInput && bgDobInput.value) || "Not entered (demo)";
  const jurisdiction =
    (bgJurisdictionInput && bgJurisdictionInput.value.trim()) || "Not selected";
  const addressHistory =
    (bgAddressHistoryInput && bgAddressHistoryInput.value.trim()) || "Not entered (demo)";
  const expNote = (bgExperienceNoteInput && bgExperienceNoteInput.value.trim()) || "None entered";
  const consented = Boolean(bgConsentCheckbox && bgConsentCheckbox.checked);

  pitchPreviewOutput.hidden = false;
  pitchPreviewOutput.innerHTML = `
    <strong>Demo Pitch &amp; Verification Packet for ${name}</strong> (${roleType} • ${sentenceCount}/${MAX_SENTENCES} sentences)<br />
    <p style="margin: 8px 0;">${whyText}</p>
    <ul class="verification-summary-list">
      <li><strong>How I Help Students Succeed:</strong> ${
        successItems.length ? successItems.join(" • ") : "Structured steps & check-ins"
      }</li>
      <li><strong>Recordings / Recaps:</strong> ${recordingChoice}</li>
      <li><strong>Profile Video:</strong> ${videoLine}</li>
      <li><strong>ID File (Demo):</strong> ${finalIdLabel}</li>
      <li><strong>Credentials Document (Demo):</strong> ${finalCredsLabel}</li>
      <li><strong>Credentials &amp; Screening Notes Files (Demo):</strong> ${screeningDocsText}</li>
      <li><strong>Background Check Docs (SSN Not Required • Demo):</strong> Consent form: ${bgDocs.consentDoc} • Fingerprint/Clearance receipt: ${bgDocs.fingerprintDoc} • Additional docs: ${bgDocs.extraDocs}</li>
      <li><strong>Background Check Info (SSN Not Required • Demo — Not Saved):</strong> Legal name: ${legalName} • DOB: ${dobValue} • State/Region: ${jurisdiction} • Address/History: ${addressHistory} • Notes: ${expNote}</li>
      <li><strong>Background Check Consent:</strong> ${
        consented ? "Consent checked (Demo pending review — not saved)" : "Consent not checked yet"
      }</li>
    </ul>
  `;
}

function setActiveVideoObjectUrl(blobOrFile, labelText) {
  if (activeVideoObjectUrl) {
    URL.revokeObjectURL(activeVideoObjectUrl);
    activeVideoObjectUrl = "";
  }

  if (!blobOrFile) {
    activeVideoSummary = "";
    if (pitchRecordedVideoPreviewEl) {
      pitchRecordedVideoPreviewEl.pause();
      pitchRecordedVideoPreviewEl.removeAttribute("src");
      pitchRecordedVideoPreviewEl.hidden = true;
    }
    return;
  }

  activeVideoObjectUrl = URL.createObjectURL(blobOrFile);
  activeVideoSummary = labelText;

  if (pitchRecordedVideoPreviewEl) {
    pitchRecordedVideoPreviewEl.src = activeVideoObjectUrl;
    pitchRecordedVideoPreviewEl.hidden = false;
  }
}

function syncVideoSourcePanels() {
  const mode = pitchVideoModeEl ? pitchVideoModeEl.value : "url";
  if (videoUrlPanelEl) videoUrlPanelEl.hidden = mode !== "url";
  if (videoUploadPanelEl) videoUploadPanelEl.hidden = mode !== "upload";
  if (videoRecordPanelEl) videoRecordPanelEl.hidden = mode !== "record";
}

function syncIdPanels() {
  const mode = idSourceModeEl ? idSourceModeEl.value : "upload";
  if (idUploadPanelEl) idUploadPanelEl.hidden = mode !== "upload";
  if (idCameraPanelEl) idCameraPanelEl.hidden = mode !== "camera";
}

function syncCredPanels() {
  const mode = credentialsSourceModeEl ? credentialsSourceModeEl.value : "upload";
  if (credentialsUploadPanelEl) credentialsUploadPanelEl.hidden = mode !== "upload";
  if (credentialsCameraPanelEl) credentialsCameraPanelEl.hidden = mode !== "camera";
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderCards();
  });
});

document.addEventListener("click", (event) => {
  const previewBtn = event.target.closest("[data-preview-id]");
  if (previewBtn) {
    renderProfileDetail(previewBtn.dataset.previewId, true);
    return;
  }

  const bookBtn = event.target.closest("[data-book-id]");
  if (bookBtn) {
    const id = bookBtn.dataset.bookId;
    renderProfileDetail(id, false);
    bookingProvider.value = id;
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  }
});

jumpToBookingBtn.addEventListener("click", () => {
  bookingProvider.value = selectedProfileId;
  document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const provider = profiles.find((p) => p.id === bookingProvider.value) || profiles[0];
  const goalText = bookingGoal.value.trim() || "General mentorship / study support";

  bookingConfirmation.hidden = false;
  bookingConfirmation.innerHTML = `
    <strong>Demo Booking Request Ready:</strong> ${provider.name} •
    <strong>Format:</strong> ${bookingFormat.value} •
    <strong>Time:</strong> ${bookingSlot.value} •
    <strong>Recording / Recap:</strong> ${bookingRecording.value}<br />
    <span><strong>Focus Note:</strong> ${goalText}</span>
  `;
});

if (pitchWhy) {
  pitchWhy.addEventListener("input", updateSentenceCounter);
  pitchWhy.addEventListener("change", updateSentenceCounter);
}

if (pitchVideoModeEl) {
  pitchVideoModeEl.addEventListener("change", syncVideoSourcePanels);
}

if (pitchVideoFileInputEl) {
  pitchVideoFileInputEl.addEventListener("change", () => {
    const file = pitchVideoFileInputEl.files && pitchVideoFileInputEl.files[0];
    if (!file) {
      setActiveVideoObjectUrl(null, "");
      if (pitchVideoFileStatusEl) {
        pitchVideoFileStatusEl.textContent = "No video file selected yet";
      }
      return;
    }
    const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
    const summary = `Uploaded file: ${file.name} (${sizeMb} MB • session preview)`;
    setActiveVideoObjectUrl(file, summary);
    if (pitchVideoFileStatusEl) {
      pitchVideoFileStatusEl.textContent = `Selected: ${file.name} (${sizeMb} MB)`;
    }
  });
}

if (startRecordVideoBtnEl) {
  startRecordVideoBtnEl.addEventListener("click", async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (recordVideoStatusEl) {
        recordVideoStatusEl.textContent =
          "Camera recording is not supported in this browser context.";
      }
      return;
    }

    try {
      stopStream(activeStream);
      activeStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
      });
      recordedChunks = [];

      if (pitchRecordedVideoPreviewEl) {
        pitchRecordedVideoPreviewEl.srcObject = activeStream;
        pitchRecordedVideoPreviewEl.muted = true;
        pitchRecordedVideoPreviewEl.hidden = false;
        await pitchRecordedVideoPreviewEl.play().catch(() => {});
      }

      mediaRecorder = new MediaRecorder(activeStream);
      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          recordedChunks.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunks, {
          type: mediaRecorder && mediaRecorder.mimeType ? mediaRecorder.mimeType : "video/webm"
        });
        const sizeMb = (blob.size / (1024 * 1024)).toFixed(2);
        if (pitchRecordedVideoPreviewEl) {
          pitchRecordedVideoPreviewEl.srcObject = null;
          pitchRecordedVideoPreviewEl.muted = false;
        }
        setActiveVideoObjectUrl(
          blob,
          `Recorded from device (${sizeMb} MB • session preview)`
        );
        stopStream(activeStream);
        activeStream = null;
        if (startRecordVideoBtnEl) startRecordVideoBtnEl.disabled = false;
        if (stopRecordVideoBtnEl) stopRecordVideoBtnEl.disabled = true;
        if (recordVideoStatusEl) {
          recordVideoStatusEl.textContent = `Recording ready (${sizeMb} MB). Play preview below or submit packet.`;
        }
      };

      mediaRecorder.start();
      if (startRecordVideoBtnEl) startRecordVideoBtnEl.disabled = true;
      if (stopRecordVideoBtnEl) stopRecordVideoBtnEl.disabled = false;
      if (recordVideoStatusEl) {
        recordVideoStatusEl.textContent = "Recording in progress... Click Stop Recording when finished.";
      }
    } catch {
      if (recordVideoStatusEl) {
        recordVideoStatusEl.textContent =
          "Camera or microphone permission was denied or unavailable on this device.";
      }
    }
  });
}

if (stopRecordVideoBtnEl) {
  stopRecordVideoBtnEl.addEventListener("click", () => {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.stop();
    }
  });
}

if (clearRecordedVideoBtnEl) {
  clearRecordedVideoBtnEl.addEventListener("click", () => {
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      mediaRecorder.stop();
    }
    stopStream(activeStream);
    activeStream = null;
    if (pitchVideoFileInputEl) pitchVideoFileInputEl.value = "";
    setActiveVideoObjectUrl(null, "");
    if (pitchVideoFileStatusEl) {
      pitchVideoFileStatusEl.textContent = "No video file selected yet";
    }
    if (startRecordVideoBtnEl) startRecordVideoBtnEl.disabled = false;
    if (stopRecordVideoBtnEl) stopRecordVideoBtnEl.disabled = true;
    if (recordVideoStatusEl) {
      recordVideoStatusEl.textContent = "Cleared. Ready to record when you click Start Camera Recording.";
    }
  });
}

if (idSourceModeEl) idSourceModeEl.addEventListener("change", syncIdPanels);
if (credentialsSourceModeEl) credentialsSourceModeEl.addEventListener("change", syncCredPanels);

if (idUploadInput && idFileStatus) {
  idUploadInput.addEventListener("change", () => {
    idCapturedSummary = "";
    if (idCapturedImagePreviewEl) {
      idCapturedImagePreviewEl.removeAttribute("src");
      idCapturedImagePreviewEl.hidden = true;
    }
    idFileStatus.textContent = `Selected: ${formatFileSummary(idUploadInput, "No ID file or capture selected yet")}`;
  });
}

if (credentialsUploadInput && credentialsFileStatus) {
  credentialsUploadInput.addEventListener("change", () => {
    credCapturedSummary = "";
    if (credCapturedImagePreviewEl) {
      credCapturedImagePreviewEl.removeAttribute("src");
      credCapturedImagePreviewEl.hidden = true;
    }
    credentialsFileStatus.textContent = `Selected: ${formatFileSummary(
      credentialsUploadInput,
      "No credentials file or capture selected yet"
    )}`;
  });
}

if (bgScreeningDocsInput && bgScreeningDocsStatus) {
  bgScreeningDocsInput.addEventListener("change", () => {
    sampleScreeningDocsSummary = "";
    const count = bgScreeningDocsInput.files ? bgScreeningDocsInput.files.length : 0;
    const summary = formatFilesList(
      bgScreeningDocsInput,
      "No screening or credential notes documents uploaded yet"
    );
    bgScreeningDocsStatus.textContent =
      count > 0 ? `${count} file(s) selected: ${summary}` : summary;
  });
}

if (bgConsentDocInput && bgConsentDocStatus) {
  bgConsentDocInput.addEventListener("change", () => {
    sampleBgDocsSummary = null;
    bgConsentDocStatus.textContent = `Selected: ${formatFileSummary(
      bgConsentDocInput,
      "No consent form uploaded yet"
    )}`;
  });
}

if (bgFingerprintDocInput && bgFingerprintDocStatus) {
  bgFingerprintDocInput.addEventListener("change", () => {
    sampleBgDocsSummary = null;
    bgFingerprintDocStatus.textContent = `Selected: ${formatFileSummary(
      bgFingerprintDocInput,
      "No fingerprint/clearance receipt uploaded yet"
    )}`;
  });
}

if (bgAdditionalDocsInput && bgAdditionalDocsStatus) {
  bgAdditionalDocsInput.addEventListener("change", () => {
    sampleBgDocsSummary = null;
    bgAdditionalDocsStatus.textContent = `Selected: ${formatFilesList(
      bgAdditionalDocsInput,
      "No extra background documents uploaded yet"
    )}`;
  });
}

if (startIdCameraBtnEl) {
  startIdCameraBtnEl.addEventListener("click", async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
    try {
      stopStream(idStream);
      idStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      if (idCameraLiveVideoEl) {
        idCameraLiveVideoEl.srcObject = idStream;
        idCameraLiveVideoEl.hidden = false;
        await idCameraLiveVideoEl.play().catch(() => {});
      }
      if (captureIdPhotoBtnEl) captureIdPhotoBtnEl.disabled = false;
      if (idFileStatus) idFileStatus.textContent = "Camera active—align ID and click Capture ID Photo.";
    } catch {
      if (idFileStatus) idFileStatus.textContent = "Camera permission denied or unavailable.";
    }
  });
}

if (captureIdPhotoBtnEl) {
  captureIdPhotoBtnEl.addEventListener("click", () => {
    if (!idCameraLiveVideoEl || !idCameraLiveVideoEl.videoWidth) return;
    const canvas = document.createElement("canvas");
    canvas.width = idCameraLiveVideoEl.videoWidth;
    canvas.height = idCameraLiveVideoEl.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(idCameraLiveVideoEl, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    if (idCapturedImagePreviewEl) {
      idCapturedImagePreviewEl.src = dataUrl;
      idCapturedImagePreviewEl.hidden = false;
    }
    idCapturedSummary = "Camera photo capture (session preview • demo only)";
    if (idFileStatus) idFileStatus.textContent = `Captured: ${idCapturedSummary}`;
    stopStream(idStream);
    idStream = null;
    if (idCameraLiveVideoEl) {
      idCameraLiveVideoEl.srcObject = null;
      idCameraLiveVideoEl.hidden = true;
    }
    captureIdPhotoBtnEl.disabled = true;
  });
}

if (clearIdSourceBtnEl) {
  clearIdSourceBtnEl.addEventListener("click", () => {
    stopStream(idStream);
    idStream = null;
    idCapturedSummary = "";
    if (idUploadInput) idUploadInput.value = "";
    if (idCameraLiveVideoEl) {
      idCameraLiveVideoEl.srcObject = null;
      idCameraLiveVideoEl.hidden = true;
    }
    if (idCapturedImagePreviewEl) {
      idCapturedImagePreviewEl.removeAttribute("src");
      idCapturedImagePreviewEl.hidden = true;
    }
    if (captureIdPhotoBtnEl) captureIdPhotoBtnEl.disabled = true;
    if (idFileStatus) idFileStatus.textContent = "No ID file or capture selected yet";
  });
}

if (startCredCameraBtnEl) {
  startCredCameraBtnEl.addEventListener("click", async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
    try {
      stopStream(credStream);
      credStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      if (credCameraLiveVideoEl) {
        credCameraLiveVideoEl.srcObject = credStream;
        credCameraLiveVideoEl.hidden = false;
        await credCameraLiveVideoEl.play().catch(() => {});
      }
      if (captureCredPhotoBtnEl) captureCredPhotoBtnEl.disabled = false;
      if (credentialsFileStatus) {
        credentialsFileStatus.textContent = "Camera active—click Capture Credential Photo.";
      }
    } catch {
      if (credentialsFileStatus) {
        credentialsFileStatus.textContent = "Camera permission denied or unavailable.";
      }
    }
  });
}

if (captureCredPhotoBtnEl) {
  captureCredPhotoBtnEl.addEventListener("click", () => {
    if (!credCameraLiveVideoEl || !credCameraLiveVideoEl.videoWidth) return;
    const canvas = document.createElement("canvas");
    canvas.width = credCameraLiveVideoEl.videoWidth;
    canvas.height = credCameraLiveVideoEl.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(credCameraLiveVideoEl, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    if (credCapturedImagePreviewEl) {
      credCapturedImagePreviewEl.src = dataUrl;
      credCapturedImagePreviewEl.hidden = false;
    }
    credCapturedSummary = "Camera credential photo (session preview • demo only)";
    if (credentialsFileStatus) credentialsFileStatus.textContent = `Captured: ${credCapturedSummary}`;
    stopStream(credStream);
    credStream = null;
    if (credCameraLiveVideoEl) {
      credCameraLiveVideoEl.srcObject = null;
      credCameraLiveVideoEl.hidden = true;
    }
    captureCredPhotoBtnEl.disabled = true;
  });
}

if (clearCredSourceBtnEl) {
  clearCredSourceBtnEl.addEventListener("click", () => {
    stopStream(credStream);
    credStream = null;
    credCapturedSummary = "";
    if (credentialsUploadInput) credentialsUploadInput.value = "";
    if (credCameraLiveVideoEl) {
      credCameraLiveVideoEl.srcObject = null;
      credCameraLiveVideoEl.hidden = true;
    }
    if (credCapturedImagePreviewEl) {
      credCapturedImagePreviewEl.removeAttribute("src");
      credCapturedImagePreviewEl.hidden = true;
    }
    if (captureCredPhotoBtnEl) captureCredPhotoBtnEl.disabled = true;
    if (credentialsFileStatus) {
      credentialsFileStatus.textContent = "No credentials file or capture selected yet";
    }
  });
}

pitchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  renderPitchVerificationPacket({
    idLabel: getActiveIdSummary(),
    credsLabel: getActiveCredentialsSummary()
  });
});

if (fillVerificationSampleBtn) {
  fillVerificationSampleBtn.addEventListener("click", () => {
    const pitchNameEl = document.getElementById("pitchName");
    const pitchRoleTypeEl = document.getElementById("pitchRoleType");
    const pitchSuccessEl = document.getElementById("pitchSuccess");
    const pitchRecordingEl = document.getElementById("pitchRecording");
    const pitchVideoUrlEl = document.getElementById("pitchVideoUrl");

    if (pitchVideoModeEl) {
      pitchVideoModeEl.value = "url";
      syncVideoSourcePanels();
    }
    if (idSourceModeEl) {
      idSourceModeEl.value = "upload";
      syncIdPanels();
    }
    if (credentialsSourceModeEl) {
      credentialsSourceModeEl.value = "upload";
      syncCredPanels();
    }

    if (pitchNameEl) pitchNameEl.value = "Jordan Taylor (Demo)";
    if (pitchRoleTypeEl) {
      pitchRoleTypeEl.value = "Independent Teacher (Homeschool & Online)";
    }
    if (pitchWhy) {
      pitchWhy.value =
        "Teaching independently lets me tailor explanations to how an individual child thinks. I love watching structured sentences and clear reasoning click into place. Guiding students step by step builds real pride in their work. Calm routines help learners stay focused without stress. Every small breakthrough moves them forward.";
    }
    if (pitchSuccessEl) {
      pitchSuccessEl.value =
        "Model worked examples first, Have students explain steps in their own words, Use quick error-check warm-ups";
    }
    if (pitchRecordingEl) {
      pitchRecordingEl.value = "Approved recordings & session recaps on request";
    }
    if (pitchVideoUrlEl) {
      pitchVideoUrlEl.value = "https://www.youtube.com/embed/ysz5S6PUM-U";
    }

    if (idUploadInput) idUploadInput.value = "";
    if (credentialsUploadInput) credentialsUploadInput.value = "";
    if (bgScreeningDocsInput) bgScreeningDocsInput.value = "";
    if (bgConsentDocInput) bgConsentDocInput.value = "";
    if (bgFingerprintDocInput) bgFingerprintDocInput.value = "";
    if (bgAdditionalDocsInput) bgAdditionalDocsInput.value = "";

    const sampleIdLabel = "sample-photo-id-demo.jpg (148 KB • Demo placeholder)";
    const sampleCredsLabel = "sample-teaching-credential-demo.pdf (312 KB • Demo placeholder)";
    sampleScreeningDocsSummary =
      "2 file(s): demo-credential-notes.pdf (84 KB), demo-screening-checklist.docx (62 KB)";
    sampleBgDocsSummary = {
      consentDoc: "demo-screening-consent-form.pdf (114 KB • Demo placeholder)",
      fingerprintDoc: "demo-livescan-receipt.pdf (186 KB • Demo placeholder)",
      extraDocs: "demo-reference-letter-1.pdf (92 KB), demo-cpr-card.png (135 KB)"
    };

    if (idFileStatus) {
      idFileStatus.textContent = `Selected: ${sampleIdLabel}`;
    }
    if (credentialsFileStatus) {
      credentialsFileStatus.textContent = `Selected: ${sampleCredsLabel}`;
    }
    if (bgScreeningDocsStatus) {
      bgScreeningDocsStatus.textContent = `Selected: ${sampleScreeningDocsSummary}`;
    }
    if (bgConsentDocStatus) {
      bgConsentDocStatus.textContent = `Selected: ${sampleBgDocsSummary.consentDoc}`;
    }
    if (bgFingerprintDocStatus) {
      bgFingerprintDocStatus.textContent = `Selected: ${sampleBgDocsSummary.fingerprintDoc}`;
    }
    if (bgAdditionalDocsStatus) {
      bgAdditionalDocsStatus.textContent = `Selected: ${sampleBgDocsSummary.extraDocs}`;
    }

    if (bgLegalNameInput) bgLegalNameInput.value = "Jordan Taylor (Demo Record)";
    if (bgDobInput) bgDobInput.value = "1992-04-15";
    if (bgJurisdictionInput) bgJurisdictionInput.value = "North Carolina";
    if (bgAddressHistoryInput) {
      bgAddressHistoryInput.value = "123 Sample Oak St, Charlotte, NC • Prior 5-yr check: NC / GA (Demo)";
    }
    if (bgExperienceNoteInput) {
      bgExperienceNoteInput.value =
        "State teaching credential & youth mentoring certificate (Demo sample), ready for onboarding review";
    }
    if (bgConsentCheckbox) bgConsentCheckbox.checked = true;

    updateSentenceCounter();
    renderPitchVerificationPacket({
      idLabel: sampleIdLabel,
      credsLabel: sampleCredsLabel
    });
  });
}

function clearScreeningAndDocs() {
  stopStream(idStream);
  idStream = null;
  idCapturedSummary = "";

  stopStream(credStream);
  credStream = null;
  credCapturedSummary = "";

  sampleScreeningDocsSummary = "";
  sampleBgDocsSummary = null;

  if (idUploadInput) idUploadInput.value = "";
  if (credentialsUploadInput) credentialsUploadInput.value = "";
  if (bgScreeningDocsInput) bgScreeningDocsInput.value = "";
  if (bgConsentDocInput) bgConsentDocInput.value = "";
  if (bgFingerprintDocInput) bgFingerprintDocInput.value = "";
  if (bgAdditionalDocsInput) bgAdditionalDocsInput.value = "";

  if (idCameraLiveVideoEl) {
    idCameraLiveVideoEl.srcObject = null;
    idCameraLiveVideoEl.hidden = true;
  }
  if (idCapturedImagePreviewEl) {
    idCapturedImagePreviewEl.removeAttribute("src");
    idCapturedImagePreviewEl.hidden = true;
  }
  if (captureIdPhotoBtnEl) captureIdPhotoBtnEl.disabled = true;

  if (credCameraLiveVideoEl) {
    credCameraLiveVideoEl.srcObject = null;
    credCameraLiveVideoEl.hidden = true;
  }
  if (credCapturedImagePreviewEl) {
    credCapturedImagePreviewEl.removeAttribute("src");
    credCapturedImagePreviewEl.hidden = true;
  }
  if (captureCredPhotoBtnEl) captureCredPhotoBtnEl.disabled = true;

  if (bgLegalNameInput) bgLegalNameInput.value = "";
  if (bgDobInput) bgDobInput.value = "";
  if (bgJurisdictionInput) bgJurisdictionInput.value = "";
  if (bgAddressHistoryInput) bgAddressHistoryInput.value = "";
  if (bgExperienceNoteInput) bgExperienceNoteInput.value = "";
  if (bgConsentCheckbox) bgConsentCheckbox.checked = false;

  if (idFileStatus) {
    idFileStatus.textContent = "No ID file or capture selected yet";
  }
  if (credentialsFileStatus) {
    credentialsFileStatus.textContent = "No credentials file or capture selected yet";
  }
  if (bgScreeningDocsStatus) {
    bgScreeningDocsStatus.textContent = "No screening or credential notes documents uploaded yet";
  }
  if (bgConsentDocStatus) {
    bgConsentDocStatus.textContent = "No consent form uploaded yet";
  }
  if (bgFingerprintDocStatus) {
    bgFingerprintDocStatus.textContent = "No fingerprint/clearance receipt uploaded yet";
  }
  if (bgAdditionalDocsStatus) {
    bgAdditionalDocsStatus.textContent = "No extra background documents uploaded yet";
  }

  if (pitchPreviewOutput && !pitchPreviewOutput.hidden) {
    renderPitchVerificationPacket({
      idLabel: getActiveIdSummary(),
      credsLabel: getActiveCredentialsSummary()
    });
  }
}

if (clearScreeningDocsBtn) {
  clearScreeningDocsBtn.addEventListener("click", clearScreeningAndDocs);
}

/* Teacher Demo Sign In / Sign Up, Customization, Grades & Specialties */
const TEACHER_STORAGE_KEY = "mentorbridge_teacher_demo_v2";
const TEACHER_DEFAULT_ACCENT = "#1d4ed8";

const defaultTeacherAccount = {
  signedIn: false,
  mode: "signin",
  name: "Default Teacher Page",
  focus: "Standard MentorBridge layout • No custom banner",
  accent: TEACHER_DEFAULT_ACCENT,
  avatarDataUrl: "",
  bannerDataUrl: "",
  grades: [],
  specialties: []
};

function loadTeacherAccount() {
  try {
    const raw = localStorage.getItem(TEACHER_STORAGE_KEY);
    if (!raw) return { ...defaultTeacherAccount, grades: [], specialties: [] };
    const parsed = JSON.parse(raw);
    return {
      ...defaultTeacherAccount,
      ...parsed,
      grades: Array.isArray(parsed.grades) ? parsed.grades : [],
      specialties: Array.isArray(parsed.specialties) ? parsed.specialties : []
    };
  } catch {
    return { ...defaultTeacherAccount, grades: [], specialties: [] };
  }
}

let teacherAccount = loadTeacherAccount();

const teacherAuthModeEl = document.getElementById("teacherAuthMode");
const teacherAccountNameEl = document.getElementById("teacherAccountName");
const teacherSubjectFocusEl = document.getElementById("teacherSubjectFocus");
const teacherAuthSubmitBtn = document.getElementById("teacherAuthSubmitBtn");
const teacherSignOutBtn = document.getElementById("teacherSignOutBtn");
const useDefaultTeacherPageBtn = document.getElementById("useDefaultTeacherPageBtn");
const teacherAccentSelectEl = document.getElementById("teacherAccentSelect");
const teacherPhotoInputEl = document.getElementById("teacherPhotoInput");
const teacherBannerInputEl = document.getElementById("teacherBannerInput");
const teacherBannerPreviewEl = document.getElementById("teacherBannerPreview");
const teacherAvatarPreviewEl = document.getElementById("teacherAvatarPreview");
const teacherSessionBadgeEl = document.getElementById("teacherSessionBadge");
const teacherViewNameEl = document.getElementById("teacherViewName");
const teacherViewFocusEl = document.getElementById("teacherViewFocus");
const teacherViewSummaryEl = document.getElementById("teacherViewSummary");
const gradeCheckboxes = document.querySelectorAll(".teacher-grade-checkbox");
const subjectTagSelectorEl = document.getElementById("subjectTagSelector");
const customSpecialtyInputEl = document.getElementById("customSpecialtyInput");
const addCustomSpecialtyBtnEl = document.getElementById("addCustomSpecialtyBtn");

function saveTeacherAccount() {
  try {
    localStorage.setItem(TEACHER_STORAGE_KEY, JSON.stringify(teacherAccount));
  } catch {
    // Ignore storage quota errors if a large image file is selected
  }
}

function ensureSpecialtyButton(label) {
  if (!subjectTagSelectorEl) return null;
  const existing = Array.from(subjectTagSelectorEl.querySelectorAll(".specialty-tag-btn")).find(
    (btn) => btn.dataset.specialty === label
  );
  if (existing) return existing;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "specialty-tag-btn";
  btn.dataset.specialty = label;
  btn.textContent = label;
  subjectTagSelectorEl.appendChild(btn);
  return btn;
}

function syncGradesAndSpecialtiesUI() {
  const gradeSet = new Set(teacherAccount.grades || []);
  gradeCheckboxes.forEach((cb) => {
    cb.checked = gradeSet.has(cb.value);
  });

  (teacherAccount.specialties || []).forEach((tag) => ensureSpecialtyButton(tag));

  const specialtySet = new Set(teacherAccount.specialties || []);
  if (subjectTagSelectorEl) {
    subjectTagSelectorEl.querySelectorAll(".specialty-tag-btn").forEach((btn) => {
      btn.classList.toggle("active", specialtySet.has(btn.dataset.specialty));
    });
  }
}

function renderTeacherAccountView() {
  const accent = teacherAccount.accent || TEACHER_DEFAULT_ACCENT;
  document.documentElement.style.setProperty("--accent", accent);
  document.documentElement.style.setProperty("--accent-hover", accent);

  if (teacherAccentSelectEl) teacherAccentSelectEl.value = accent;
  if (teacherAuthModeEl) teacherAuthModeEl.value = teacherAccount.mode || "signin";

  syncGradesAndSpecialtiesUI();

  if (teacherSessionBadgeEl) {
    teacherSessionBadgeEl.textContent = teacherAccount.signedIn
      ? teacherAccount.mode === "signup"
        ? "New Teacher Demo Account"
        : "Signed-In Teacher Demo"
      : "Default Page Mode";
  }

  if (teacherViewNameEl) {
    teacherViewNameEl.textContent = teacherAccount.name || defaultTeacherAccount.name;
  }

  if (teacherViewFocusEl) {
    teacherViewFocusEl.textContent =
      teacherAccount.focus || defaultTeacherAccount.focus;
  }

  if (teacherViewSummaryEl) {
    const photoStatus = teacherAccount.avatarDataUrl
      ? "Professional profile photo added"
      : "No custom photo (default look)";
    const bannerStatus = teacherAccount.bannerDataUrl
      ? "Optional banner active"
      : "No banner (default clean layout)";
    const gradesText =
      teacherAccount.grades && teacherAccount.grades.length
        ? `Grades: ${teacherAccount.grades.join(", ")}`
        : "Grades: All / Not specified";
    const specialtiesText =
      teacherAccount.specialties && teacherAccount.specialties.length
        ? `Specialties: ${teacherAccount.specialties.join(" • ")}`
        : "Specialties: Default teaching overview";

    teacherViewSummaryEl.innerHTML = `
      <span>Accent: ${accent} • ${photoStatus} • ${bannerStatus}.</span><br />
      <span class="teacher-scope-meta">${gradesText} | ${specialtiesText}</span>
    `;
  }

  if (teacherAvatarPreviewEl) {
    if (teacherAccount.avatarDataUrl) {
      teacherAvatarPreviewEl.src = teacherAccount.avatarDataUrl;
      teacherAvatarPreviewEl.hidden = false;
    } else {
      teacherAvatarPreviewEl.removeAttribute("src");
      teacherAvatarPreviewEl.hidden = true;
    }
  }

  if (teacherBannerPreviewEl) {
    if (teacherAccount.bannerDataUrl) {
      teacherBannerPreviewEl.style.backgroundImage = `url("${teacherAccount.bannerDataUrl}")`;
      teacherBannerPreviewEl.hidden = false;
    } else {
      teacherBannerPreviewEl.style.backgroundImage = "";
      teacherBannerPreviewEl.hidden = true;
    }
  }
}

function readTeacherImage(file, callback) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === "string") {
      callback(reader.result);
    }
  };
  reader.readAsDataURL(file);
}

if (teacherAuthSubmitBtn) {
  teacherAuthSubmitBtn.addEventListener("click", () => {
    const mode = teacherAuthModeEl ? teacherAuthModeEl.value : "signin";
    const typedName = teacherAccountNameEl ? teacherAccountNameEl.value.trim() : "";
    const typedFocus = teacherSubjectFocusEl ? teacherSubjectFocusEl.value.trim() : "";

    teacherAccount.signedIn = true;
    teacherAccount.mode = mode;
    teacherAccount.name = typedName || "Ms. Elena V. (Demo Teacher)";
    teacherAccount.focus =
      typedFocus || "Independent Homeschool & Online Teacher • Structured Student Support";

    const pitchNameInput = document.getElementById("pitchName");
    if (pitchNameInput && !pitchNameInput.value.trim()) {
      pitchNameInput.value = teacherAccount.name;
    }

    saveTeacherAccount();
    renderTeacherAccountView();
  });
}

if (teacherSignOutBtn) {
  teacherSignOutBtn.addEventListener("click", () => {
    teacherAccount.signedIn = false;
    saveTeacherAccount();
    renderTeacherAccountView();
  });
}

if (useDefaultTeacherPageBtn) {
  useDefaultTeacherPageBtn.addEventListener("click", () => {
    teacherAccount = {
      ...defaultTeacherAccount,
      grades: [],
      specialties: []
    };
    if (teacherAccountNameEl) teacherAccountNameEl.value = "";
    if (teacherSubjectFocusEl) teacherSubjectFocusEl.value = "";
    if (customSpecialtyInputEl) customSpecialtyInputEl.value = "";
    if (teacherPhotoInputEl) teacherPhotoInputEl.value = "";
    if (teacherBannerInputEl) teacherBannerInputEl.value = "";
    saveTeacherAccount();
    renderTeacherAccountView();
  });
}

if (teacherAccentSelectEl) {
  teacherAccentSelectEl.addEventListener("change", () => {
    teacherAccount.accent = teacherAccentSelectEl.value || TEACHER_DEFAULT_ACCENT;
    saveTeacherAccount();
    renderTeacherAccountView();
  });
}

if (teacherPhotoInputEl) {
  teacherPhotoInputEl.addEventListener("change", () => {
    const file = teacherPhotoInputEl.files && teacherPhotoInputEl.files[0];
    readTeacherImage(file, (dataUrl) => {
      teacherAccount.avatarDataUrl = dataUrl;
      saveTeacherAccount();
      renderTeacherAccountView();
    });
  });
}

if (teacherBannerInputEl) {
  teacherBannerInputEl.addEventListener("change", () => {
    const file = teacherBannerInputEl.files && teacherBannerInputEl.files[0];
    readTeacherImage(file, (dataUrl) => {
      teacherAccount.bannerDataUrl = dataUrl;
      saveTeacherAccount();
      renderTeacherAccountView();
    });
  });
}

gradeCheckboxes.forEach((cb) => {
  cb.addEventListener("change", () => {
    teacherAccount.grades = Array.from(gradeCheckboxes)
      .filter((item) => item.checked)
      .map((item) => item.value);
    saveTeacherAccount();
    renderTeacherAccountView();
  });
});

if (subjectTagSelectorEl) {
  subjectTagSelectorEl.addEventListener("click", (event) => {
    const btn = event.target.closest(".specialty-tag-btn");
    if (!btn) return;
    const tag = btn.dataset.specialty;
    const current = new Set(teacherAccount.specialties || []);
    if (current.has(tag)) {
      current.delete(tag);
    } else {
      current.add(tag);
    }
    teacherAccount.specialties = Array.from(current);
    saveTeacherAccount();
    renderTeacherAccountView();
  });
}

if (addCustomSpecialtyBtnEl && customSpecialtyInputEl) {
  addCustomSpecialtyBtnEl.addEventListener("click", () => {
    const tag = customSpecialtyInputEl.value.trim();
    if (!tag) return;
    ensureSpecialtyButton(tag);
    const current = new Set(teacherAccount.specialties || []);
    current.add(tag);
    teacherAccount.specialties = Array.from(current);
    customSpecialtyInputEl.value = "";
    saveTeacherAccount();
    renderTeacherAccountView();
  });
}

renderCards();
renderProfileDetail(selectedProfileId, false);
populateBookingDropdown();
renderTeacherAccountView();
updateSentenceCounter();
syncVideoSourcePanels();
syncIdPanels();
syncCredPanels();
