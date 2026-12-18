function filterTeacherProfiles(profiles, filters) {
  const f = filters || {};

  const norm = (value) => (value || "").toString().trim().toLowerCase();
  const normZip = (zip) => (zip || "").toString().replace(/[^0-9]/g, "").slice(0, 5);

  const nameQuery = norm(f.name);
  const cityStateQuery = norm(f.cityState);
  const zipQuery = normZip(f.zipCode);

  const hasName = Boolean(nameQuery);
  const hasCityState = Boolean(cityStateQuery);
  const hasZip = Boolean(zipQuery);
  const hasAnySearchBox = hasName || hasCityState || hasZip;

  return (profiles || []).filter((profile) => {
    const loc = profile.location || {};

    // 1. Any ONE of Name, City & State, or ZIP can match
    if (hasAnySearchBox) {
      const nameMatch =
        hasName &&
        (norm(profile.displayName).includes(nameQuery) ||
          norm(profile.title).includes(nameQuery));

      const cityStateText = `${loc.city || ""}, ${loc.state || ""}`.toLowerCase();
      const cityStateMatch =
        hasCityState &&
        (cityStateText.includes(cityStateQuery) ||
          norm(loc.city).includes(cityStateQuery) ||
          norm(loc.state) === cityStateQuery);

      const zipMatch =
        hasZip &&
        (normZip(loc.zipCode) === zipQuery ||
          (Boolean(f.onlineOnlyFallback) &&
            Array.isArray(profile.modality) &&
            profile.modality.includes("online")));

      if (!nameMatch && !cityStateMatch && !zipMatch) {
        return false;
      }
    }

    // 2. Role filter (teacher, mentor, both)
    if (f.role && profile.role !== f.role) {
      return false;
    }

    // 3. Level filter (elementary, middle_school, high_school, college, etc.)
    if (f.level && !(profile.levels || []).includes(f.level)) {
      return false;
    }

    // 4. Age filter (1+ so non-grade mentors still match)
    if (f.age !== undefined && f.age !== "" && !Number.isNaN(Number(f.age))) {
      const age = Number(f.age);
      if (age < 1) return false;

      const range = profile.ageRange || {};
      const minAge = range.minAge !== undefined ? Number(range.minAge) : 1;
      const maxAge = range.maxAge;

      if (age < minAge) return false;
      if (!range.openEnded && maxAge !== null && maxAge !== undefined && age > maxAge) {
        return false;
      }
    }

    // 5. Grade filter (optional)
    if (f.grade && !(profile.grades || []).includes(f.grade)) {
      return false;
    }

    // 6. Specialty tags (matches if profile has at least one selected tag)
    if (Array.isArray(f.specialtyTags) && f.specialtyTags.length > 0) {
      const tags = profile.specialtyTags || [];
      const hasTag = f.specialtyTags.some((tag) => tags.includes(tag));
      if (!hasTag) return false;
    }

    // 7. Pay cadence (hour, week, month) + optional max amount
    if (f.payCadence || (f.maxAmount !== undefined && f.maxAmount !== "")) {
      const rates = (profile.payRates || []).filter((rate) =>
        f.payCadence ? rate.cadence === f.payCadence : true
      );
      if (rates.length === 0) return false;

      if (f.maxAmount !== undefined && f.maxAmount !== "") {
        const cap = Number(f.maxAmount);
        if (!Number.isNaN(cap)) {
          const fitsBudget = rates.some((rate) => Number(rate.minAmount) <= cap);
          if (!fitsBudget) return false;
        }
      }
    }

    return true;
  });
}