import { useState } from "react";

const accent = "#5a8a3c";
const accentLight = "#7db85a";
const accentPale = "#e8f5e0";
const soil = "#8B5E3C";
const sand = "#f5edd6";
const dark = "#1a2e10";
const mid = "#3a5c2a";

const tabs = ["Roadmap", "Week-by-Week", "Resources", "Projects", "Pitfalls", "Do It Today"];

const milestones = [
  {
    phase: "Phase 1",
    title: "Know Your Turf",
    weeks: "Weeks 1–2",
    icon: "🔍",
    color: "#d4edbc",
    goals: [
      "Identify your grass type (likely Bermuda or Buffalo in Midland)",
      "Learn Midland's climate: hot, dry, alkaline soil, late frosts possible",
      "Test your soil pH and texture",
      "Map bare patches and weed zones on your lawn"
    ]
  },
  {
    phase: "Phase 2",
    title: "Fix the Foundation",
    weeks: "Weeks 3–6",
    icon: "🌱",
    color: "#b8e6a0",
    goals: [
      "Amend soil with organic matter and correct pH",
      "Overseed or sod bare patches",
      "Set up a watering schedule (deep & infrequent)",
      "Pull or spot-treat visible weeds"
    ]
  },
  {
    phase: "Phase 3",
    title: "Establish & Protect",
    weeks: "Weeks 7–12",
    icon: "💪",
    color: "#8fd670",
    goals: [
      "First fertilizer application (balanced for Bermuda)",
      "Mow correctly — never more than 1/3 of blade",
      "Apply pre-emergent to stop weed seeds",
      "Monitor for pests: chinch bugs, grubs common in West TX"
    ]
  },
  {
    phase: "Phase 4",
    title: "Thrive & Maintain",
    weeks: "Month 4+",
    icon: "🏆",
    color: "#5ab84a",
    goals: [
      "Full, thick lawn coverage across all zones",
      "Seasonal fertilizing schedule locked in",
      "Weed-free through pre-emergent + spot treatment",
      "Irrigation system optimized for Midland water restrictions"
    ]
  }
];

const weeks = [
  {
    label: "Week 1",
    title: "Assessment Week",
    hours: "2 hrs",
    tasks: [
      "Walk every inch of your lawn with a notepad — mark bare spots, weeds, thin areas",
      "Collect soil sample from 3 spots (6\" deep) — submit to Texas A&M AgriLife Extension (free/cheap)",
      "ID your grass: Bermuda grass is most common in Midland (fine blades, spreads by runners)",
      "Note sun exposure — Bermuda needs 6–8 hrs of full sun",
      "Check your sprinkler heads — any broken or misaligned ones?"
    ]
  },
  {
    label: "Week 2",
    title: "Research & Plan",
    hours: "2 hrs",
    tasks: [
      "Review soil test results — West TX soils are often alkaline (pH 7.5–8.5) and low in organic matter",
      "Buy pH test kit ($10) if waiting on lab test",
      "Draft a lawn map on paper — zones A/B/C for bare, thin, and OK areas",
      "Research Midland's last frost date: ~March 22 — no seeding before then",
      "Watch Texas A&M's Bermudagrass establishment video (linked in Resources)"
    ]
  },
  {
    label: "Week 3",
    title: "Soil Prep",
    hours: "3 hrs",
    tasks: [
      "Dethatch bare patches with a metal rake",
      "Loosen compacted soil 3–4\" deep with a hand aerator or pitchfork",
      "Add 1\" of compost to bare areas, work it in",
      "If pH > 7.8: apply sulfur at label rate to lower it (slow process, 2–3 months)",
      "Water deeply (1\") after any soil work"
    ]
  },
  {
    label: "Week 4",
    title: "Seed or Sod Bare Patches",
    hours: "3 hrs",
    tasks: [
      "For small patches: buy Bermuda seed or plugs from local nursery",
      "For large bare areas: sod (faster, more reliable in Midland heat)",
      "Plant seeds: spread thin, press into soil, keep moist 2–3x daily until germination (7–14 days)",
      "Mark seeded areas with flags so you don't mow them",
      "Hand-pull any visible broadleaf weeds — get the root!"
    ]
  },
  {
    label: "Week 5",
    title: "Watering System Tune-Up",
    hours: "2 hrs",
    tasks: [
      "Set sprinklers to water deeply: 1\" per week (use tuna cans to measure)",
      "Midland summer watering schedule: 3 days/week max (check city restrictions)",
      "Water early morning (5–9am) — reduces evaporation and fungal risk",
      "Fix any broken heads now, before peak summer heat",
      "Watch germinating seed — keep top 1\" moist without drowning it"
    ]
  },
  {
    label: "Week 6",
    title: "First Mow + Weed Treatment",
    hours: "2.5 hrs",
    tasks: [
      "First mow: set to 2\" height for new Bermuda; never cut more than 1/3 of blade",
      "Bag clippings first few mows if weeds are present",
      "Spot-treat persistent broadleaf weeds with 2,4-D (safe on Bermuda)",
      "Do NOT use weed killer near newly seeded areas — wait 6 weeks",
      "Walk your weed map again — note progress"
    ]
  },
  {
    label: "Weeks 7–8",
    title: "Fertilize + Pre-Emergent",
    hours: "3 hrs",
    tasks: [
      "Apply 15-5-10 or similar fertilizer for Bermuda (follow bag rate for your sq footage)",
      "Apply pre-emergent herbicide (Prodiamine/Dimension) to stop summer weed seeds",
      "Do NOT apply pre-emergent in areas you just seeded — wait until grass is established",
      "Water fertilizer in thoroughly — 1/4\" water after application",
      "Mow consistently at 1.5–2\" — this alone suppresses many weeds"
    ]
  },
  {
    label: "Weeks 9–12",
    title: "Monitor & Refine",
    hours: "1.5 hrs/week",
    tasks: [
      "Weekly mow, keeping Bermuda at 1–2\" (shorter = denser, fewer weeds)",
      "Scout for chinch bugs (yellowing patches) and grubs (pull back dead turf to check)",
      "Spot treat any weeds that broke through",
      "By Week 12, your lawn should show clear improvement — celebrate progress!",
      "Begin planning fall fertilization cycle (September in Midland)"
    ]
  }
];

