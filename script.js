(() => {
  "use strict";

  const MAX_SENTENCES = 5;
  const TEACHER_STORAGE_KEY = "mentorbridge_teacher_demo_v3";
  const TEACHER_DEFAULT_ACCENT = "#7c5dfa";

  const MB_TEACHERS = [
    {
      id: "t1",
      displayName: "Ms. Elena Vance, M.Ed.",
      title: "Independent Homeschool & Online Teacher",
      role: "teacher",
      levels: ["early_childhood", "elementary", "middle_school"],
      ageRange: { minAge: 8, maxAge: 14, openEnded: false },
      grades: ["K-2", "3-5", "6-8"],
      location: { city: "Raleigh", state: "NC", zipCode: "27601" },
      modality: ["online", "in_person"],
      payRates: [
        { cadence: "hour", currency: "USD", minAmount: 45 },
        { cadence: "month", currency: "USD", minAmount: 600 }
      ]
    },
    {
      id: "t2",
      displayName: "Maya Lin",
      title: "College & Career Mentor",
      role: "mentor",
      levels: ["college", "adult_non_grade"],
      ageRange: { minAge: 18, maxAge: null, openEnded: true },
      grades: ["none"],
      location: { city: "Broad Creek", state: "NC", zipCode: "28532" },
      modality: ["online"],
      payRates: [{ cadence: "week", currency: "USD", minAmount: 140 }]
    }
  ];

  const profiles = [
    {
      id: "jordan-m",
      name: "Jordan M.",
      category: "role-model",
      status: "Verified",
      headline: "Math & Study Habits Mentor • Ages 9–14",
      whyLoveTeaching:
        "I love seeing a student shift from 'I cannot do this' to explaining a solution out loud. Math clicks faster when kids feel safe asking questions without judgment.",
      howHelpSucceed: [
        "Breaks multi-step problems into short checkpoints",
        "Asks students to teach back the rule",
        "Builds a calm 20-minute daily review habit"
      ],
      recordingOption: "Online session recordings or written recap notes",
      introVideoUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
      introVideoLabel: "60-second mentoring style intro"
    },
    {
      id: "maya-r",
      name: "Maya R.",
      category: "role-model",
      status: "Verified",
      headline: "Reading Confidence & Leadership Mentor • Ages 8–13",
      whyLoveTeaching:
        "Helping a hesitant reader find a topic that sparks curiosity is one of the best parts of mentoring. Clear structure helps young learners feel grounded.",
      howHelpSucceed: [
        "Pairs structured reading practice with high-interest topics",
        "Tracks weekly reading milestones",
        "Encourages calm self-checking"
      ],
      recordingOption: "Written session recap notes on request",
      introVideoUrl: "",
      introVideoLabel: "No intro video added yet"
    },
    {
      id: "devon-t",
      name: "Devon T.",
      category: "role-model",
      status: "Screening",
      headline: "Goal-Setting Mentor • Ages 10–16",
      whyLoveTeaching: "Supporting young people in building daily routines.",
      howHelpSucceed: ["Sets one clear weekly goal"],
      recordingOption: "No recording during screening",
      introVideoUrl: "",
      introVideoLabel: "Pending screening"
    },
    {
      id: "elena-v",
      name: "Ms. Elena Vance, M.Ed.",
      category: "teacher",
      status: "Verified",
      headline: "Independent Homeschool & Online Teacher • Writing & Foundations",
      whyLoveTeaching:
        "Teaching independently lets me tailor explanations to how an individual child thinks. Clear routines remove guesswork for families.",
      howHelpSucceed: [
        "Step-by-step checklists from outline to final draft",
        "Quick warm-ups at the start of class",
        "Weekly skill targets shared with families"
      ],
      recordingOption: "Online class recordings available with parent consent",
      introVideoUrl: "./media/c1.mp4",
      introVideoLabel: "Welcome & teaching walkthrough video"
    }
  ];

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function norm(value) {
    return String(value ?? "").trim().toLowerCase();
  }

  function normZip(zip) {
    return String(zip ?? "").replace(/[^0-9]/g, "").slice(0, 5);
  }

  function isLocalVideoUrl(url) {
    const trimmed = String(url ?? "").trim();
    if (!trimmed) return false;
    return (
      trimmed.startsWith("./media/") ||
      trimmed.startsWith("/media/") ||
      /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(trimmed)
    );
  }

  function toEmbedUrl(url) {
    const trimmed = String(url ?? "").trim();
    if (!trimmed) return "";
    const m =
      trimmed.match(/^https?:\/\/(?:www\.)?youtube\.com\/embed\/([A-Za-z0-9_-]{6,})/) ||
      trimmed.match(/^https?:\/\/(?:www\.)?youtube\.com\/watch\?.*[?&]v=([A-Za-z0-9_-]{6,})/) ||
      trimmed.match(/^https?:\/\/youtu\.be\/([A-Za-z0-9_-]{6,})/);
    return m ? `https://www.youtube.com/embed/${m[1]}` : "";
  }

  function renderVideoMarkup(url, title) {
    const trimmed = String(url ?? "").trim();
    if (!trimmed) return "";
    if (isLocalVideoUrl(trimmed)) {
      return `<video class="video-frame" src="${escapeHtml(trimmed)}" controls autoplay loop muted playsinline></video>`;
    }
    const embed = toEmbedUrl(trimmed);
    if (embed) {
      return `<iframe class="video-frame" src="${escapeHtml(embed)}" title="${escapeHtml(title)}" allowfullscreen></iframe>`;
    }
    return "";
  }

  function getInitials(name) {
    const words = String(name ?? "EV")
      .replace(/[^A-Za-z0-9\s]/g, "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (!words.length) return "EV";
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[words.length - 1][0]).toUpperCase();
  }

  function filterTeacherProfiles(list, filters) {
    const f = filters || {};
    const nameQ = norm(f.name);
    const cityStateQ = norm(f.cityState);
    const zipQ = normZip(f.zipCode);
    const levelQ = norm(f.level);
    const cadenceQ = norm(f.payCadence);
    const ageNum = f.age !== "" && f.age != null && Number.isFinite(Number(f.age)) ? Number(f.age) : null;

    return (list || []).filter((t) => {
      const loc = t.location || {};
      if (nameQ) {
        const hay = `${t.displayName ?? ""} ${t.title ?? ""} ${t.role ?? ""}`.toLowerCase();
        if (!hay.includes(nameQ)) return false;
      }
      if (cityStateQ) {
        const city = norm(loc.city);
        const state = norm(loc.state);
        if (!`${city}, ${state}`.includes(cityStateQ) && !city.includes(cityStateQ) && state !== cityStateQ) {
          return false;
        }
      }
      if (zipQ && normZip(loc.zipCode) !== zipQ) return false;
      if (levelQ && !(t.levels || []).map(norm).includes(levelQ)) return false;
      if (ageNum !== null) {
        if (ageNum < 1) return false;
        const min = Number.isFinite(Number(t.ageRange?.minAge)) ? Number(t.ageRange.minAge) : 1;
        const max = t.ageRange?.openEnded ? Infinity : Number(t.ageRange?.maxAge ?? Infinity);
        if (ageNum < min || ageNum > max) return false;
      }
      if (cadenceQ && !(t.payRates || []).some((r) => norm(r?.cadence) === cadenceQ)) return false;
      return true;
    });
  }

  function renderBrowseCards() {
    const resultsEl = document.getElementById("mb-browse-results");
    if (!resultsEl) return;

    const topSearch = document.getElementById("mb-top-search")?.value.trim() || "";
    const nameFilter = document.getElementById("mb-filter-name")?.value.trim() || "";

    const filters = {
      name: nameFilter || topSearch,
      cityState: document.getElementById("mb-filter-city-state")?.value.trim() || "",
      zipCode: document.getElementById("mb-filter-zip")?.value.trim() || "",
      age: document.getElementById("mb-filter-age")?.value.trim() || "",
      level: document.getElementById("mb-filter-level")?.value || "",
      payCadence: document.getElementById("mb-filter-cadence")?.value || ""
    };

    const matches = filterTeacherProfiles(MB_TEACHERS, filters);
    if (!matches.length) {
      resultsEl.innerHTML = "<p class='muted'>No teachers or mentors match those filters.</p>";
      return;
    }

    resultsEl.innerHTML = matches
      .map((t) => {
        const rates = (t.payRates || [])
          .map((r) => `$${escapeHtml(r.minAmount)}/${escapeHtml(r.cadence)}`)
          .join(" · ");
        const ages = t.ageRange?.openEnded
          ? `${escapeHtml(t.ageRange.minAge)}+`
          : `${escapeHtml(t.ageRange?.minAge ?? "")}–${escapeHtml(t.ageRange?.maxAge ?? "")}`;
        return `
          <article class="profile-card">
            <div>
              <div class="card-top">
                <div>
                  <h3>${escapeHtml(t.displayName)}</h3>
                  <p class="muted">${escapeHtml(t.title)}</p>
                </div>
                <span class="badge">${escapeHtml(t.role)}</span>
              </div>
              <p class="why-quote">${escapeHtml(t.location?.city)}, ${escapeHtml(t.location?.state)} ${escapeHtml(t.location?.zipCode)} • Ages ${ages}</p>
            </div>
            <div class="tag-row"><span class="info-tag">${rates || "Rate on request"}</span></div>
          </article>
        `;
      })
      .join("");
  }

  function getApprovedProfiles() {
    return profiles.filter((p) => p.status === "Verified");
  }

  let activeFilter = "all";
  let selectedProfileId = getApprovedProfiles()[0]?.id || "";

  function renderRails() {
    const approved = getApprovedProfiles();
    const storyStrip = document.getElementById("mb-story-strip");
    const onlineAvatars = document.getElementById("mb-online-avatars");
    const suggestedList = document.getElementById("mb-suggested-list");

    if (storyStrip) {
      storyStrip.innerHTML = approved
        .map(
          (p) => `
            <button type="button" class="story-item" data-preview-id="${escapeHtml(p.id)}">
              <span class="story-ring"><span>${escapeHtml(getInitials(p.name))}</span></span>
              <span>${escapeHtml(p.name.split(" ")[0])}</span>
            </button>
          `
        )
        .join("");
    }

    if (onlineAvatars) {
      onlineAvatars.innerHTML = approved
        .map(
          (p) => `
            <button type="button" class="mini-avatar-pill" data-preview-id="${escapeHtml(p.id)}" title="${escapeHtml(p.name)}">
              ${escapeHtml(getInitials(p.name))}
            </button>
          `
        )
        .join("");
    }

    if (suggestedList) {
      suggestedList.innerHTML = approved
        .slice(0, 3)
        .map(
          (p) => `
            <div class="rail-suggest-row">
              <div>
                <strong style="font-size:0.86rem;">${escapeHtml(p.name)}</strong>
                <p class="muted" style="font-size:0.76rem;">${escapeHtml(p.category)}</p>
              </div>
              <button type="button" class="btn btn-sm" data-book-id="${escapeHtml(p.id)}">Book</button>
            </div>
          `
        )
        .join("");
    }
  }

  function renderProfileCards() {
    const roleModelGrid = document.getElementById("roleModelGrid");
    const teacherGrid = document.getElementById("teacherGrid");
    if (!roleModelGrid || !teacherGrid) return;

    const approved = getApprovedProfiles();
    const roleModels = approved.filter((p) => p.category === "role-model");
    const teachers = approved.filter((p) => p.category === "teacher");

    const toCard = (p) => `
      <article class="profile-card">
        <div>
          <div class="card-top">
            <div>
              <h3>${escapeHtml(p.name)}</h3>
              <p class="muted">${escapeHtml(p.headline)}</p>
            </div>
            <span class="badge">${escapeHtml(p.status)}</span>
          </div>
          <p class="why-quote">${escapeHtml(p.whyLoveTeaching)}</p>
          <ul class="clean-list">${(p.howHelpSucceed || []).map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
        </div>
        <div class="card-actions">
          <button type="button" class="btn" data-preview-id="${escapeHtml(p.id)}">Preview</button>
          <button type="button" class="btn btn-primary" data-book-id="${escapeHtml(p.id)}">Book Session</button>
        </div>
      </article>
    `;

    roleModelGrid.innerHTML = roleModels.map(toCard).join("") || "<p class='muted'>None available.</p>";
    teacherGrid.innerHTML = teachers.map(toCard).join("") || "<p class='muted'>None available.</p>";
  }

  function renderProfileDetail(profileId, scroll = false) {
    const approved = getApprovedProfiles();
    const profile = approved.find((p) => p.id === profileId) || approved[0];
    if (!profile) return;
    selectedProfileId = profile.id;

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setText("detailStatus", profile.status);
    setText("detailName", profile.name);
    setText("detailRole", profile.headline);
    setText("detailWhy", profile.whyLoveTeaching);
    setText("detailRecording", profile.recordingOption);
    setText("detailVideoInfo", profile.introVideoLabel);

    const listEl = document.getElementById("detailSuccessList");
    if (listEl) listEl.innerHTML = (profile.howHelpSucceed || []).map((i) => `<li>${escapeHtml(i)}</li>`).join("");

    const previewEl = document.getElementById("detailVideoPreview");
    const mediaHtml = renderVideoMarkup(profile.introVideoUrl, "Intro video");
    if (previewEl) {
      if (mediaHtml) {
        previewEl.hidden = false;
        previewEl.innerHTML = mediaHtml;
      } else {
        previewEl.hidden = true;
        previewEl.innerHTML = "";
      }
    }

    const bookingProvider = document.getElementById("bookingProvider");
    if (bookingProvider) bookingProvider.value = profile.id;

    if (scroll) document.getElementById("profileDetail")?.scrollIntoView({ behavior: "smooth" });
  }

  function populateBookingDropdown() {
    const select = document.getElementById("bookingProvider");
    if (!select) return;
    const approved = getApprovedProfiles();
    select.innerHTML = approved
      .map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} — ${escapeHtml(p.headline)}</option>`)
      .join("");
    if (selectedProfileId) select.value = selectedProfileId;
  }

  function showScreen(name) {
    ["browse", "join", "account"].forEach((key) => {
      const panel = document.getElementById(`screen-${key}`);
      if (panel) panel.hidden = key !== name;
    });
    document.querySelectorAll(".nav-tab, .rail-link").forEach((el) => {
      el.classList.toggle("active", el.dataset.screen === name);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* Teacher Account State */
  const defaultAccount = {
    signedIn: true,
    mode: "signin",
    name: "Ms. Elena Vance, M.Ed.",
    focus: "Independent Homeschool & Online Teacher • Writing & Foundations • Ages 8–14",
    contactLine: "North Carolina & Online • Recordings & weekly recaps with family consent",
    statsBadge: "4.9★",
    bio: "I care deeply about your child’s long-term confidence, habits, and future growth—not just today’s assignment.",
    videoUrl: "./media/c1.mp4",
    recordingPolicy: "Online class recordings available with parent consent",
    accent: TEACHER_DEFAULT_ACCENT,
    avatarDataUrl: "",
    bannerDataUrl: "",
    grades: ["K–2", "3–5", "6–8"],
    specialties: ["Writing & Foundations", "Reading Confidence"]
  };

  function loadAccount() {
    try {
      const raw = localStorage.getItem(TEACHER_STORAGE_KEY);
      if (!raw) return { ...defaultAccount, grades: [...defaultAccount.grades], specialties: [...defaultAccount.specialties] };
      const parsed = JSON.parse(raw);
      return {
        ...defaultAccount,
        ...parsed,
        grades: Array.isArray(parsed.grades) ? parsed.grades : [...defaultAccount.grades],
        specialties: Array.isArray(parsed.specialties) ? parsed.specialties : [...defaultAccount.specialties]
      };
    } catch {
      return { ...defaultAccount };
    }
  }

  let account = loadAccount();

  function saveAccount() {
    try {
      localStorage.setItem(TEACHER_STORAGE_KEY, JSON.stringify(account));
    } catch {}
  }

  function renderAccount() {
    const accent = /^#[0-9a-fA-F]{6}$/.test(account.accent || "") ? account.accent : TEACHER_DEFAULT_ACCENT;
    document.documentElement.style.setProperty("--accent", accent);
    document.documentElement.style.setProperty("--accent-hover", accent);

    const displayName = account.name || defaultAccount.name;
    const initials = getInitials(displayName);

    const mapText = {
      teacherViewName: displayName,
      teacherViewFocus: account.focus || defaultAccount.focus,
      teacherViewContactLine: `${account.contactLine || defaultAccount.contactLine} • ${account.recordingPolicy || ""}`,
      teacherViewSummary: account.bio || defaultAccount.bio,
      teacherStatsPill: account.statsBadge || "4.9★",
      teacherSessionBadge: account.signedIn ? "Verified Educator • Background Checked" : "Signed Out Preview",
      railMiniName: displayName,
      railMiniStatus: account.signedIn ? "Verified Educator" : "Signed Out",
      railMiniInitials: initials,
      teacherInitialsFallback: initials
    };

    Object.entries(mapText).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    });

    const scopeEl = document.getElementById("teacherViewScope");
    if (scopeEl) {
      const g = account.grades?.length ? `Grades: ${account.grades.join(", ")}` : "Grades: All";
      const s = account.specialties?.length ? `Specialties: ${account.specialties.join(" • ")}` : "";
      scopeEl.textContent = [g, s].filter(Boolean).join(". ");
    }

    const avatarImg = document.getElementById("teacherAvatarPreview");
    const initialsEl = document.getElementById("teacherInitialsFallback");
    if (avatarImg && initialsEl) {
      if (account.avatarDataUrl) {
        avatarImg.src = account.avatarDataUrl;
        avatarImg.hidden = false;
        initialsEl.hidden = true;
      } else {
        avatarImg.removeAttribute("src");
        avatarImg.hidden = true;
        initialsEl.hidden = false;
      }
    }

    const bannerEl = document.getElementById("teacherBannerPreview");
    if (bannerEl) {
      if (account.bannerDataUrl) {
        bannerEl.style.backgroundImage = `url("${escapeHtml(account.bannerDataUrl)}")`;
        bannerEl.hidden = false;
      } else {
        bannerEl.style.backgroundImage = "";
        bannerEl.hidden = true;
      }
    }

    const videoBox = document.getElementById("teacherVideoBox");
    const mediaHtml = renderVideoMarkup(account.videoUrl || "", "Teacher intro video");
    if (videoBox) {
      videoBox.innerHTML = mediaHtml || "<p class='muted'>No intro video set.</p>";
    }

    const setVal = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.value = v || "";
    };
    setVal("teacherAuthMode", account.mode);
    setVal("teacherAccountName", account.name);
    setVal("teacherAccentSelect", accent);
    setVal("teacherSubjectFocus", account.focus);
    setVal("teacherRecordingInput", account.recordingPolicy);
    setVal("teacherVideoInput", account.videoUrl);
    setVal("teacherBioInput", account.bio);

    const gradeSet = new Set(account.grades || []);
    document.querySelectorAll(".teacher-grade-checkbox").forEach((cb) => {
      cb.checked = gradeSet.has(cb.value);
    });

    const specSet = new Set(account.specialties || []);
    document.querySelectorAll(".specialty-tag-btn").forEach((btn) => {
      btn.classList.toggle("active", specSet.has(btn.dataset.specialty));
    });
  }

  /* Events */
  document.addEventListener("click", (e) => {
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;

    const screenBtn = target.closest("[data-screen]");
    if (screenBtn) {
      e.preventDefault();
      showScreen(screenBtn.dataset.screen);
      return;
    }

    const previewBtn = target.closest("[data-preview-id]");
    if (previewBtn) {
      showScreen("browse");
      renderProfileDetail(previewBtn.dataset.previewId, true);
      return;
    }

    const bookBtn = target.closest("[data-book-id]");
    if (bookBtn) {
      showScreen("browse");
      renderProfileDetail(bookBtn.dataset.bookId, false);
      document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    const acctTab = target.closest("[data-acct-tab]");
    if (acctTab) {
      const tab = acctTab.dataset.acctTab;
      document.querySelectorAll("[data-acct-tab]").forEach((b) => b.classList.toggle("active", b === acctTab));
      document.getElementById("acctTabMedia").hidden = tab !== "media";
      document.getElementById("acctTabVideo").hidden = tab !== "video";
      document.getElementById("acctTabAbout").hidden = tab !== "about";
    }
  });

  document.querySelectorAll("[data-mb-filter], #mb-top-search").forEach((el) => {
    el.addEventListener("input", renderBrowseCards);
    el.addEventListener("change", renderBrowseCards);
  });

  document.getElementById("jumpToBookingBtn")?.addEventListener("click", () => {
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("bookingForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const providerId = document.getElementById("bookingProvider")?.value;
    const provider = getApprovedProfiles().find((p) => p.id === providerId);
    const out = document.getElementById("bookingConfirmation");
    if (!out) return;
    const goal = document.getElementById("bookingGoal")?.value.trim() || "General study support";
    out.hidden = false;
    out.innerHTML = provider
      ? `<strong>Booking Requested:</strong> ${escapeHtml(provider.name)} • ${escapeHtml(goal)}`
      : "<strong>No approved provider selected.</strong>";
  });

  const pitchWhy = document.getElementById("pitchWhy");
  const updateCounter = () => {
    const text = pitchWhy?.value.trim() || "";
    const count = text ? (text.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g) || []).length : 0;
    const pill = document.getElementById("sentenceCounter");
    const warn = document.getElementById("sentenceWarning");
    if (pill) {
      pill.textContent = `${count} / ${MAX_SENTENCES} sentences`;
      pill.classList.toggle("over-limit", count > MAX_SENTENCES);
    }
    if (warn) warn.hidden = count <= MAX_SENTENCES;
  };
  pitchWhy?.addEventListener("input", updateCounter);

  document.getElementById("fillVerificationSampleBtn")?.addEventListener("click", () => {
    document.getElementById("pitchName").value = "Ms. Elena Vance, M.Ed.";
    pitchWhy.value =
      "Teaching independently lets me tailor explanations to how each child thinks. Clear routines remove guesswork for families.";
    updateCounter();
  });

  document.getElementById("pitchForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("pitchName")?.value.trim() || "Educator";
    const out = document.getElementById("pitchPreviewOutput");
    if (out) {
      out.hidden = false;
      out.innerHTML = `<strong>Verification Packet Ready:</strong> ${escapeHtml(name)} • ${escapeHtml(pitchWhy?.value.trim() || "")}`;
    }
    const notice = document.getElementById("approvalEmailNotice");
    if (notice) notice.hidden = false;
  });

  document.getElementById("teacherAuthSubmitBtn")?.addEventListener("click", () => {
    account.signedIn = true;
    account.mode = document.getElementById("teacherAuthMode")?.value || "signin";
    account.name = document.getElementById("teacherAccountName")?.value.trim() || defaultAccount.name;
    account.accent = document.getElementById("teacherAccentSelect")?.value || TEACHER_DEFAULT_ACCENT;
    account.focus = document.getElementById("teacherSubjectFocus")?.value.trim() || defaultAccount.focus;
    account.recordingPolicy = document.getElementById("teacherRecordingInput")?.value.trim() || defaultAccount.recordingPolicy;
    account.videoUrl = document.getElementById("teacherVideoInput")?.value.trim() || "";
    account.bio = document.getElementById("teacherBioInput")?.value.trim() || defaultAccount.bio;
    saveAccount();
    renderAccount();
  });

  document.getElementById("teacherSignOutBtn")?.addEventListener("click", () => {
    account.signedIn = false;
    saveAccount();
    renderAccount();
  });

  document.getElementById("useDefaultTeacherPageBtn")?.addEventListener("click", () => {
    localStorage.removeItem(TEACHER_STORAGE_KEY);
    account = { ...defaultAccount, grades: [...defaultAccount.grades], specialties: [...defaultAccount.specialties] };
    renderAccount();
  });

  const readImg = (input, cb) => {
    const file = input?.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === "string" && cb(reader.result);
    reader.readAsDataURL(file);
  };

  document.getElementById("teacherPhotoInput")?.addEventListener("change", (e) => {
    readImg(e.target, (url) => {
      account.avatarDataUrl = url;
      saveAccount();
      renderAccount();
    });
  });

  document.getElementById("teacherBannerInput")?.addEventListener("change", (e) => {
    readImg(e.target, (url) => {
      account.bannerDataUrl = url;
      saveAccount();
      renderAccount();
    });
  });

  document.querySelectorAll(".teacher-grade-checkbox").forEach((cb) => {
    cb.addEventListener("change", () => {
      account.grades = Array.from(document.querySelectorAll(".teacher-grade-checkbox"))
        .filter((i) => i.checked)
        .map((i) => i.value);
      saveAccount();
      renderAccount();
    });
  });

  document.getElementById("subjectTagSelector")?.addEventListener("click", (e) => {
    const btn = e.target instanceof Element ? e.target.closest(".specialty-tag-btn") : null;
    if (!btn) return;
    const set = new Set(account.specialties || []);
    set.has(btn.dataset.specialty) ? set.delete(btn.dataset.specialty) : set.add(btn.dataset.specialty);
    account.specialties = Array.from(set);
    saveAccount();
    renderAccount();
  });

  document.getElementById("addCustomSpecialtyBtn")?.addEventListener("click", () => {
    const input = document.getElementById("customSpecialtyInput");
    const tag = input?.value.trim();
    if (!tag) return;
    const container = document.getElementById("subjectTagSelector");
    if (container && !container.querySelector(`[data-specialty="${CSS.escape(tag)}"]`)) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "specialty-tag-btn";
      btn.dataset.specialty = tag;
      btn.textContent = tag;
      container.appendChild(btn);
    }
    const set = new Set(account.specialties || []);
    set.add(tag);
    account.specialties = Array.from(set);
    input.value = "";
    saveAccount();
    renderAccount();
  });

  /* Initial Render */
  renderRails();
  renderBrowseCards();
  renderProfileCards();
  populateBookingDropdown();
  renderProfileDetail(selectedProfileId, false);
  renderAccount();
  updateCounter();
})();
