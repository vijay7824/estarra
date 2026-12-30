window.initEstarraExperience = function () {
  const rootEl = document.querySelector('.experience-root');
  if (!rootEl) return () => {};
  const controller = new AbortController();
  const { signal } = controller;

  // ==================== GROUNDED DATA ====================
    const PRACTICES = [
      ["01", "RMC-Based RCC Casting", "Ready-mix concrete for slabs, beams & footings wherever feasible."],
      ["02", "Concrete Quality Checks", "Sampling & cube testing per specifications and IS standards."],
      ["03", "Brickwork with Plaster Keys", "Joints raked fresh for plaster grip; bricks soaked before laying."],
      ["04", "Proper Reinforcement", "Spacing, laps, anchorage & binding checked against drawings."],
      ["05", "Correct Cover Blocks", "Proper grade, size & placement for specified rebar cover."],
      ["06", "Mechanical Vibration", "Needle vibrator in columns/beams; needle + surface on slabs."],
      ["07", "Dedicated Site Engineer", "Regular supervision and monitoring of all site activities."],
      ["08", "Material Quality Checks", "Cement, aggregates, bricks & steel verified before use."],
      ["09", "Planned Curing Records", "Member-wise curing logs for columns, beams & slabs."],
      ["10", "Coordinated Teams", "Civil, electrical, plumbing, waterproofing & finishing sequenced."],
      ["11", "Stage-Wise Inspection", "Every stage checked before the next activity starts."],
      ["12", "Complete Documentation", "Site photos, inspection records, material bills & progress logs."]
    ];

    const HUB_SECTIONS = [
      { code: "0", stage: "planning", title: "Choosing Land & Plot Verification", batch: "Pre-Design · Lucknow Local Check", checks: ["Check plot level vs. main road & monsoon waterlogging history", "Verify corner dimensions, facing & actual site boundaries", "Inspect surrounding soil condition & nearby drainage", "Confirm road width for RMC truck & material access", "Check LDA / local authority applicability before finalizing layout"] },
      { code: "A", stage: "planning", title: "Pre-Construction & Engineering Planning", batch: "Batch 1 & Batch 3 (GFC Drawings)", checks: ["Verify architectural & structural drawings", "Site survey, plot boundaries & road levels", "Check column grid & building layout", "Review soil report & foundation design", "Confirm material specifications & approvals", "Document all design changes in writing"] },
      { code: "B", stage: "structure", title: "Excavation & Foundation", batch: "Batch 1 (Days 1–15 · YT Long #2)", checks: ["Verify excavation depth & soil condition", "Ensure PCC bed & proper level", "Check footing reinforcement & cover blocks", "Inspect anti-termite treatment", "Confirm column starter bars position", "Record pre-concreting approval"] },
      { code: "C", stage: "structure", title: "RCC Structure (Column, Beam & Slab)", batch: "Batch 1 & 2 (Rebar & Slab Casting)", checks: ["Check rebar size, spacing & cover", "Ensure tight shuttering & plumb alignment", "Verify concrete grade & slump", "Inspect slab level, drainage slope & concealed conduits", "Confirm beam-column junction detailing"] },
      { code: "D", stage: "structure", title: "Concrete Quality Control", batch: "Batch 2 (Days 16–30 · YT Long #4)", checks: ["Verify concrete grade & RMC batch challan", "Conduct slump test & fresh mix inspection", "Prepare cube samples for NABL strength testing", "Ensure no unauthorised water addition", "Compulsory needle vibration (columns/beams) & needle + surface (slabs)"] },
      { code: "E", stage: "structure", title: "Curing Management", batch: "Batch 2 (Concrete Strength & Curing)", checks: ["Start curing promptly after initial set", "Maintain continuous moisture (ponding on slabs, wet gunny bags on columns)", "Record member-wise curing dates & duration", "Avoid premature shuttering removal or loading"] },
      { code: "F", stage: "structure", title: "Brick Masonry Quality", batch: "Batch 3 (Days 31–45 · YT Long #5)", checks: ["Use verified 1st-class bricks (sound, scratch & drop check)", "Soak bricks & maintain proper mortar ratio", "Maintain line, level & vertical plumb", "Ensure English bond (no continuous vertical joints)", "Check wall thickness, junctions & masonry curing"] },
      { code: "G", stage: "protection", title: "Waterproofing System", batch: "Batch 4 (Days 46–60 · YT Long #8)", checks: ["Clean & prepare surface before coating", "Provide upturns at parapet walls & corners", "Treat pipe penetrations & sunken toilet areas", "Ensure proper roof drainage slope", "Conduct water ponding test before finishing"] },
      { code: "H", stage: "protection", title: "Plastering Quality Control", batch: "Batch 4 (Days 46–60 · YT Long #7)", checks: ["Rake masonry joints fresh to create plaster keys", "Control plaster thickness with level dots", "Ensure smooth, plumb & even surface finish", "Check for shrinkage cracks & hollow sound", "Complete proper curing as specified"] },
      { code: "I", stage: "protection", title: "Plumbing Quality Control", batch: "Batch 5 (Days 61–75 · YT Long #10)", checks: ["Follow approved plumbing layout (CPVC for hot/cold lines)", "Verify pipe brand, SDR class & pressure rating", "Conduct hydraulic pressure test before concealment", "Check drainage slope & flow", "Inspect solvent joints & concealed fittings"] },
      { code: "J", stage: "protection", title: "Electrical Quality Control", batch: "Batch 5 (Days 61–75 · YT Long #9)", checks: ["Verify electrical layout & room-wise load plan", "Check conduit routing & secure wall fixing", "Test earthing & wire insulation (FRLS/ZHFR)", "Inspect DB, MCB & RCCB protection devices", "Follow safe colour-coded wiring practices"] },
      { code: "K", stage: "finishing", title: "Flooring & Tile Installation", batch: "Batch 6 (Days 76–88 · YT Long #11 & #12)", checks: ["Prepare base surface & check level", "Use approved polymer-modified tile adhesive for vitrified tiles", "Maintain uniform joint spacing", "Check tile alignment & hollow-sound tapping", "Complete epoxy grouting & surface cleaning"] },
      { code: "L", stage: "finishing", title: "Doors & Windows", batch: "Batch 7 (Days 89–100 · YT Long #13)", checks: ["Verify frame dimensions, plumb & level", "Ensure proper holdfast anchoring & fixing", "Seal external joints & gaps against seepage", "Verify glass thickness & safety", "Test locks, hinges & smooth hardware operation"] },
      { code: "M", stage: "finishing", title: "Painting & Finishing", batch: "Batch 7 (Days 89–100 · Paints Guide)", checks: ["Clean & sand wall surfaces thoroughly", "Apply putty evenly for smooth base", "Use approved primer & emulsion coats", "Check uniform colour & texture in natural light", "Verify zero cracks, peeling or patches"] },
      { code: "P", stage: "planning", title: "Budgeting & Stage-Wise Payment Schedule (%)", batch: "Company Profile p.21 · Transparent Terms", checks: ["Mobilization advance: 15% of contract value (recovered 10%/bill from 4th RA bill)", "Ultra Frame (% of floor cost): 20% Fdn · 25% Plinth · 30% Slab · 10% Brick · 13% Plaster · 2% Handover", "Smart / Elite / Royale (% of floor cost): 15% Fdn · 15% Plinth · 25% Slab · 10% Brick · 10% Plaster · 8% POP/Wire · 8% Tiles/Doors · 7% Paint · 2% Handover", "Final 2% released only on completion & final measurement", "All written variations approved before execution"] },
      { code: "N", stage: "finishing", title: "Final Quality Inspection & Handover", batch: "Batch 7 Grand Finale (Day 100 · YT Long #14)", checks: ["Complete room-wise inspection walkthrough", "Verify structural & finishing quality", "Test every plumbing & electrical point", "Confirm waterproofing performance", "Prepare snag list, rectify & deliver handover dossier"] }
    ];

    const PROBLEMS = [
      { id: "seepage", label: "Seepage on Roof / Walls", section: "G", icon: "droplets", cause: "Improper terrace slope, unsealed pipe penetrations, skipped parapet upturns, or missing ponding test before tiling.", solution: "Clean base thoroughly, apply flexible waterproofing with wall upturns, treat joints/corners, maintain drainage slope, and verify with a mandatory water ponding test." },
      { id: "hollow_tile", label: "Hollow Sound / Loose Tiles", section: "K", icon: "grid-3x3", cause: "Using plain cement slurry behind low-porosity vitrified tiles creates air pockets that pop up after thermal changes.", solution: "Use polymer-modified tile adhesive with notched trowel, ensure 100% bed coverage, tap-test before grouting, and use epoxy grout for wet areas." },
      { id: "cracks", label: "Plaster Cracks & Peeling", section: "H", icon: "alert-triangle", cause: "Dry bricks sucking water from mortar, missing joint raking (plaster keys), excessive thickness, or insufficient curing.", solution: "Soak bricks before laying, rake joints fresh, use level dots to control thickness, and maintain proper curing duration." },
      { id: "honeycomb", label: "Column / Slab Honeycombing", section: "D", icon: "layers", cause: "Skipping mechanical vibration, adding unauthorized water to concrete, or poor shuttering alignment.", solution: "Verify RMC slump on arrival, ban extra site water, and strictly use needle vibrator in columns/beams plus needle + surface vibrators on slabs." },
      { id: "pipe_leak", label: "Concealed Pipe Leakage", section: "I", icon: "wrench", cause: "Using UPVC on hot-water geyser lines or skipping pressure testing before closing walls with plaster/tiles.", solution: "Use SDR-11 CPVC for hot/cold lines, verify solvent joints, and run a hydraulic pressure test before concealment." },
      { id: "electrical", label: "Tripping / Shock Risk", section: "J", icon: "zap", cause: "Undersized wires, missing earthing verification, or improper DB/MCB/RCCB protection.", solution: "Follow a room-wise load plan, use proper insulation wiring, verify earthing continuity, and test MCB/RCCB protection before handover." },
      { id: "rebar_rust", label: "Exposed / Rusted Rebar", section: "B", icon: "shield", cause: "Missing or broken cover blocks letting reinforcement bars touch formwork and absorb moisture.", solution: "Always place proper grade spacer cover blocks at footings, columns, beams, and slabs — inspect rebar against drawings before every pour." },
      { id: "door_warp", label: "Door Frame Gaps / Termites", section: "L", icon: "door-open", cause: "Unanchored frames, unsealed perimeter gaps, or skipped anti-termite treatment at foundation/frame back.", solution: "Check plumb & level, anchor with proper holdfasts, seal frame joints cleanly, and ensure anti-termite treatment at plinth stage." }
    ];

    const SERVICES = [
      ["home", "Residential Construction", "Independent family homes built from foundation to finish with full civil engineer supervision.", "/experience-assets/villa-7.jpg"],
      ["building", "Luxury Homes, Villas & Bungalows", "Premium Lucknow residences combining refined design, detailing, and structural discipline.", "/experience-assets/villa-1.jpg"],
      ["store", "Commercial Construction", "Shops, showrooms, offices, schools, hospitals, clinics & marriage halls built for long life.", "/experience-assets/villa-8.jpg"],
      ["key-round", "Turnkey Construction", "Complete design + construction delivery under one accountable engineering team.", "/experience-assets/villa-3.jpg"],
      ["compass", "Architecture & Planning", "2D floor plans, 3D elevations & working drawings coordinated for approval and site execution.", "/experience-assets/villa-9.jpg"],
      ["sofa", "Interior Design & Execution", "Modular kitchens, wardrobes, false ceilings, lighting & turnkey interior finishing.", "/experience-assets/villa-10.jpg"],
      ["hammer", "Renovation & Remodeling", "Existing homes upgraded safely with structural care and contemporary layouts.", "/experience-assets/villa-6.jpg"],
      ["clipboard-check", "Project Management & Consulting", "Schedule planning, site supervision, material checks & quality oversight for your build.", "/experience-assets/villa-5.jpg"]
    ];

    const LUCKNOW_AREAS = [
      "Gomti Nagar", "Indira Nagar", "Aliganj", "Dubagga", "Near Buddheshwar",
      "Ansal API / Sushant Golf City", "Bhalla Farm", "Ashok Vihar (Faizullaganj)",
      "Shaheed Path", "Jankipuram", "Hardoi Road", "Rae Bareli Road", "Azad Nagar"
    ];

    const FAQS = [
      ["Is the initial site visit free in Lucknow?", "Yes. ESTARRA provides a Free Site Visit at your plot in Lucknow & nearby areas to understand your requirements before preparing a written quotation."],
      ["How do I get my exact construction price?", "Share your plot size, location, and requirement on WhatsApp (+91 78000 74443). We visit your plot, discuss specifications, and issue a transparent, project-specific written quotation."],
      ["Do you build outside Lucknow (e.g., Kanpur)?", "No. Our active service area is strictly Lucknow and nearby areas so our engineering team can supervise every site closely."],
      ["How long does home construction take?", "As per ESTARRA's standard schedule for a two-floor home, approximate completion is 6–8 months for essential/structure scopes and 10–12 months for enhanced/premium finishing, subject to drawings, approvals, and timely stage payments."],
      ["Can I verify materials and concrete quality during construction?", "Yes. Every stage includes documented checks — rebar & cover-block verification, RMC delivery review, concrete cube testing, member-wise curing logs, and photo updates before the next stage begins."],
      ["I already have drawings. Can ESTARRA construct from them?", "Yes. After reviewing your architectural and structural drawings, our engineering team confirms scope and prepares a custom quotation."]
    ];

    // ==================== NAVIGATION ====================
    const views = document.querySelectorAll('.view-section');
    const navButtons = document.querySelectorAll('[data-nav]');
    const mobileMenu = document.getElementById('mobileMenu');

    function showView(name) {
      views.forEach(v => v.classList.toggle('active', v.id === `view-${name}`));
      document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.nav === name);
      });
      mobileMenu.classList.add('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (window.lucide) lucide.createIcons();

    return () => {
      controller.abort();
      if (villaPlayTimer) clearInterval(villaPlayTimer);
      if (orbitSpinTimer) clearInterval(orbitSpinTimer);
    };
};
    }

    navButtons.forEach(btn => {
      btn.addEventListener('click', () => showView(btn.dataset.nav));
    });

    document.querySelectorAll('[data-scroll]').forEach(btn => {
      btn.addEventListener('click', () => {
        const el = document.getElementById(btn.dataset.scroll);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    });

    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    // Desktop & Mobile Lucknow SEO Pages Dropdown
    const seoBtn = document.getElementById('seoDropdownBtn');
    const seoMenu = document.getElementById('seoDropdownMenu');
    const seoWrap = document.getElementById('seoDropdownWrap');
    if (seoBtn && seoMenu && seoWrap) {
      seoBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = !seoMenu.classList.contains('hidden');
        seoMenu.classList.toggle('hidden', isOpen);
        seoBtn.setAttribute('aria-expanded', String(!isOpen));
      });
      document.addEventListener('click', (e) => {
        if (!seoWrap.contains(e.target)) {
          seoMenu.classList.add('hidden');
          seoBtn.setAttribute('aria-expanded', 'false');
        }
      }, { signal });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          seoMenu.classList.add('hidden');
          seoBtn.setAttribute('aria-expanded', 'false');
        }
      }, { signal });
    }
    const mobileSeoBtn = document.getElementById('mobileSeoBtn');
    const mobileSeoList = document.getElementById('mobileSeoList');
    if (mobileSeoBtn && mobileSeoList) {
      mobileSeoBtn.addEventListener('click', () => {
        mobileSeoList.classList.toggle('hidden');
      });
    }

    // ==================== RENDER STATIC SECTIONS ====================
    document.getElementById('practicesGrid').innerHTML = PRACTICES.map(([num, title, desc]) => `
      <div class="bg-white rounded-xl p-4 border border-plum/10 shadow-sm hover:border-magenta/40 transition">
        <div class="flex items-start gap-3">
          <span class="text-xs font-extrabold text-magenta bg-magentaLight px-2 py-1 rounded-lg">${num}</span>
          <div>
            <div class="font-bold text-plum text-sm">${title}</div>
            <p class="text-xs text-muted mt-0.5 leading-relaxed">${desc}</p>
          </div>
        </div>
      </div>
    `).join('');

    document.getElementById('servicesGrid').innerHTML = SERVICES.map(([icon, title, desc, img]) => `
      <div class="bg-white rounded-2xl overflow-hidden border border-plum/10 shadow-sm hover:border-magenta/40 hover:shadow-md transition flex flex-col justify-between group">
        <div>
          <div class="relative aspect-[4/3] overflow-hidden bg-cream">
            <img src="${img}" alt="${title} illustrative concept" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <span class="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm text-white text-[9px] font-medium px-2 py-0.5 rounded">Illustrative Concept</span>
          </div>
          <div class="p-4">
            <div class="flex items-center gap-2 mb-1.5">
              <i data-lucide="${icon}" class="w-4 h-4 text-magenta shrink-0"></i>
              <h3 class="font-bold text-plum text-sm leading-tight">${title}</h3>
            </div>
            <p class="text-xs text-muted leading-relaxed">${desc}</p>
          </div>
        </div>
        <div class="px-4 pb-4">
          <a href="https://wa.me/917800074443?text=${encodeURIComponent('Hello ESTARRA, I want details about ' + title + ' in Lucknow.')}" target="_blank" rel="noopener" class="inline-flex items-center gap-1 text-xs font-bold text-magenta hover:underline">
            Enquire on WhatsApp <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
      </div>
    `).join('');

    document.getElementById('areasCloud').innerHTML = LUCKNOW_AREAS.map(area => `
      <span class="px-3.5 py-1.5 rounded-full bg-cream border border-plum/15 text-xs font-semibold text-plum">${area}</span>
    `).join('');

    // FAQ Accordion
    const faqContainer = document.getElementById('faqContainer');
    faqContainer.innerHTML = FAQS.map(([q, a], idx) => `
      <div class="bg-white rounded-xl border border-plum/10 overflow-hidden shadow-sm">
        <button type="button" data-faq="${idx}" class="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm text-plum hover:bg-cream/60 transition">
          <span>${q}</span>
          <i data-lucide="chevron-down" class="w-4 h-4 text-magenta shrink-0 transition-transform faq-icon-${idx}"></i>
        </button>
        <div class="faq-body-${idx} hidden px-5 pb-4 text-xs sm:text-sm text-muted leading-relaxed border-t border-plum/5 pt-3">${a}</div>
      </div>
    `).join('');

    faqContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-faq]');
      if (!btn) return;
      const idx = btn.dataset.faq;
      const body = faqContainer.querySelector(`.faq-body-${idx}`);
      const icon = faqContainer.querySelector(`.faq-icon-${idx}`);
      body.classList.toggle('hidden');
      icon.classList.toggle('rotate-180');
    });

    // ==================== KNOWLEDGE HUB RENDER & FILTER ====================
    let activeFilter = 'all';
    const hubGrid = document.getElementById('hubGrid');
    const hubSearch = document.getElementById('hubSearch');

    function renderHub() {
      const q = (hubSearch.value || '').trim().toLowerCase();
      const filtered = HUB_SECTIONS.filter(item => {
        const matchesStage = activeFilter === 'all' || item.stage === activeFilter;
        const text = (item.code + ' ' + item.title + ' ' + item.batch + ' ' + item.checks.join(' ')).toLowerCase();
        return matchesStage && (!q || text.includes(q));
      });

      if (!filtered.length) {
        hubGrid.innerHTML = `<div class="md:col-span-2 bg-white rounded-2xl p-8 text-center border border-plum/10 text-sm text-muted">No engineering guide matched "<strong>${q}</strong>". Try searching for <em>curing</em>, <em>rebar</em>, <em>waterproofing</em>, or <em>tiles</em>.</div>`;
        return;
      }

      hubGrid.innerHTML = filtered.map(item => `
        <article id="guide-${item.code}" class="bg-white rounded-2xl p-5 sm:p-6 border border-plum/10 shadow-sm hover:border-magenta/40 transition flex flex-col justify-between">
          <div>
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-2.5">
                <span class="w-9 h-9 rounded-xl bg-plum text-white font-extrabold text-sm flex items-center justify-center shrink-0">${item.code}</span>
                <div>
                  <h2 class="font-bold text-plum text-base leading-snug">${item.title}</h2>
                  <span class="text-[11px] font-medium text-magenta">${item.batch}</span>
                </div>
              </div>
            </div>
            <ul class="mt-4 space-y-1.5 text-xs text-ink/85">
              ${item.checks.map(c => `<li class="flex items-start gap-2"><span class="text-magenta font-bold leading-none mt-1">•</span><span>${c}</span></li>`).join('')}
            </ul>
          </div>
          <div class="mt-5 pt-3 border-t border-plum/10 flex items-center justify-between gap-2 text-xs">
            <span class="text-muted">IS-code checked</span>
            <a href="https://wa.me/917800074443?text=${encodeURIComponent('Hello ESTARRA, I have a question on Section ' + item.code + ': ' + item.title + ' for my Lucknow home.')}" target="_blank" rel="noopener" class="font-bold text-plum hover:text-magenta inline-flex items-center gap-1">
              Ask Civil Engineer <i data-lucide="message-circle" class="w-3.5 h-3.5 text-magenta"></i>
            </a>
          </div>
        </article>
      `).join('');
      if (window.lucide) lucide.createIcons();

    return () => {
      controller.abort();
      if (villaPlayTimer) clearInterval(villaPlayTimer);
      if (orbitSpinTimer) clearInterval(orbitSpinTimer);
    };
};
    }

    document.getElementById('hubFilters').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      document.querySelectorAll('#hubFilters .chip-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderHub();
    });
    hubSearch.addEventListener('input', renderHub);
    renderHub();

    // ==================== TOOL 1: TILE ESTIMATOR ====================
    function calcTiles() {
      const len = Math.max(0, parseFloat(document.getElementById('tileLen').value) || 0);
      const wid = Math.max(0, parseFloat(document.getElementById('tileWid').value) || 0);
      const sqFtPerTile = parseFloat(document.getElementById('tileSize').value) || 7.75;
      const wastePct = parseFloat(document.getElementById('tileWaste').value) || 10;

      const net = len * wid;
      const total = net * (1 + wastePct / 100);
      const count = net > 0 ? Math.ceil(total / sqFtPerTile) : 0;

      document.getElementById('tileNetOut').textContent = `${net.toFixed(1).replace(/\.0$/, '')} sq ft`;
      document.getElementById('tileTotalOut').textContent = `${total.toFixed(1)} sq ft`;
      document.getElementById('tileCountOut').textContent = `${count} tiles`;
    }
    ['tileLen', 'tileWid', 'tileSize', 'tileWaste'].forEach(id => {
      document.getElementById(id).addEventListener('input', calcTiles);
    });
    calcTiles();

    // ==================== TOOL 2: TIMELINE ESTIMATOR ====================
    function renderTimeline() {
      const scope = document.getElementById('timeScope').value;
      const floors = parseInt(document.getElementById('timeFloors').value, 10) || 2;
      const mult = floors === 3 ? 1.25 : 1;
      const isPrem = scope === 'premium';

      const phases = isPrem
        ? [
            ["Planning & Design", 1.0 * mult, 10],
            ["Foundation & RCC", 3.5 * mult, 33],
            ["Brickwork, MEP & Plaster", 3.0 * mult, 27],
            ["Premium Finishing & Handover", 3.5 * mult, 30]
          ]
        : [
            ["Planning & Design", 0.75 * mult, 11],
            ["Foundation & RCC", 2.75 * mult, 39],
            ["Brickwork, MEP & Plaster", 2.0 * mult, 29],
            ["Essential Finishing & Handover", 1.5 * mult, 21]
          ];

      const totalLabel = isPrem
        ? (floors === 3 ? "Approx. 12–15 months" : "Approx. 10–12 months")
        : (floors === 3 ? "Approx. 8–10 months" : "Approx. 6–8 months");

      document.getElementById('timelineOutput').innerHTML = `
        <div class="flex items-center justify-between text-xs font-bold text-plum bg-cream px-3 py-2 rounded-lg border border-plum/10">
          <span>Estimated Total Duration</span>
          <span class="text-magenta">${totalLabel}</span>
        </div>
        ${phases.map(([name, mo, pct]) => `
          <div>
            <div class="flex justify-between text-[11px] font-medium text-ink/80 mb-1">
              <span>${name}</span>
              <span>~${mo.toFixed(1).replace(/\.0$/, '')} mo</span>
            </div>
            <div class="w-full h-2.5 bg-plum/10 rounded-full overflow-hidden">
              <div class="h-full bg-gradient-to-r from-plum to-magenta rounded-full" style="width:${pct}%"></div>
            </div>
          </div>
        `).join('')}
      `;
    }
    ['timeScope', 'timeFloors'].forEach(id => {
      document.getElementById(id).addEventListener('change', renderTimeline);
    });
    renderTimeline();

    // ==================== TOOL 3: PROBLEM FINDER ====================
    let activeProblem = PROBLEMS[0].id;
    const problemButtons = document.getElementById('problemButtons');
    const problemDetail = document.getElementById('problemDetail');

    function renderProblems() {
      problemButtons.innerHTML = PROBLEMS.map(p => `
        <button type="button" data-prob="${p.id}" class="problem-card ${p.id === activeProblem ? 'active' : ''} text-left p-3.5 rounded-xl border border-plum/15 bg-white hover:border-magenta/40 transition flex items-center gap-2.5">
          <i data-lucide="${p.icon}" class="w-4 h-4 text-magenta shrink-0"></i>
          <span class="text-xs font-semibold text-plum leading-snug">${p.label}</span>
        </button>
      `).join('');

      const cur = PROBLEMS.find(p => p.id === activeProblem) || PROBLEMS[0];
      problemDetail.innerHTML = `
        <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div class="space-y-2 max-w-2xl">
            <div class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase text-magenta bg-white px-2.5 py-1 rounded-full border border-magenta/20">
              Matched to Section ${cur.section} of Knowledge Hub
            </div>
            <h3 class="font-bold text-plum text-lg">${cur.label}</h3>
            <p class="text-xs sm:text-sm text-ink/85"><strong>Typical Cause:</strong> ${cur.cause}</p>
            <p class="text-xs sm:text-sm text-ink/85"><strong>ESTARRA Engineering Fix:</strong> ${cur.solution}</p>
          </div>
          <div class="flex flex-wrap md:flex-col gap-2 shrink-0">
            <button type="button" data-jump="${cur.section}" class="px-4 py-2 rounded-xl bg-plum text-white text-xs font-semibold hover:bg-plumDark transition">Open Section ${cur.section} Guide</button>
            <a href="https://wa.me/917800074443?text=${encodeURIComponent('Hello ESTARRA, I want civil engineer guidance for: ' + cur.label + ' at my Lucknow property.')}" target="_blank" rel="noopener" class="px-4 py-2 rounded-xl bg-white border border-plum/20 text-plum text-xs font-semibold hover:bg-magentaLight transition text-center">Ask on WhatsApp</a>
          </div>
        </div>
      `;
      if (window.lucide) lucide.createIcons();

    return () => {
      controller.abort();
      if (villaPlayTimer) clearInterval(villaPlayTimer);
      if (orbitSpinTimer) clearInterval(orbitSpinTimer);
    };
};
    }

    problemButtons.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-prob]');
      if (!btn) return;
      activeProblem = btn.dataset.prob;
      renderProblems();
    });

    problemDetail.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-jump]');
      if (!btn) return;
      const code = btn.dataset.jump;
      activeFilter = 'all';
      hubSearch.value = '';
      document.querySelectorAll('#hubFilters .chip-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
      showView('hub');
      renderHub();
      setTimeout(() => {
        const target = document.getElementById(`guide-${code}`);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    });
    renderProblems();

    // ==================== LEAD FORMS + TOAST ====================
    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.remove('hidden');
      setTimeout(() => t.classList.add('hidden'), 4500);
    }

    document.querySelectorAll('.lead-form').forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const name = (fd.get('name') || '').trim();
        const phone = (fd.get('phone') || '').trim();
        const location = (fd.get('location') || '').trim();
        const service = (fd.get('service') || '').trim();
        const notes = (fd.get('notes') || '').trim();

        const msg = `Hello ESTARRA, I want to book a Free Site Visit in Lucknow.%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ALocation: ${encodeURIComponent(location)}%0ARequirement: ${encodeURIComponent(service)}${notes ? '%0ABrief: ' + encodeURIComponent(notes) : ''}`;
        const url = `https://wa.me/917800074443?text=${msg}`;

        showToast(`Thank you, ${name}! Opening WhatsApp to send your Free Site Visit request to ESTARRA.`);
        try { window.open(url, '_blank', 'noopener'); } catch (_) {}
        form.reset();
      });
    });

    // ==================== SCROLL-TO-BUILD VILLA & 360° VIEWER ====================
    const VILLA_STAGES = [
      { tag: "Stage 01 / 04 · 25% Complete", name: "Foundation & Plinth", note: "Excavation, PCC bed, footing rebar & starter bars checked against IS 456.", pct: 25 },
      { tag: "Stage 02 / 04 · 50% Complete", name: "RCC Structure & Brickwork", note: "Columns, beams, slabs with mechanical vibration, curing logs & 1st-class English bond masonry.", pct: 50 },
      { tag: "Stage 03 / 04 · 75% Complete", name: "Plaster & Window Envelope", note: "Fresh plaster keys, level dots, concealed MEP pressure test & sleek frame anchoring.", pct: 75 },
      { tag: "Stage 04 / 04 · 100% Complete", name: "Finished Luxury Villa", note: "Waterproofing ponding test, epoxy grouting, elevation finishes & 50-point handover audit.", pct: 100 }
    ];

    let curVillaStage = 0;
    let villaPlayTimer = null;

    function setVillaStage(idx) {
      curVillaStage = Math.max(0, Math.min(3, parseInt(idx, 10) || 0));
      [0, 1, 2, 3].forEach(i => {
        const el = document.getElementById(`villaImg${i}`);
        if (el) el.classList.toggle('active', i === curVillaStage);
      });
      const s = VILLA_STAGES[curVillaStage];
      document.getElementById('villaStageTag').textContent = s.tag;
      document.getElementById('villaStageName').textContent = s.name;
      document.getElementById('villaStageNote').textContent = s.note;
      document.getElementById('villaProgressBar').style.width = s.pct + '%';
      document.getElementById('villaSlider').value = curVillaStage;
      document.getElementById('villaPctLabel').textContent = `Stage ${curVillaStage + 1} of 4`;
      document.querySelectorAll('.villa-btn').forEach(b => {
        const active = parseInt(b.dataset.stage, 10) === curVillaStage;
        b.classList.toggle('active', active);
        b.classList.toggle('bg-plum', active);
        b.classList.toggle('text-white', active);
        b.classList.toggle('border-plum', active);
        b.classList.toggle('bg-cream', !active);
        b.classList.toggle('text-plum', !active);
        b.classList.toggle('border-plum/20', !active);
      });
    }

    document.getElementById('villaSlider').addEventListener('input', (e) => {
      if (villaPlayTimer) { clearInterval(villaPlayTimer); villaPlayTimer = null; document.getElementById('villaPlayBtn').innerHTML = '<i data-lucide="play" class="w-3.5 h-3.5 text-magenta"></i> Auto-Build'; if (window.lucide) lucide.createIcons(); }
      setVillaStage(e.target.value);
    });

    document.getElementById('villaStageBtns').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-stage]');
      if (!btn) return;
      if (villaPlayTimer) { clearInterval(villaPlayTimer); villaPlayTimer = null; document.getElementById('villaPlayBtn').innerHTML = '<i data-lucide="play" class="w-3.5 h-3.5 text-magenta"></i> Auto-Build'; if (window.lucide) lucide.createIcons(); }
      setVillaStage(btn.dataset.stage);
    });

    document.getElementById('villaPlayBtn').addEventListener('click', () => {
      const btn = document.getElementById('villaPlayBtn');
      if (villaPlayTimer) {
        clearInterval(villaPlayTimer);
        villaPlayTimer = null;
        btn.innerHTML = '<i data-lucide="play" class="w-3.5 h-3.5 text-magenta"></i> Auto-Build';
      } else {
        btn.innerHTML = '<i data-lucide="pause" class="w-3.5 h-3.5 text-magenta"></i> Pause';
        villaPlayTimer = setInterval(() => {
          setVillaStage((curVillaStage + 1) % 4);
        }, 1800);
      }
      if (window.lucide) lucide.createIcons();

    return () => {
      controller.abort();
      if (villaPlayTimer) clearInterval(villaPlayTimer);
      if (orbitSpinTimer) clearInterval(orbitSpinTimer);
    };
};
    });

    // Smooth scroll-linked villa building on Home page
    window.addEventListener('scroll', () => {
      const homeActive = document.getElementById('view-home').classList.contains('active');
      const buildVisible = !document.getElementById('villaBuildMode').classList.contains('hidden');
      if (!homeActive || !buildVisible || villaPlayTimer) return;
      const sec = document.getElementById('villaShowcaseSection');
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top < vh * 0.85 && rect.bottom > vh * 0.15) {
        const progress = Math.max(0, Math.min(0.999, (vh * 0.72 - rect.top) / (rect.height * 0.85)));
        const nextStage = Math.floor(progress * 4);
        if (nextStage !== curVillaStage) setVillaStage(nextStage);
      }
    }, { passive: true, signal });

    // Mode switch: Build Stages vs 360° Interactive View
    const modeBuildBtn = document.getElementById('modeBuildBtn');
    const mode360Btn = document.getElementById('mode360Btn');
    const villaBuildMode = document.getElementById('villaBuildMode');
    const villa360Mode = document.getElementById('villa360Mode');

    modeBuildBtn.addEventListener('click', () => {
      villaBuildMode.classList.remove('hidden');
      villa360Mode.classList.add('hidden');
      modeBuildBtn.classList.add('bg-plum', 'text-white', 'shadow-sm');
      modeBuildBtn.classList.remove('text-plum');
      mode360Btn.classList.remove('bg-plum', 'text-white', 'shadow-sm');
      mode360Btn.classList.add('text-plum');
    });

    mode360Btn.addEventListener('click', () => {
      villaBuildMode.classList.add('hidden');
      villa360Mode.classList.remove('hidden');
      mode360Btn.classList.add('bg-plum', 'text-white', 'shadow-sm');
      mode360Btn.classList.remove('text-plum');
      modeBuildBtn.classList.remove('bg-plum', 'text-white', 'shadow-sm');
      modeBuildBtn.classList.add('text-plum');
      if (window.lucide) lucide.createIcons();

    return () => {
      controller.abort();
      if (villaPlayTimer) clearInterval(villaPlayTimer);
      if (orbitSpinTimer) clearInterval(orbitSpinTimer);
    };
};
    });

    // 360° Drag-to-Orbit / Tilt + Lighting + Hotspots
    const orbitContainer = document.getElementById('orbitContainer');
    const orbitCard = document.getElementById('orbitCard');
    const orbitImg = document.getElementById('orbitImg');
    const orbitAngleLabel = document.getElementById('orbitAngleLabel');
    let orbitDragging = false, startX = 0, currentYaw = 0, orbitSpinTimer = null;

    function applyOrbit(yaw) {
      currentYaw = Math.max(-18, Math.min(18, yaw));
      const panX = (currentYaw / 18) * -16;
      orbitCard.style.transform = `rotateY(${currentYaw}deg) translateX(${panX}px) scale(1.04)`;
      const displayDeg = Math.round(((currentYaw + 18) / 36) * 360) % 360;
      orbitAngleLabel.textContent = `${displayDeg}°`;
    }

    orbitContainer.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      orbitDragging = true;
      startX = e.clientX;
      if (orbitSpinTimer) { clearInterval(orbitSpinTimer); orbitSpinTimer = null; }
    });
    window.addEventListener('pointermove', (e) => {
      if (!orbitDragging) return;
      const dx = e.clientX - startX;
      applyOrbit(currentYaw + dx * 0.08);
      startX = e.clientX;
    }, { signal });
    window.addEventListener('pointerup', () => { orbitDragging = false; }, { signal });

    document.getElementById('orbitSpinBtn').addEventListener('click', () => {
      const btn = document.getElementById('orbitSpinBtn');
      if (orbitSpinTimer) {
        clearInterval(orbitSpinTimer);
        orbitSpinTimer = null;
        btn.innerHTML = '<i data-lucide="rotate-cw" class="w-3.5 h-3.5 text-magenta"></i> Auto-Rotate';
      } else {
        let dir = 1;
        btn.innerHTML = '<i data-lucide="pause" class="w-3.5 h-3.5 text-magenta"></i> Stop';
        orbitSpinTimer = setInterval(() => {
          let next = currentYaw + dir * 0.6;
          if (next > 16 || next < -16) dir *= -1;
          applyOrbit(next);
        }, 40);
      }
      if (window.lucide) lucide.createIcons();

    return () => {
      controller.abort();
      if (villaPlayTimer) clearInterval(villaPlayTimer);
      if (orbitSpinTimer) clearInterval(orbitSpinTimer);
    };
};
    });

    const LIGHTING_FILTERS = {
      day: 'brightness(1.08) saturate(1.05) contrast(1.02)',
      golden: 'brightness(1) saturate(1.06)',
      evening: 'brightness(0.76) contrast(1.12) saturate(1.15) hue-rotate(-8deg)'
    };
    document.querySelectorAll('.light-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.light-btn').forEach(b => {
          b.classList.remove('active', 'bg-plum', 'text-white', 'border-plum');
          b.classList.add('bg-white', 'text-plum', 'border-plum/20');
        });
        btn.classList.add('active', 'bg-plum', 'text-white', 'border-plum');
        btn.classList.remove('bg-white', 'text-plum', 'border-plum/20');
        orbitImg.style.filter = LIGHTING_FILTERS[btn.dataset.light] || LIGHTING_FILTERS.golden;
      });
    });

    const HOTSPOTS = {
      balcony: "<strong>1. Glass Balcony &amp; Waterproofing:</strong> Toughened glass railings paired with proper parapet upturns, drainage slope &amp; ponding test (Section G).",
      louvers: "<strong>2. Exterior Louvers &amp; Weather Shield:</strong> Warm facade detailing protected by exterior-grade primer &amp; emulsion coat checks (Section M).",
      frame: "<strong>3. RCC Frame &amp; Cover Blocks:</strong> RMC concrete, cube testing, proper steel spacing &amp; compulsory mechanical vibration in every column/beam (Sections C &amp; D).",
      drainage: "<strong>4. Plinth &amp; Courtyard Slope:</strong> Proper plinth elevation, anti-termite treatment &amp; storm-water drainage slope for Lucknow monsoons (Section B)."
    };
    orbitCard.addEventListener('click', (e) => {
      const dot = e.target.closest('[data-spot]');
      if (!dot) return;
      document.getElementById('hotspotInfo').innerHTML = `
        <div>${HOTSPOTS[dot.dataset.spot]}</div>
        <a href="https://wa.me/917800074443?text=Hello%20ESTARRA%2C%20I%20would%20like%20a%203D%20elevation%20and%20Free%20Site%20Visit%20for%20my%20Lucknow%20plot." target="_blank" rel="noopener" class="font-bold text-magenta hover:underline shrink-0">Request Custom 3D Plan →</a>
      `;
    });

    // ==================== BEFORE / AFTER COMPARISON SLIDERS ====================
    function syncBAWidth(id) {
      const container = document.querySelector(`[data-ba="${id}"]`);
      const beforeImg = document.getElementById(`baBeforeImg${id}`);
      if (container && beforeImg) {
        beforeImg.style.width = container.getBoundingClientRect().width + 'px';
      }
    }
    [1, 2].forEach(id => {
      const input = document.querySelector(`[data-ba-input="${id}"]`);
      const wrap = document.getElementById(`baBefore${id}`);
      const handle = document.getElementById(`baHandle${id}`);
      if (!input || !wrap || !handle) return;
      input.addEventListener('input', (e) => {
        const val = e.target.value;
        wrap.style.width = val + '%';
        handle.style.left = val + '%';
      });
      syncBAWidth(id);
    });
    window.addEventListener('resize', () => [1, 2].forEach(syncBAWidth), { signal });

    // Re-sync slider widths when switching back to Home tab
    const origShowView = showView;
    showView = function(name) {
      origShowView(name);
      if (name === 'home') setTimeout(() => [1, 2].forEach(syncBAWidth), 60);
    };

    // ==================== LIVE CLIENT TRACKER (DEMO PORTAL) ====================
    const DEMO_PLOTS = {
      "EST-FV-104": {
        id: "EST-FV-104",
        title: "Ashok Vihar, Faizullaganj — Residential",
        stageLabel: "Plaster Stage (Ongoing)",
        pct: 68,
        img: "/experience-assets/villa-4.jpg",
        imgNote: "Illustrative Stage Visual (Sample Demo)",
        nextMilestone: "Waterproofing Ponding Test & Electrical Conduiting Check",
        steps: [
          ["Foundation & PCC", "Completed", true],
          ["RCC Structure & Slabs", "Completed", true],
          ["Brickwork & Masonry", "Completed", true],
          ["Concealed MEP Pressure Test", "Completed", true],
          ["Plaster & Level Dots", "In Progress", false],
          ["Waterproofing & Pond Test", "Upcoming", false],
          ["Tiles, Paint & Handover", "Upcoming", false]
        ],
        paymentReminder: {
          plan: "Smart / Elite / Royale Schedule (Table B)",
          mobilization: "15% mobilization advance (recovered 10%/bill from 4th RA bill onward)",
          currentPaid: "75% cumulative due through Plaster stage",
          nextStage: "8% — Before POP, False Ceiling & Wiring (switches/sockets)",
          status: "Reminder Pending · Ready for Measurement Sign-Off"
        },
        logs: [
          ["Curing Log", "Active — 10+ days moisture record logged (Member-wise)"],
          ["Concrete Cube Test", "Sampled & logged for slab pours (Demo status)"],
          ["Rebar & Cover Blocks", "Verified pre-pour per structural drawing"],
          ["Stage Billing / Docs", "Running bill measurements updated (Demo)"]
        ]
      },
      "EST-DB-092": {
        id: "EST-DB-092",
        title: "Dubagga, Lucknow — Residential",
        stageLabel: "Delivered & Handed Over",
        pct: 100,
        img: "/experience-assets/villa-1.jpg",
        imgNote: "Illustrative Concept Visual (Sample Demo)",
        nextMilestone: "Handover Dossier & Snag Closure Completed",
        steps: [
          ["Foundation & PCC", "Completed", true],
          ["RCC Structure & Slabs", "Completed", true],
          ["Brickwork & Masonry", "Completed", true],
          ["Concealed MEP Pressure Test", "Completed", true],
          ["Plaster & Waterproofing", "Completed", true],
          ["Flooring, Doors & Paint", "Completed", true],
          ["50-Pt Audit & Handover", "Completed", true]
        ],
        paymentReminder: {
          plan: "Smart / Elite / Royale Schedule (Table B)",
          mobilization: "15% mobilization advance fully adjusted against running bills",
          currentPaid: "100% cumulative settled through Final Handover",
          nextStage: "Final 2% — Released on completion & final measurement (Cleared)",
          status: "All Stage Payments Settled ✓"
        },
        logs: [
          ["Curing Log", "Complete — Archived in Handover Dossier"],
          ["Concrete Cube Test", "Reports verified & archived (Demo status)"],
          ["Waterproofing Check", "Ponding test completed before tiling"],
          ["Final Snag List", "Closed & signed off at handover"]
        ]
      }
    };

    function renderTracker(rawId) {
      const key = (rawId || '').trim().toUpperCase();
      const dash = document.getElementById('trackerDashboard');
      const data = DEMO_PLOTS[key];
      if (!data) {
        dash.innerHTML = `<div class="bg-white rounded-2xl p-8 text-center border border-plum/10 text-sm text-muted">No demo plot found for "<strong>${key}</strong>". Try <strong>EST-FV-104</strong> (Ongoing) or <strong>EST-DB-092</strong> (Delivered).</div>`;
        return;
      }
      document.querySelectorAll('.plot-chip').forEach(c => {
        const active = c.dataset.plot === key;
        c.classList.toggle('bg-plum', active);
        c.classList.toggle('text-white', active);
        c.classList.toggle('border-plum', active);
        c.classList.toggle('bg-white', !active);
        c.classList.toggle('text-plum', !active);
      });
      dash.innerHTML = `
        <div class="grid lg:grid-cols-12 gap-6">
          <div class="lg:col-span-5 bg-white rounded-2xl overflow-hidden border border-plum/10 shadow-sm">
            <div class="relative aspect-[16/10] bg-cream">
              <img src="${data.img}" alt="${data.title}" class="w-full h-full object-cover" />
              <span class="absolute top-3 left-3 bg-plum text-white text-[10px] font-bold px-2.5 py-1 rounded-full">${data.id}</span>
              <span class="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded">${data.imgNote}</span>
            </div>
            <div class="p-5">
              <h2 class="font-bold text-plum text-lg leading-snug">${data.title}</h2>
              <div class="flex items-center justify-between mt-3 text-xs font-semibold">
                <span class="text-magenta">${data.stageLabel}</span>
                <span class="text-plum">${data.pct}% Complete</span>
              </div>
              <div class="w-full h-2.5 bg-plum/10 rounded-full overflow-hidden mt-1.5">
                <div class="h-full bg-gradient-to-r from-plum to-magenta rounded-full transition-all duration-500" style="width:${data.pct}%"></div>
              </div>
              <div class="mt-4 p-3 rounded-xl bg-cream border border-plum/10 text-xs">
                <span class="text-muted block">Next Milestone</span>
                <strong class="text-plum">${data.nextMilestone}</strong>
              </div>
              <a href="https://wa.me/917800074443?text=${encodeURIComponent('Hello ESTARRA, please share the latest site update for Plot ID: ' + data.id)}" target="_blank" rel="noopener" class="mt-4 w-full inline-flex justify-center items-center gap-2 bg-plum hover:bg-plumDark text-white text-xs font-bold py-2.5 rounded-xl transition">
                <i data-lucide="message-circle" class="w-4 h-4 text-magenta"></i> Message Site Engineer on WhatsApp
              </a>
            </div>
          </div>

          <div class="lg:col-span-7 space-y-5">
            <div class="bg-white rounded-2xl p-5 sm:p-6 border border-plum/10 shadow-sm">
              <h3 class="font-bold text-plum text-base mb-4">Stage-Wise Construction Timeline</h3>
              <div class="space-y-2.5">
                ${data.steps.map(([label, status, done]) => `
                  <div class="flex items-center justify-between gap-3 p-2.5 rounded-xl ${done ? 'bg-emerald-50/70 border border-emerald-200/70' : status === 'In Progress' ? 'bg-magentaLight border border-magenta/30' : 'bg-cream border border-plum/10'} text-xs">
                    <div class="flex items-center gap-2.5">
                      <span class="w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] ${done ? 'bg-emerald-600 text-white' : status === 'In Progress' ? 'bg-magenta text-white' : 'bg-plum/15 text-plum'}">${done ? '✓' : status === 'In Progress' ? '•' : ''}</span>
                      <span class="font-semibold text-plum">${label}</span>
                    </div>
                    <span class="font-bold ${done ? 'text-emerald-700' : status === 'In Progress' ? 'text-magenta' : 'text-muted'}">${status}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="bg-white rounded-2xl p-5 sm:p-6 border border-magenta/30 shadow-sm">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 class="font-bold text-plum text-base inline-flex items-center gap-2">
                  <i data-lucide="bell-ring" class="w-4 h-4 text-magenta"></i> Stage-Wise Payment Reminder &amp; Sign-Off
                </h3>
                <span class="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-magentaLight text-magenta">${data.paymentReminder.status}</span>
              </div>
              <div class="grid sm:grid-cols-2 gap-3 text-xs">
                <div class="p-3 rounded-xl bg-cream border border-plum/10">
                  <div class="text-muted">Schedule Type</div>
                  <div class="font-bold text-plum mt-0.5">${data.paymentReminder.plan}</div>
                </div>
                <div class="p-3 rounded-xl bg-cream border border-plum/10">
                  <div class="text-muted">Cumulative Stage %</div>
                  <div class="font-bold text-plum mt-0.5">${data.paymentReminder.currentPaid}</div>
                </div>
                <div class="p-3 rounded-xl bg-magentaLight/60 border border-magenta/20 sm:col-span-2">
                  <div class="text-magenta font-bold">Next Upcoming Stage Reminder</div>
                  <div class="text-ink font-semibold mt-0.5">${data.paymentReminder.nextStage}</div>
                  <div class="text-[11px] text-muted mt-1">${data.paymentReminder.mobilization}</div>
                </div>
              </div>
              <div class="mt-3 flex flex-wrap items-center justify-between gap-3">
                <span class="text-[11px] text-muted">Payments are adjusted against measured running bills before the next stage starts.</span>
                <a href="https://wa.me/917800074443?text=${encodeURIComponent('Hello ESTARRA, payment stage reminder & measurement sign-off update for Plot ID: ' + data.id + ' | Next: ' + data.paymentReminder.nextStage)}" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 bg-plum hover:bg-plumDark text-white text-xs font-bold px-4 py-2 rounded-xl transition">
                  <i data-lucide="message-circle" class="w-3.5 h-3.5 text-magenta"></i> Send Reminder / Sign-Off
                </a>
              </div>
            </div>

            <div class="bg-white rounded-2xl p-5 sm:p-6 border border-plum/10 shadow-sm">
              <h3 class="font-bold text-plum text-base mb-3">Quality Records &amp; Inspection Logs (Demo)</h3>
              <div class="grid sm:grid-cols-2 gap-3">
                ${data.logs.map(([k, v]) => `
                  <div class="p-3 rounded-xl bg-cream border border-plum/10 text-xs">
                    <div class="font-bold text-plum">${k}</div>
                    <div class="text-muted mt-0.5">${v}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;
      if (window.lucide) lucide.createIcons();

    return () => {
      controller.abort();
      if (villaPlayTimer) clearInterval(villaPlayTimer);
      if (orbitSpinTimer) clearInterval(orbitSpinTimer);
    };
};
    }

    document.getElementById('plotLookupBtn').addEventListener('click', () => {
      renderTracker(document.getElementById('plotIdInput').value);
    });
    document.querySelectorAll('.plot-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById('plotIdInput').value = btn.dataset.plot;
        renderTracker(btn.dataset.plot);
      });
    });
    renderTracker('EST-FV-104');

    // ==================== 6 ENGINEERING AUDIT SERVICES ====================
    const AUDIT_SERVICES = [
      ["map", "Plot Pre-Purchase Technical Check", "Before buying land in Lucknow — inspect level, drainage, soil cues, road width & waterlogging risk."],
      ["search-check", "Independent Site Quality Audit", "Third-party civil engineer inspection of steel, cover blocks, shuttering & RCC work on your running site."],
      ["droplets", "Seepage & Structural Health Audit", "Written diagnosis of dampness, plaster cracks, structural safety & renovation feasibility for older homes."],
      ["file-check-2", "Quotation & BOQ Review", "Spot missing scopes, hidden exclusions & spec mismatches before signing any contractor agreement."],
      ["clipboard-list", "Pre-Handover 50-Point Snag Audit", "Room-by-room check of hollow tiles, slope, earthing, pressure, doors & paint before taking keys."],
      ["folder-lock", "Digital As-Built Home Manual", "Permanent digital record of concealed pipe/wiring maps, paint codes & brand warranties inside Client Tracker."]
    ];
    document.getElementById('auditsGrid').innerHTML = AUDIT_SERVICES.map(([icon, title, desc]) => `
      <div class="p-5 rounded-2xl bg-cream border border-plum/10 flex flex-col justify-between">
        <div>
          <div class="w-9 h-9 rounded-xl bg-white border border-plum/10 text-magenta flex items-center justify-center mb-3">
            <i data-lucide="${icon}" class="w-4 h-4"></i>
          </div>
          <h3 class="font-bold text-plum text-sm leading-snug">${title}</h3>
          <p class="text-xs text-muted mt-1.5 leading-relaxed">${desc}</p>
        </div>
        <a href="https://wa.me/917800074443?text=${encodeURIComponent('Hello ESTARRA, I want to book: ' + title + ' in Lucknow.')}" target="_blank" rel="noopener" class="mt-4 inline-flex items-center gap-1 text-xs font-bold text-magenta hover:underline">
          Book on WhatsApp <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
        </a>
      </div>
    `).join('');

    // ==================== 2-STEP PLOT QUIZ ====================
    let quizLoc = '', quizFloor = '';
    const qStep1 = document.getElementById('quizStep1');
    const qStep2 = document.getElementById('quizStep2');
    const qRes = document.getElementById('quizResult');
    const qBadge = document.getElementById('quizStepBadge');

    document.getElementById('quizLocBtns').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-loc]');
      if (!btn) return;
      quizLoc = btn.dataset.loc;
      qStep1.classList.add('hidden');
      qStep2.classList.remove('hidden');
      qBadge.textContent = 'Step 2 of 2';
    });

    document.getElementById('quizBackBtn').addEventListener('click', () => {
      qStep2.classList.add('hidden');
      qStep1.classList.remove('hidden');
      qBadge.textContent = 'Step 1 of 2';
    });

    document.getElementById('quizFloorBtns').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-floor]');
      if (!btn) return;
      quizFloor = btn.dataset.floor;
      qStep2.classList.add('hidden');
      qRes.classList.remove('hidden');
      qBadge.textContent = 'Complete ✓';
      document.getElementById('quizResultText').textContent = `${quizLoc} · ${quizFloor} — Free Site Visit & Custom Written Estimate eligible.`;
      const msg = `Hello ESTARRA, I completed the 2-Step Plot Quiz.%0ALocation: ${encodeURIComponent(quizLoc)}%0APlan: ${encodeURIComponent(quizFloor)}%0APlease share guidance & Free Site Visit availability.`;
      document.getElementById('quizWaLink').href = `https://wa.me/917800074443?text=${msg}`;
    });

    document.getElementById('quizResetBtn').addEventListener('click', () => {
      quizLoc = ''; quizFloor = '';
      qRes.classList.add('hidden');
      qStep2.classList.add('hidden');
      qStep1.classList.remove('hidden');
      qBadge.textContent = 'Step 1 of 2';
    });

    if (window.lucide) lucide.createIcons();

    return () => {
      controller.abort();
      if (villaPlayTimer) clearInterval(villaPlayTimer);
      if (orbitSpinTimer) clearInterval(orbitSpinTimer);
    };
};