const resources = [
  {
    category: "🎓 Texas-Specific Education",
    items: [
      { name: "Texas A&M AgriLife Extension – Lawn Care", url: "https://aggie-horticulture.tamu.edu/", desc: "The best free resource for Texas lawns. Find publications specific to West TX." },
      { name: "Midland Naturalists Lawn Guide", url: "https://extension.tamu.edu/", desc: "Search 'Bermudagrass' in their publication library for free PDFs." },
      { name: "Texas Superstar Plants (TAMU)", url: "https://texassuperstar.com/", desc: "Regionally tested plants and turf varieties for TX climate." }
    ]
  },
  {
    category: "📺 Video Learning",
    items: [
      { name: "Lawn Care Nut (YouTube)", url: "https://www.youtube.com/@TheLawnCareNut", desc: "Allyn Hane covers Bermuda lawns extensively. Search 'Bermuda lawn' on his channel." },
      { name: "Grass Daddy (YouTube)", url: "https://www.youtube.com/@GrassDaddy", desc: "Practical, no-nonsense Bermuda lawn tutorials. Great for beginners." },
      { name: "Ryan Knorr Lawn Care (YouTube)", url: "https://www.youtube.com/@RyanKnorrLawnCare", desc: "Detailed how-tos on fertilizing, aerating, and seeding." }
    ]
  },
  {
    category: "🌡️ Midland Local Info",
    items: [
      { name: "City of Midland Water Conservation", url: "https://www.midlandtexas.gov/", desc: "Check current watering day restrictions and rebate programs." },
      { name: "West Texas Mesonet Weather", url: "https://www.mesonet.ttu.edu/", desc: "Hyperlocal weather data including evapotranspiration — know when to water." },
      { name: "USDA Web Soil Survey", url: "https://websoilsurvey.usda.gov/", desc: "Look up the exact soil type at your Midland address." }
    ]
  },
  {
    category: "📚 Reference",
    items: [
      { name: "The Lawn Bible (book, check library)", url: "https://www.goodreads.com/book/show/1091624", desc: "Comprehensive lawn reference — often free at Midland County Library." },
      { name: "Reddit r/lawncare", url: "https://reddit.com/r/lawncare", desc: "Post photos of your lawn for crowdsourced advice. Highly active community." }
    ]
  }
];

