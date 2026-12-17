<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>MentorBridge — Role Models &amp; Independent Teachers</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="#">MentorBridge</a>
      <nav class="nav-links" aria-label="Primary navigation">
        <a href="#profiles">Role Models</a>
        <a href="#teachers">Independent Teachers</a>
        <a href="#booking">Book Session</a>
        <a href="#teacherAccount">Teacher Account</a>
        <a href="#pitch">Join / Pitch</a>
      </nav>
    </div>
    <div class="demo-banner" role="note">
      Concept Demo • Placeholder Profiles, Intro Videos &amp; Booking Flow Only (No live payments or background checks active)
    </div>
  </header>

  <main class="container">
    <section class="hero">
      <p class="eyebrow">Structured Mentorship &amp; Independent Teaching</p>
      <h1>Show why you love teaching, how kids succeed, and book directly</h1>
      <p class="hero-sub">
        Mentors and independent teachers can share up to 5 focused sentences on why they love teaching,
        highlight practical habits that help students succeed, attach or record an intro video, offer session
        recordings where appropriate, and let families request a booking right on the page.
      </p>
    </section>

    <section id="profiles" class="section">
      <div class="section-head">
        <div>
          <h2>Sample Role-Model Profiles</h2>
          <p class="muted">Filter by verification status or open a profile to view intro video details and book.</p>
        </div>
        <div class="filter-group" role="group" aria-label="Filter role models">
          <button type="button" class="filter-btn active" data-filter="all">All</button>
          <button type="button" class="filter-btn" data-filter="verified">Verified Only</button>
          <button type="button" class="filter-btn" data-filter="screening">Screening</button>
        </div>
      </div>

      <div id="roleModelGrid" class="card-grid"></div>
    </section>

    <section id="teachers" class="section">
      <div class="section-head">
        <div>
          <h2>Independent Teachers: Homeschool &amp; Online</h2>
          <p class="muted">Clear teaching approach, recording options, and direct booking.</p>
        </div>
      </div>

      <div id="teacherGrid" class="card-grid"></div>
    </section>

    <section id="profileDetail" class="section detail-panel" aria-live="polite">
      <div class="detail-header">
        <div>
          <span class="badge" id="detailStatus">Profile Preview</span>
          <h2 id="detailName">Select a Role Model or Teacher</h2>
          <p id="detailRole" class="muted">Click "Preview Profile" or "Book Session" on any card above.</p>
        </div>
        <button type="button" id="jumpToBookingBtn" class="btn btn-primary">Book This Person</button>
      </div>

      <div class="detail-body">
        <div class="detail-block">
          <h3>Why I Love Teaching / Mentoring (Up to 5 Sentences)</h3>
          <p id="detailWhy" class="prose-block"></p>
        </div>

        <div class="detail-block">
          <h3>How I Help Your Child Succeed</h3>
          <ul id="detailSuccessList" class="clean-list"></ul>
        </div>

        <div class="detail-meta-row">
          <div class="meta-box">
            <strong>Session Recordings</strong>
            <p id="detailRecording"></p>
          </div>
          <div class="meta-box">
            <strong>Optional Intro Video</strong>
            <p id="detailVideoInfo"></p>
            <div id="detailVideoPreview" class="video-preview-box" hidden></div>
          </div>
        </div>
      </div>
    </section>

    <section id="booking" class="section booking-section">
      <div class="section-head">
        <div>
          <h2>Direct Session Booking (Concept Demo)</h2>
          <p class="muted">Choose a mentor or teacher, select online or in-person/local format, and set recording preferences.</p>
        </div>
      </div>

      <form id="bookingForm" class="card-form" novalidate>
        <div class="form-grid">
          <div class="field">
            <label for="bookingProvider">Role Model or Independent Teacher</label>
            <select id="bookingProvider" name="bookingProvider" required></select>
          </div>

          <div class="field">
            <label for="bookingFormat">Session Format</label>
            <select id="bookingFormat" name="bookingFormat">
              <option value="Online Session">Online Session</option>
              <option value="In-Person / Local (Demo)">In-Person / Local (Demo)</option>
            </select>
          </div>

          <div class="field">
            <label for="bookingSlot">Preferred Time Window</label>
            <select id="bookingSlot" name="bookingSlot">
              <option value="Weekdays • 4:00 PM – 5:00 PM">Weekdays • 4:00 PM – 5:00 PM</option>
              <option value="Weekdays • 5:30 PM – 6:30 PM">Weekdays • 5:30 PM – 6:30 PM</option>
              <option value="Saturday • 10:00 AM – 11:00 AM">Saturday • 10:00 AM – 11:00 AM</option>
            </select>
          </div>

          <div class="field">
            <label for="bookingRecording">Session Recording / Recap Option</label>
            <select id="bookingRecording" name="bookingRecording">
              <option value="Standard live session (no recording)">Standard live session (no recording)</option>
              <option value="Request online recording (parent permission)">Request online recording (parent permission)</option>
              <option value="Request recap notes / approved recording">Request recap notes / approved recording</option>
            </select>
          </div>
        </div>

        <div class="field">
          <label for="bookingGoal">Student Focus / Goal (Keep brief)</label>
          <input
            type="text"
            id="bookingGoal"
            name="bookingGoal"
            placeholder="Example: Building confidence in fractions and steady weekly study habits"
          />
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary">Confirm Demo Booking Request</button>
          <span class="hint">Demo only: no charge or real calendar invite is sent.</span>
        </div>

        <div id="bookingConfirmation" class="status-box" role="status" aria-live="polite" hidden></div>
      </form>
    </section>

    <section id="teacherAccount" class="section">
      <div class="section-head">
        <div>
          <h2>Teacher Demo Sign In &amp; Sign Up</h2>
          <p class="muted">Create or sign into a teacher demo account, customize accent color, add a professional photo and optional banner, select grades and specialties, or use the default page.</p>
        </div>
        <button type="button" id="useDefaultTeacherPageBtn" class="btn">Use Default Page</button>
      </div>

      <div class="card-form">
        <div class="form-grid">
          <div class="field">
            <label for="teacherAuthMode">Demo Action</label>
            <select id="teacherAuthMode" name="teacherAuthMode">
              <option value="signin">Teacher Sign In (Demo)</option>
              <option value="signup">Teacher Sign Up (Demo)</option>
            </select>
          </div>

          <div class="field">
            <label for="teacherAccountName">Teacher Display Name</label>
            <input type="text" id="teacherAccountName" name="teacherAccountName" placeholder="Example: Ms. Elena V. or Mr. Marcus H." />
          </div>

          <div class="field">
            <label for="teacherSubjectFocus">Teaching Focus / Subjects</label>
            <input type="text" id="teacherSubjectFocus" name="teacherSubjectFocus" placeholder="Example: Independent Online Teacher • Writing & Foundations" />
          </div>
        </div>

        <div class="form-actions">
          <button type="button" id="teacherAuthSubmitBtn" class="btn btn-primary">Open Teacher Account</button>
          <button type="button" id="teacherSignOutBtn" class="btn">Sign Out</button>
          <span class="hint">Demo only—saved locally in your browser with no real password or external login.</span>
        </div>

        <hr class="teacher-divider" />

        <div class="form-grid">
          <div class="field">
            <label for="teacherAccentSelect">Page Accent Color</label>
            <select id="teacherAccentSelect" name="teacherAccentSelect">
              <option value="#1d4ed8">Default MentorBridge Blue (#1d4ed8)</option>
              <option value="#0f766e">Calm Teal (#0f766e)</option>
              <option value="#4338ca">Indigo (#4338ca)</option>
              <option value="#334155">Classic Slate (#334155)</option>
            </select>
          </div>

          <div class="field">
            <label for="teacherPhotoInput">Profile Picture (Must be professional)</label>
            <input type="file" id="teacherPhotoInput" name="teacherPhotoInput" accept="image/*" />
            <span class="hint professional-note">Required standard: Must be a clear, respectful, professional photo or headshot.</span>
          </div>

          <div class="field">
            <label for="teacherBannerInput">Optional Banner Image</label>
            <input type="file" id="teacherBannerInput" name="teacherBannerInput" accept="image/*" />
            <span class="hint">Optional—leave empty to keep the clean default layout without a banner.</span>
          </div>
        </div>

        <div class="teacher-scope-grid">
          <fieldset class="field scope-fieldset">
            <legend>Grade Levels Taught</legend>
            <div class="checkbox-row">
              <label class="check-chip">
                <input type="checkbox" class="teacher-grade-checkbox" value="K–2" />
                <span>K–2</span>
              </label>
              <label class="check-chip">
                <input type="checkbox" class="teacher-grade-checkbox" value="3–5" />
                <span>3–5</span>
              </label>
              <label class="check-chip">
                <input type="checkbox" class="teacher-grade-checkbox" value="6–8" />
                <span>6–8</span>
              </label>
              <label class="check-chip">
                <input type="checkbox" class="teacher-grade-checkbox" value="9–12" />
                <span>9–12</span>
              </label>
            </div>
          </fieldset>

          <fieldset class="field scope-fieldset">
            <legend>Subject Specialty Tags</legend>
            <div id="subjectTagSelector" class="tag-selector" role="group" aria-label="Subject specialty tags">
              <button type="button" class="specialty-tag-btn" data-specialty="Math &amp; Problem Solving">Math &amp; Problem Solving</button>
              <button type="button" class="specialty-tag-btn" data-specialty="Reading Confidence">Reading Confidence</button>
              <button type="button" class="specialty-tag-btn" data-specialty="Writing &amp; Foundations">Writing &amp; Foundations</button>
              <button type="button" class="specialty-tag-btn" data-specialty="STEM &amp; Science">STEM &amp; Science</button>
              <button type="button" class="specialty-tag-btn" data-specialty="Study Habits &amp; Routines">Study Habits &amp; Routines</button>
              <button type="button" class="specialty-tag-btn" data-specialty="Homeschool Support">Homeschool Support</button>
            </div>
            <div class="custom-tag-row">
              <input
                type="text"
                id="customSpecialtyInput"
                placeholder="Add a custom specialty tag (e.g., Executive Functioning)"
              />
              <button type="button" id="addCustomSpecialtyBtn" class="btn">Add Tag</button>
            </div>
          </fieldset>
        </div>

        <article id="teacherAccountView" class="teacher-account-card" aria-live="polite">
          <div id="teacherBannerPreview" class="teacher-banner-preview" hidden></div>
          <div class="teacher-account-body">
            <div class="teacher-profile-row">
              <img id="teacherAvatarPreview" class="teacher-avatar-preview" alt="Teacher professional profile photo" hidden />
              <div>
                <span class="badge" id="teacherSessionBadge">Default Page Mode</span>
                <h3 id="teacherViewName">Default Teacher Page</h3>
                <p class="muted" id="teacherViewFocus">Standard MentorBridge layout • No custom banner</p>
              </div>
            </div>
            <p class="muted" id="teacherViewSummary">
              Sign in or sign up above to preview a personalized teacher account, or keep using the default page as-is.
            </p>
          </div>
        </article>
      </div>
    </section>

    <section id="pitch" class="section">
      <div class="section-head">
        <div>
          <h2>Join / Pitch: Profile, ID, Credentials &amp; Background Check (Demo)</h2>
          <p class="muted">Share up to 5 sentences on why you love teaching, attach or record a profile intro video, provide credential documents, and upload background check documents without entering an SSN.</p>
        </div>
      </div>

      <form id="pitchForm" class="card-form" novalidate>
        <div class="form-grid">
          <div class="field">
            <label for="pitchName">Public Display Name</label>
            <input type="text" id="pitchName" name="pitchName" placeholder="Example: Jordan M. or Ms. Elena V." required />
          </div>

          <div class="field">
            <label for="pitchRoleType">Role Type</label>
            <select id="pitchRoleType" name="pitchRoleType">
              <option value="Role Model / Mentor">Role Model / Mentor</option>
              <option value="Independent Teacher (Homeschool &amp; Online)">Independent Teacher (Homeschool &amp; Online)</option>
            </select>
          </div>
        </div>

        <div class="field">
          <div class="label-row">
            <label for="pitchWhy">Why I Love Teaching / Mentoring (Max 5 sentences)</label>
            <span id="sentenceCounter" class="counter-pill">0 / 5 sentences</span>
          </div>
          <textarea
            id="pitchWhy"
            name="pitchWhy"
            rows="4"
            placeholder="Write up to 5 clear sentences about why you love helping students learn without oversharing personal details."
            required
          ></textarea>
          <p id="sentenceWarning" class="warning-text" hidden>
            You have entered more than 5 sentences. Trim to 5 sentences or fewer to keep the profile concise.
          </p>
        </div>

        <div class="field">
          <label for="pitchSuccess">How I Help Students Succeed (Separate points with commas)</label>
          <input
            type="text"
            id="pitchSuccess"
            name="pitchSuccess"
            placeholder="Example: Break big topics into small steps, Check understanding out loud, Build weekly routine"
          />
        </div>

        <div class="form-grid">
          <div class="field">
            <label for="pitchRecording">Offer Recordings / Recaps?</label>
            <select id="pitchRecording" name="pitchRecording">
              <option value="Online recordings available (with family consent)">Online recordings available (with family consent)</option>
              <option value="Approved recordings &amp; session recaps on request">Approved recordings &amp; session recaps on request</option>
              <option value="Written session recap notes only (no video recording)">Written session recap notes only (no video recording)</option>
            </select>
          </div>

          <div class="field">
            <label for="pitchVideoMode">Profile Intro Video (Add Existing Video or Record New)</label>
            <select id="pitchVideoMode" name="pitchVideoMode">
              <option value="url">Paste URL (YouTube / MP4 demo link)</option>
              <option value="upload">Upload Existing Video File from Device</option>
              <option value="record">Record New Intro Video (Camera &amp; Mic)</option>
            </select>

            <div id="videoUrlPanel" class="video-source-panel">
              <input
                type="url"
                id="pitchVideoUrl"
                name="pitchVideoUrl"
                placeholder="Optional: https://www.youtube.com/watch?v=..."
              />
            </div>

            <div id="videoUploadPanel" class="video-source-panel" hidden>
              <input type="file" id="pitchVideoFileInput" name="pitchVideoFileInput" accept="video/*" />
              <span class="hint" id="pitchVideoFileStatus">No video file selected yet</span>
            </div>

            <div id="videoRecordPanel" class="video-source-panel" hidden>
              <div class="record-controls">
                <button type="button" id="startRecordVideoBtn" class="btn">Start Camera Recording</button>
                <button type="button" id="stopRecordVideoBtn" class="btn" disabled>Stop Recording</button>
                <button type="button" id="clearRecordedVideoBtn" class="btn">Clear Video</button>
              </div>
              <span class="hint" id="recordVideoStatus">Ready to record when you click Start Camera Recording.</span>
              <video id="pitchRecordedVideoPreview" class="video-frame" controls playsinline hidden></video>
            </div>
          </div>
        </div>

        <hr class="teacher-divider" />

        <h3 class="sub-section-title">ID, Credential Documents &amp; Background Check (SSN Not Required • Demo — Not Saved)</h3>
        <p class="muted demo-privacy-note">
          Demo concept only: no SSN is needed or asked for here. Screening fields and document uploads below are never saved to localStorage or sent to a server. Do not enter real sensitive personal data.
        </p>

        <div class="form-grid">
          <div class="field">
            <label for="idSourceMode">Photo / Government ID Source</label>
            <select id="idSourceMode" name="idSourceMode">
              <option value="upload">Upload File (PDF, JPG, PNG)</option>
              <option value="camera">Capture Photo from Device Camera</option>
            </select>

            <div id="idUploadPanel" class="video-source-panel">
              <input type="file" id="idUploadInput" name="idUploadInput" accept=".pdf,.jpg,.jpeg,.png" />
            </div>

            <div id="idCameraPanel" class="video-source-panel" hidden>
              <div class="record-controls">
                <button type="button" id="startIdCameraBtn" class="btn">Start Camera</button>
                <button type="button" id="captureIdPhotoBtn" class="btn" disabled>Capture ID Photo</button>
                <button type="button" id="clearIdSourceBtn" class="btn">Clear</button>
              </div>
              <video id="idCameraLiveVideo" class="doc-camera-preview" autoplay playsinline muted hidden></video>
              <img id="idCapturedImagePreview" class="doc-image-preview" alt="Captured ID demo preview" hidden />
            </div>

            <span class="hint" id="idFileStatus">No ID file or capture selected yet</span>
          </div>

          <div class="field">
            <label for="credentialsSourceMode">Teaching / Mentoring Credentials Source</label>
            <select id="credentialsSourceMode" name="credentialsSourceMode">
              <option value="upload">Upload File (PDF, JPG, PNG)</option>
              <option value="camera">Capture Photo from Device Camera</option>
            </select>

            <div id="credentialsUploadPanel" class="video-source-panel">
              <input type="file" id="credentialsUploadInput" name="credentialsUploadInput" accept=".pdf,.jpg,.jpeg,.png" />
            </div>

            <div id="credentialsCameraPanel" class="video-source-panel" hidden>
              <div class="record-controls">
                <button type="button" id="startCredCameraBtn" class="btn">Start Camera</button>
                <button type="button" id="captureCredPhotoBtn" class="btn" disabled>Capture Credential Photo</button>
                <button type="button" id="clearCredSourceBtn" class="btn">Clear</button>
              </div>
              <video id="credCameraLiveVideo" class="doc-camera-preview" autoplay playsinline muted hidden></video>
              <img id="credCapturedImagePreview" class="doc-image-preview" alt="Captured credential demo preview" hidden />
            </div>

            <span class="hint" id="credentialsFileStatus">No credentials file or capture selected yet</span>
          </div>
        </div>

        <div class="form-grid">
          <div class="field">
            <label for="bgLegalName">Full Legal Name (For Background Check — Demo)</label>
            <input type="text" id="bgLegalName" name="bgLegalName" placeholder="Example: Jordan Taylor (Demo)" />
          </div>

          <div class="field">
            <label for="bgDob">Date of Birth (Demo — Not Saved)</label>
            <input type="date" id="bgDob" name="bgDob" />
          </div>

          <div class="field">
            <label for="bgJurisdiction">State / Region for Screening</label>
            <select id="bgJurisdiction" name="bgJurisdiction">
              <option value="">Select a state or region</option>
              <option value="Online / Remote Only">Online / Remote Only</option>
              <option value="Alabama">Alabama</option>
              <option value="Alaska">Alaska</option>
              <option value="Arizona">Arizona</option>
              <option value="Arkansas">Arkansas</option>
              <option value="California">California</option>
              <option value="Colorado">Colorado</option>
              <option value="Connecticut">Connecticut</option>
              <option value="Delaware">Delaware</option>
              <option value="District of Columbia">District of Columbia</option>
              <option value="Florida">Florida</option>
              <option value="Georgia">Georgia</option>
              <option value="Hawaii">Hawaii</option>
              <option value="Idaho">Idaho</option>
              <option value="Illinois">Illinois</option>
              <option value="Indiana">Indiana</option>
              <option value="Iowa">Iowa</option>
              <option value="Kansas">Kansas</option>
              <option value="Kentucky">Kentucky</option>
              <option value="Louisiana">Louisiana</option>
              <option value="Maine">Maine</option>
              <option value="Maryland">Maryland</option>
              <option value="Massachusetts">Massachusetts</option>
              <option value="Michigan">Michigan</option>
              <option value="Minnesota">Minnesota</option>
              <option value="Mississippi">Mississippi</option>
              <option value="Missouri">Missouri</option>
              <option value="Montana">Montana</option>
              <option value="Nebraska">Nebraska</option>
              <option value="Nevada">Nevada</option>
              <option value="New Hampshire">New Hampshire</option>
              <option value="New Jersey">New Jersey</option>
              <option value="New Mexico">New Mexico</option>
              <option value="New York">New York</option>
              <option value="North Carolina">North Carolina</option>
              <option value="North Dakota">North Dakota</option>
              <option value="Ohio">Ohio</option>
              <option value="Oklahoma">Oklahoma</option>
              <option value="Oregon">Oregon</option>
              <option value="Pennsylvania">Pennsylvania</option>
              <option value="Rhode Island">Rhode Island</option>
              <option value="South Carolina">South Carolina</option>
              <option value="South Dakota">South Dakota</option>
              <option value="Tennessee">Tennessee</option>
              <option value="Texas">Texas</option>
              <option value="Utah">Utah</option>
              <option value="Vermont">Vermont</option>
              <option value="Virginia">Virginia</option>
              <option value="Washington">Washington</option>
              <option value="West Virginia">West Virginia</option>
              <option value="Wisconsin">Wisconsin</option>
              <option value="Wyoming">Wyoming</option>
            </select>
          </div>
        </div>

        <div class="form-grid">
          <div class="field">
            <label for="bgAddressHistory">Current Address &amp; Prior Screening Region (Demo — Not Saved)</label>
            <input
              type="text"
              id="bgAddressHistory"
              name="bgAddressHistory"
              placeholder="Example: 123 Sample Oak St, Charlotte, NC • Prior 5-yr check: NC / GA (Demo)"
            />
          </div>

          <div class="field">
            <label for="bgExperienceNote">Credentials &amp; Screening Notes</label>
            <input
              type="text"
              id="bgExperienceNote"
              name="bgExperienceNote"
              placeholder="Example: Teaching license / CPR / prior youth mentoring notes"
            />
          </div>
        </div>

        <div class="field">
          <label for="bgConsentDocInput">Background Check Authorization / Consent Form (PDF, JPG, PNG — Demo)</label>
          <input type="file" id="bgConsentDocInput" name="bgConsentDocInput" accept=".pdf,.jpg,.jpeg,.png" />
          <span class="hint" id="bgConsentDocStatus">No consent form uploaded yet</span>
        </div>

        <div class="form-grid">
          <div class="field">
            <label for="bgFingerprintDocInput">Fingerprint / Live Scan / Clearance Receipt (PDF, JPG, PNG — Demo)</label>
            <input type="file" id="bgFingerprintDocInput" name="bgFingerprintDocInput" accept=".pdf,.jpg,.jpeg,.png" />
            <span class="hint" id="bgFingerprintDocStatus">No fingerprint/clearance receipt uploaded yet</span>
          </div>

          <div class="field">
            <label for="bgAdditionalDocsInput">Additional Background Check Documents (Multiple PDF, JPG, PNG — Demo)</label>
            <input
              type="file"
              id="bgAdditionalDocsInput"
              name="bgAdditionalDocsInput"
              accept=".pdf,.jpg,.jpeg,.png"
              multiple
            />
            <span class="hint" id="bgAdditionalDocsStatus">No extra background documents uploaded yet</span>
          </div>
        </div>

        <div class="field">
          <label class="check-chip">
            <input type="checkbox" id="bgConsentCheckbox" name="bgConsentCheckbox" />
            <span>I consent to a demo background check &amp; credential review workflow for MentorBridge onboarding (no SSN required).</span>
          </label>
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary">Submit Demo Pitch &amp; Verification Packet</button>
          <button type="button" id="fillVerificationSampleBtn" class="btn">Fill Demo Verification Sample</button>
        </div>

        <div id="pitchPreviewOutput" class="status-box" role="status" aria-live="polite" hidden></div>
      </form>
    </section>
  </main>

  <script src="script.js"></script>
</body>
</html>
<div class="form-actions">
          <button type="submit" class="btn btn-primary">Submit Demo Pitch &amp; Verification Packet</button>
          <button type="button" id="fillVerificationSampleBtn" class="btn">Fill Demo Verification Sample</button>
          <button type="button" id="clearScreeningDocsBtn" class="btn">Clear Screening &amp; Docs</button>
        </div>