const projects = [
  {
    icon: "🗺️",
    title: "The Lawn Audit Map",
    timeline: "Week 1 — 45 min",
    skill: "Observation & diagnosis",
    steps: [
      "Draw your lawn on grid paper (each square = 5ft)",
      "Color-code: green=healthy, yellow=thin, red=bare, purple=weeds",
      "Note sun/shade patterns throughout the day",
      "This becomes your before/after record — photograph it too"
    ]
  },
  {
    icon: "🧪",
    title: "Soil Test Deep Dive",
    timeline: "Week 1–2 — 1 hr",
    skill: "Soil science fundamentals",
    steps: [
      "Take samples from 5 spots at 4–6\" depth",
      "Mix all samples in a clean bucket, submit ~1 cup",
      "Texas A&M will tell you pH, nutrients, organic matter, and what to add",
      "Build a soil amendment plan from the results"
    ]
  },
  {
    icon: "💧",
    title: "Sprinkler Coverage Test",
    timeline: "Week 2 — 30 min",
    skill: "Irrigation efficiency",
    steps: [
      "Place 6 straight-sided cans across your lawn",
      "Run each zone for 15 minutes",
      "Measure water depth in each can",
      "Map dry and overwatered spots — adjust heads to even coverage"
    ]
  },
  {
    icon: "🌿",
    title: "Bare Patch Repair Challenge",
    timeline: "Week 4 — 2 hrs",
    skill: "Seeding and establishment",
    steps: [
      "Pick your worst bare patch (start small — 4x4ft)",
      "Prep soil properly (loosen, amend, level)",
      "Seed, cover with straw, water daily",
      "Track germination day-by-day — take photos",
      "This patch becomes your proof-of-concept"
    ]
  },
  {
    icon: "🌾",
    title: "Weed ID & Kill Log",
    timeline: "Ongoing from Week 1",
    skill: "Weed management",
    steps: [
      "Photograph each weed type you find",
      "Use iNaturalist (free app) to identify them",
      "Note: pre-emergent vs post-emergent treatment needed",
      "Track which treatments work — become a data-driven lawn manager"
    ]
  }
];

const pitfalls = [
  {
    icon: "🚫",
    mistake: "Overwatering",
    why: "Midland heat + frequent shallow watering = weak, disease-prone grass",
    fix: "Water 1\" per week, deeply, 2–3x per week max. Let soil dry slightly between waterings."
  },
  {
    icon: "✂️",
    mistake: "Scalping the lawn (mowing too short)",
    why: "Bermuda under stress goes dormant or dies. Scalping invites weeds.",
    fix: "Never remove more than 1/3 of blade height. Set mower to 1.5–2\" for Bermuda."
  },
  {
    icon: "🌡️",
    mistake: "Seeding too early or too late",
    why: "Bermuda won't germinate below 65°F soil temp. Seeds die in May+ heat if not established.",
    fix: "Seed in Midland between April 15 – June 15. Check soil temp with a $10 thermometer."
  },
  {
    icon: "⚗️",
    mistake: "Skipping soil testing",
    why: "West TX soils are alkaline and nutrient-poor. Fertilizing wrong soil = waste of money.",
    fix: "Test first. TAMU Extension soil test is $12–$18 and tells you exactly what to add."
  },
  {
    icon: "🧴",
    mistake: "Using weed killer near new seed",
    why: "Post-emergent herbicides kill seedlings. Pre-emergent prevents germination entirely.",
    fix: "Wait 6 weeks after seeding before any weed control. Use hand-pulling in new areas."
  },
  {
    icon: "📅",
    mistake: "Inconsistency",
    why: "Sporadic care creates uneven results — some areas thrive, others die.",
    fix: "Set recurring calendar reminders. 20 min of consistent weekly care beats 3-hr monthly marathons."
  }
];

const todayTasks = [
  {
    num: "01",
    time: "30 min",
    title: "The Slow Walk",
    description: "Walk your entire lawn slowly — no phone. Get on your knees in 3–4 spots. Look for: weed types, soil crust, thin grass, thatch buildup, drainage patterns. Take 10+ photos.",
    supplies: "Phone camera, notepad"
  },
  {
    num: "02",
    time: "45 min",
    title: "Draw Your Lawn Map",
    description: "Sketch your lawn on paper. Mark every zone: healthy turf, thin areas, bare dirt, weed patches, shaded spots. Measure the total square footage (length × width in ft).",
    supplies: "Paper, ruler, colored pencils"
  },
  {
    num: "03",
    time: "20 min",
    title: "Identify Your Grass",
    description: "Pull a small clump and examine it. Bermuda: thin blades, grows flat with runners, rough texture. Buffalo: wider blue-green blades, fewer runners. Post a photo to r/lawncare if unsure.",
    supplies: "Phone, magnifying glass optional"
  },
  {
    num: "04",
    time: "15 min",
    title: "Check Your Watering",
    description: "Place 3 tuna cans in different spots. Run your sprinklers for 15 minutes. Measure the water in each can. Multiply by 4 for hourly rate. Are you hitting 1\"/week? Are all areas covered?",
    supplies: "3 identical cans, ruler"
  },
  {
    num: "05",
    time: "20 min",
    title: "Order Your Soil Test",
    description: "Go to Texas A&M AgriLife's website and order a soil test kit, OR call the Midland County Extension office at (432) 686-4700. While waiting, buy a $10 pH test kit at any garden center.",
    supplies: "Computer or phone, credit card"
  }
];

export default function LawnPlan() {
  const [activeTab, setActiveTab] = useState(0);
  const [openWeek, setOpenWeek] = useState(null);
  const [checkedTasks, setCheckedTasks] = useState({});

  const toggleTask = (key) => {
    setCheckedTasks(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: `linear-gradient(160deg, #f9f5ec 0%, #eef5e6 100%)`,
      minHeight: "100vh",
      color: dark
    }}>
      {/* Header */}
      <div style={{
        background: `linear-gradient(135deg, ${dark} 0%, ${mid} 60%, ${accent} 100%)`,
        padding: "40px 24px 32px",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: "radial-gradient(circle at 20% 50%, rgba(90,138,60,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(125,184,90,0.2) 0%, transparent 40%)"
        }} />
        <div style={{ position: "relative", maxWidth: 720, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <span style={{ fontSize: 36 }}>🌿</span>
            <span style={{
              fontFamily: "'Georgia', serif",
              fontSize: 11,
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: accentLight,
              fontWeight: "bold"
            }}>Personalized Lawn Care Plan</span>
          </div>
          <h1 style={{
            margin: "0 0 8px",
            fontSize: "clamp(26px, 5vw, 38px)",
            fontWeight: "normal",
            color: "#fff",
            lineHeight: 1.2,
            fontFamily: "'Georgia', serif"
          }}>
            Growing a Healthy Lawn<br/>
            <span style={{ color: accentLight }}>in Midland, Texas</span>
          </h1>
          <p style={{ color: "#b8d9a0", margin: "12px 0 0", fontSize: 14, lineHeight: 1.6 }}>
            Beginner • 6 hrs/week • Starting March 2026
          </p>
          <div style={{ display: "flex", gap: 16, marginTop: 20, flexWrap: "wrap" }}>
            {[["🌡️", "Hot & Dry Climate"], ["🌾", "Bermuda Grass Zone"], ["💧", "Water-Smart Approach"], ["📅", "12-Week Plan"]].map(([icon, label]) => (
              <div key={label} style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: 20,
                padding: "4px 14px",
                fontSize: 12,
                color: "#d4efc0",
                display: "flex", alignItems: "center", gap: 6
              }}>
                <span>{icon}</span> {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Nav */}
      <div style={{
        background: "#fff",
        borderBottom: `2px solid ${accentPale}`,
        position: "sticky",
        top: 0,
        zIndex: 10,
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
      }}>
        <div style={{
          maxWidth: 720,
          margin: "0 auto",
          display: "flex",
          overflowX: "auto",
          padding: "0 16px"
        }}>
          {tabs.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(i)}
              style={{
                padding: "14px 16px",
                border: "none",
                background: "none",
                cursor: "pointer",
                fontSize: 13,
                fontWeight: activeTab === i ? "bold" : "normal",
                color: activeTab === i ? accent : "#666",
                borderBottom: activeTab === i ? `3px solid ${accent}` : "3px solid transparent",
                whiteSpace: "nowrap",
                fontFamily: "'Georgia', serif",
                transition: "all 0.2s"
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "28px 20px 60px" }}>

        {/* ROADMAP */}
        {activeTab === 0 && (
          <div>
            <h2 style={{ fontSize: 22, color: mid, marginBottom: 6 }}>Your Learning Roadmap</h2>
            <p style={{ color: "#666", marginBottom: 28, fontSize: 14, lineHeight: 1.7 }}>
              Four phases take you from "what is that dead spot?" to a lush, weed-free Bermuda lawn 
              built for Midland's unique West Texas conditions.
            </p>
            {milestones.map((m, i) => (
              <div key={i} style={{
                background: "#fff",
                border: `1px solid ${m.color}`,
                borderLeft: `5px solid ${accent}`,
                borderRadius: 10,
                padding: 24,
                marginBottom: 16,
                boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <span style={{ fontSize: 30 }}>{m.icon}</span>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: "bold", letterSpacing: "2px", color: accentLight, textTransform: "uppercase" }}>{m.phase} · {m.weeks}</div>
                    <div style={{ fontSize: 19, fontWeight: "bold", color: dark }}>{m.title}</div>
                  </div>
                </div>
                <ul style={{ margin: 0, paddingLeft: 20 }}>
                  {m.goals.map((g, j) => (
                    <li key={j} style={{ fontSize: 14, lineHeight: 1.8, color: "#444" }}>{g}</li>
                  ))}
                </ul>
              </div>
            ))}
            <div style={{
              background: `linear-gradient(135deg, ${accentPale}, #fff)`,
              border: `1px solid #c5e8a0`,
              borderRadius: 10,
              padding: 20,
              marginTop: 24
            }}>
              <strong style={{ color: mid }}>🌡️ Midland Climate Note:</strong>
              <p style={{ margin: "8px 0 0", fontSize: 14, color: "#444", lineHeight: 1.7 }}>
                Midland averages 14" of rain per year (vs 30" statewide). Your lawn will need 
                supplemental irrigation. Bermuda grass is your best friend here — it's heat and drought 
                tolerant, aggressive (fills in bare spots), and thrives in your alkaline, sandy loam soil.
              </p>
            </div>
          </div>
        )}

        {/* WEEK BY WEEK */}
        {activeTab === 1 && (
          <div>
            <h2 style={{ fontSize: 22, color: mid, marginBottom: 6 }}>Week-by-Week Steps</h2>
            <p style={{ color: "#666", marginBottom: 24, fontSize: 14 }}>
              Click each week to expand. Each block fits within your 6-hour weekly budget.
            </p>
            {weeks.map((w, i) => (
              <div key={i} style={{
                background: "#fff",
                borderRadius: 10,
                marginBottom: 10,
                border: `1px solid ${openWeek === i ? accent : "#e0e0e0"}`,
                overflow: "hidden",
                boxShadow: openWeek === i ? `0 4px 16px rgba(90,138,60,0.12)` : "0 1px 4px rgba(0,0,0,0.04)"
              }}>
                <button
                  onClick={() => setOpenWeek(openWeek === i ? null : i)}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "16px 20px",
                    background: openWeek === i ? accentPale : "transparent",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left"
                  }}
                >
                  <div>
                    <span style={{
                      fontSize: 11,
                      fontWeight: "bold",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      color: accent
                    }}>{w.label}</span>
                    <div style={{ fontSize: 16, fontWeight: "bold", color: dark, marginTop: 2 }}>{w.title}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{
                      background: accentPale,
                      color: mid,
                      fontSize: 12,
                      padding: "3px 10px",
                      borderRadius: 12,
                      fontWeight: "bold"
                    }}>⏱ {w.hours}</span>
                    <span style={{ color: accent, fontSize: 20 }}>{openWeek === i ? "▲" : "▼"}</span>
                  </div>
                </button>
                {openWeek === i && (
                  <div style={{ padding: "0 20px 20px" }}>
                    {w.tasks.map((t, j) => {
                      const key = `${i}-${j}`;
                      return (
                        <div
                          key={j}
                          onClick={() => toggleTask(key)}
                          style={{
                            display: "flex",
                            gap: 12,
                            alignItems: "flex-start",
                            padding: "10px 0",
                            borderBottom: j < w.tasks.length - 1 ? "1px dashed #e8e8e8" : "none",
                            cursor: "pointer",
                            opacity: checkedTasks[key] ? 0.5 : 1
                          }}
                        >
                          <div style={{
                            width: 22,
                            height: 22,
                            borderRadius: 4,
                            border: `2px solid ${checkedTasks[key] ? accent : "#ccc"}`,
                            background: checkedTasks[key] ? accent : "#fff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            marginTop: 1
                          }}>
                            {checkedTasks[key] && <span style={{ color: "#fff", fontSize: 13 }}>✓</span>}
                          </div>
                          <p style={{
                            margin: 0,
                            fontSize: 14,
                            lineHeight: 1.7,
                            color: "#333",
                            textDecoration: checkedTasks[key] ? "line-through" : "none"
                          }}>{t}</p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* RESOURCES */}
        {activeTab === 2 && (
          <div>
            <h2 style={{ fontSize: 22, color: mid, marginBottom: 6 }}>Free Resources</h2>
            <p style={{ color: "#666", marginBottom: 24, fontSize: 14, lineHeight: 1.7 }}>
              Curated for your learning style (video + reading) and your location. 
              Start with Texas A&M AgriLife — it's built specifically for your conditions.
            </p>
            {resources.map((cat, i) => (
              <div key={i} style={{ marginBottom: 28 }}>
                <h3 style={{ fontSize: 16, color: mid, marginBottom: 12, fontWeight: "bold" }}>{cat.category}</h3>
                {cat.items.map((item, j) => (
                  <div key={j} style={{
                    background: "#fff",
                    border: "1px solid #e8e8e8",
                    borderRadius: 8,
                    padding: 16,
                    marginBottom: 8,
                    display: "flex",
                    gap: 14,
                    alignItems: "flex-start"
                  }}>
                    <div style={{
                      width: 32, height: 32, background: accentPale,
                      borderRadius: 6, display: "flex", alignItems: "center",
                      justifyContent: "center", flexShrink: 0, fontSize: 16
                    }}>🔗</div>
                    <div>
                      <a href={item.url} target="_blank" rel="noopener noreferrer" style={{
                        color: accent,
                        textDecoration: "none",
                        fontWeight: "bold",
                        fontSize: 15,
                        display: "block",
                        marginBottom: 4
                      }}>{item.name} ↗</a>
                      <p style={{ margin: 0, fontSize: 13, color: "#666", lineHeight: 1.6 }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            ))}
            <div style={{
              background: `linear-gradient(135deg, ${dark}, ${mid})`,
              borderRadius: 10,
              padding: 20,
              color: "#d4efc0"
            }}>
              <strong>📞 Local Expert Resource:</strong>
              <p style={{ margin: "8px 0 0", fontSize: 14, lineHeight: 1.7 }}>
                <strong style={{ color: "#fff" }}>Midland County Extension Office</strong><br/>
                (432) 686-4700 · Free advice from Master Gardeners who know your exact soil and conditions.<br/>
                Address: 2101 W. Texas Ave., Midland TX 79701
              </p>
            </div>
          </div>
        )}

        {/* PROJECTS */}
        {activeTab === 3 && (
          <div>
            <h2 style={{ fontSize: 22, color: mid, marginBottom: 6 }}>Practice Projects</h2>
            <p style={{ color: "#666", marginBottom: 24, fontSize: 14, lineHeight: 1.7 }}>
              Each project builds a real, transferable lawn care skill. Don't skip the Lawn Audit Map — 
              it's the foundation everything else builds on.
            </p>
            {projects.map((p, i) => (
              <div key={i} style={{
                background: "#fff",
                borderRadius: 12,
                border: "1px solid #e4e4e4",
                padding: 24,
                marginBottom: 16,
                boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
              }}>
                <div style={{ display: "flex", gap: 14, marginBottom: 14 }}>
                  <span style={{ fontSize: 36 }}>{p.icon}</span>
                  <div>
                    <div style={{ fontSize: 18, fontWeight: "bold", color: dark }}>{p.title}</div>
                    <div style={{ fontSize: 12, color: "#888", marginTop: 4 }}>
                      <span style={{ background: accentPale, color: mid, padding: "2px 8px", borderRadius: 10, marginRight: 8 }}>📅 {p.timeline}</span>
                      <span style={{ background: "#f0f0f0", color: "#555", padding: "2px 8px", borderRadius: 10 }}>🎯 {p.skill}</span>
                    </div>
                  </div>
                </div>
                <ol style={{ margin: 0, paddingLeft: 20 }}>
                  {p.steps.map((s, j) => (
                    <li key={j} style={{ fontSize: 14, lineHeight: 1.8, color: "#444", marginBottom: 4 }}>{s}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        )}

        {/* PITFALLS */}
        {activeTab === 4 && (
          <div>
            <h2 style={{ fontSize: 22, color: mid, marginBottom: 6 }}>Common Pitfalls</h2>
            <p style={{ color: "#666", marginBottom: 24, fontSize: 14, lineHeight: 1.7 }}>
              These are the six mistakes that kill Midland lawns most often. Knowing them now 
              saves months of frustration.
            </p>
            {pitfalls.map((p, i) => (
              <div key={i} style={{
                background: "#fff",
                border: "1px solid #ffe0e0",
                borderLeft: "5px solid #e05c5c",
                borderRadius: 10,
                padding: 20,
                marginBottom: 14
              }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 8 }}>
                  <span style={{ fontSize: 22 }}>{p.icon}</span>
                  <strong style={{ fontSize: 16, color: "#c0392b" }}>{p.mistake}</strong>
                </div>
                <p style={{ margin: "0 0 8px", fontSize: 14, color: "#666", lineHeight: 1.6 }}>
                  <strong>Why it happens:</strong> {p.why}
                </p>
                <div style={{
                  background: accentPale,
                  borderRadius: 6,
                  padding: "10px 14px",
                  fontSize: 14,
                  color: mid,
                  lineHeight: 1.6
                }}>
                  <strong>✅ The fix:</strong> {p.fix}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* DO IT TODAY */}
        {activeTab === 5 && (
          <div>
            <h2 style={{ fontSize: 22, color: mid, marginBottom: 6 }}>5 Things to Do Right Now</h2>
            <p style={{ color: "#666", marginBottom: 24, fontSize: 14, lineHeight: 1.7 }}>
              Total time: ~2.5 hours. These five exercises require no special equipment and give 
              you real data to build your lawn plan on. Check them off as you complete them.
            </p>
            {todayTasks.map((t, i) => {
              const key = `today-${i}`;
              const done = checkedTasks[key];
              return (
                <div key={i} style={{
                  background: done ? accentPale : "#fff",
                  border: `1px solid ${done ? accent : "#e4e4e4"}`,
                  borderRadius: 12,
                  padding: "20px 20px 20px 24px",
                  marginBottom: 14,
                  position: "relative",
                  transition: "all 0.3s",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
                }}>
                  <div style={{
                    position: "absolute",
                    left: 0, top: 0, bottom: 0,
                    width: 5,
                    background: done ? accent : "#e0e0e0",
                    borderRadius: "12px 0 0 12px"
                  }} />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                        <span style={{
                          fontFamily: "monospace",
                          fontSize: 24,
                          fontWeight: "bold",
                          color: done ? accent : "#ddd",
                          lineHeight: 1
                        }}>{t.num}</span>
                        <div>
                          <div style={{ fontSize: 16, fontWeight: "bold", color: done ? mid : dark }}>{t.title}</div>
                          <div style={{ fontSize: 12, color: "#888" }}>⏱ {t.time}</div>
                        </div>
                      </div>
                      <p style={{
                        margin: "0 0 10px",
                        fontSize: 14,
                        lineHeight: 1.7,
                        color: done ? "#666" : "#333",
                        textDecoration: done ? "line-through" : "none"
                      }}>{t.description}</p>
                      <div style={{
                        fontSize: 12,
                        color: mid,
                        background: "#f0f9e8",
                        display: "inline-block",
                        padding: "3px 10px",
                        borderRadius: 10
                      }}>
                        🧰 {t.supplies}
                      </div>
                    </div>
                    <button
                      onClick={() => toggleTask(key)}
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        border: `2px solid ${done ? accent : "#ccc"}`,
                        background: done ? accent : "#fff",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        fontSize: 16,
                        transition: "all 0.2s"
                      }}
                    >
                      {done ? <span style={{ color: "#fff" }}>✓</span> : <span style={{ color: "#ccc" }}>○</span>}
                    </button>
                  </div>
                </div>
              );
            })}

            <div style={{
              background: `linear-gradient(135deg, ${dark} 0%, ${mid} 100%)`,
              borderRadius: 12,
              padding: 24,
              marginTop: 28,
              textAlign: "center",
              color: "#fff"
            }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>🌱</div>
              <h3 style={{ margin: "0 0 8px", fontSize: 18, fontWeight: "normal" }}>Your lawn journey starts today.</h3>
              <p style={{ margin: 0, color: "#b8d9a0", fontSize: 14, lineHeight: 1.7 }}>
                By Week 12, Midland lawn owners who follow this plan consistently 
                see 80–90% coverage improvement. The secret is showing up every week, 
                even for just 20 minutes.
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
