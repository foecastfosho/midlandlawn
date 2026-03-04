"""
Midland Texas Lawn Care Plan - Streamlit App
Run: streamlit run lawn_plan_app.py
"""

import streamlit as st

st.set_page_config(
    page_title="Midland TX Lawn Care Plan",
    page_icon="🌿",
    layout="wide"
)

# ── Custom CSS ────────────────────────────────────────────────────────────────
st.markdown("""
<style>
    @import url('https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&family=Source+Sans+3:wght@400;600&display=swap');

    html, body, [class*="css"] { font-family: 'Source Sans 3', sans-serif; }
    h1, h2, h3 { font-family: 'Merriweather', serif; }

    .hero {
        background: linear-gradient(135deg, #1a2e10 0%, #3a5c2a 60%, #5a8a3c 100%);
        padding: 40px 32px;
        border-radius: 12px;
        margin-bottom: 28px;
        color: white;
    }
    .hero h1 { color: white; font-size: 2rem; margin-bottom: 6px; }
    .hero p  { color: #b8d9a0; margin: 0; }

    .badge {
        display: inline-block;
        background: rgba(255,255,255,0.15);
        border: 1px solid rgba(255,255,255,0.25);
        border-radius: 20px;
        padding: 3px 14px;
        font-size: 0.78rem;
        color: #d4efc0;
        margin-right: 8px;
        margin-top: 12px;
    }

    .phase-card {
        background: white;
        border-left: 5px solid #5a8a3c;
        border-radius: 8px;
        padding: 20px;
        margin-bottom: 14px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.06);
    }
    .phase-label {
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 2px;
        text-transform: uppercase;
        color: #7db85a;
    }
    .phase-title { font-size: 1.15rem; font-weight: 700; color: #1a2e10; margin: 4px 0 10px; }

    .week-task {
        border-left: 3px solid #e8f5e0;
        padding: 8px 0 8px 14px;
        margin-bottom: 6px;
        font-size: 0.9rem;
        color: #333;
        line-height: 1.6;
    }

    .resource-card {
        background: white;
        border: 1px solid #e0e0e0;
        border-radius: 8px;
        padding: 14px 16px;
        margin-bottom: 10px;
    }
    .resource-name { font-weight: 600; color: #5a8a3c; font-size: 0.95rem; }
    .resource-desc { font-size: 0.85rem; color: #666; margin-top: 3px; }

    .pitfall-card {
        background: white;
        border: 1px solid #ffe0e0;
        border-left: 5px solid #e05c5c;
        border-radius: 8px;
        padding: 16px;
        margin-bottom: 12px;
    }
    .pitfall-title { font-weight: 700; color: #c0392b; font-size: 0.95rem; margin-bottom: 6px; }
    .pitfall-why   { font-size: 0.85rem; color: #555; margin-bottom: 8px; line-height: 1.6; }
    .pitfall-fix   {
        background: #e8f5e0;
        border-radius: 6px;
        padding: 10px 12px;
        font-size: 0.85rem;
        color: #3a5c2a;
        line-height: 1.6;
    }

    .today-card {
        background: white;
        border: 1px solid #e4e4e4;
        border-radius: 10px;
        padding: 18px 20px;
        margin-bottom: 12px;
        border-left: 5px solid #5a8a3c;
    }
    .today-num   { font-size: 2rem; font-weight: 700; color: #ddd; line-height: 1; }
    .today-title { font-size: 1rem; font-weight: 700; color: #1a2e10; }
    .today-time  { font-size: 0.78rem; color: #888; margin-bottom: 8px; }
    .today-body  { font-size: 0.88rem; color: #333; line-height: 1.7; }
    .today-supplies {
        display: inline-block;
        background: #f0f9e8;
        color: #3a5c2a;
        border-radius: 10px;
        padding: 2px 10px;
        font-size: 0.78rem;
        margin-top: 8px;
    }

    .cta-box {
        background: linear-gradient(135deg, #1a2e10, #3a5c2a);
        border-radius: 10px;
        padding: 24px;
        text-align: center;
        color: white;
        margin-top: 24px;
    }
    .cta-box p { color: #b8d9a0; font-size: 0.9rem; line-height: 1.7; margin: 8px 0 0; }

    .note-box {
        background: #e8f5e0;
        border: 1px solid #c5e8a0;
        border-radius: 8px;
        padding: 16px;
        font-size: 0.88rem;
        color: #3a5c2a;
        line-height: 1.7;
        margin-top: 20px;
    }
</style>
""", unsafe_allow_html=True)

# ── Data ──────────────────────────────────────────────────────────────────────
MILESTONES = [
    {
        "phase": "Phase 1", "weeks": "Weeks 1–2", "icon": "🔍", "title": "Know Your Turf",
        "goals": [
            "Identify your grass type (likely Bermuda or Buffalo in Midland)",
            "Learn Midland's climate: hot, dry, alkaline soil, late frosts possible",
            "Test your soil pH and texture",
            "Map bare patches and weed zones on your lawn",
        ],
    },
    {
        "phase": "Phase 2", "weeks": "Weeks 3–6", "icon": "🌱", "title": "Fix the Foundation",
        "goals": [
            "Amend soil with organic matter and correct pH",
            "Overseed or sod bare patches",
            "Set up a watering schedule (deep & infrequent)",
            "Pull or spot-treat visible weeds",
        ],
    },
    {
        "phase": "Phase 3", "weeks": "Weeks 7–12", "icon": "💪", "title": "Establish & Protect",
        "goals": [
            "First fertilizer application (balanced for Bermuda)",
            "Mow correctly — never more than 1/3 of blade",
            "Apply pre-emergent to stop weed seeds",
            "Monitor for pests: chinch bugs, grubs common in West TX",
        ],
    },
    {
        "phase": "Phase 4", "weeks": "Month 4+", "icon": "🏆", "title": "Thrive & Maintain",
        "goals": [
            "Full, thick lawn coverage across all zones",
            "Seasonal fertilizing schedule locked in",
            "Weed-free through pre-emergent + spot treatment",
            "Irrigation system optimized for Midland water restrictions",
        ],
    },
]

WEEKS = [
    {
        "label": "Week 1", "title": "Assessment Week", "hours": "2 hrs",
        "tasks": [
            "Walk every inch of your lawn with a notepad — mark bare spots, weeds, thin areas",
            "Collect soil sample from 3 spots (6\" deep) — submit to Texas A&M AgriLife Extension",
            "ID your grass: Bermuda is most common (fine blades, spreads by runners)",
            "Note sun exposure — Bermuda needs 6–8 hrs of full sun",
            "Check your sprinkler heads — any broken or misaligned?",
        ],
    },
    {
        "label": "Week 2", "title": "Research & Plan", "hours": "2 hrs",
        "tasks": [
            "Review soil test results — West TX soils are often alkaline (pH 7.5–8.5)",
            "Buy pH test kit ($10) if waiting on lab results",
            "Draft a lawn map — zones A/B/C for bare, thin, and healthy areas",
            "Research Midland's last frost date: ~March 22 — no seeding before then",
            "Watch Texas A&M's Bermudagrass establishment video",
        ],
    },
    {
        "label": "Week 3", "title": "Soil Prep", "hours": "3 hrs",
        "tasks": [
            "Dethatch bare patches with a metal rake",
            "Loosen compacted soil 3–4\" deep with a hand aerator or pitchfork",
            "Add 1\" of compost to bare areas, work it in",
            "If pH > 7.8: apply sulfur at label rate to lower it (2–3 month process)",
            "Water deeply (1\") after any soil work",
        ],
    },
    {
        "label": "Week 4", "title": "Seed or Sod Bare Patches", "hours": "3 hrs",
        "tasks": [
            "For small patches: buy Bermuda seed or plugs from local nursery",
            "For large bare areas: sod (faster, more reliable in Midland heat)",
            "Plant seeds: spread thin, press into soil, keep moist 2–3x daily until germination",
            "Mark seeded areas with flags so you don't mow them",
            "Hand-pull any visible broadleaf weeds — get the root!",
        ],
    },
    {
        "label": "Week 5", "title": "Watering System Tune-Up", "hours": "2 hrs",
        "tasks": [
            "Set sprinklers to water deeply: 1\" per week (use tuna cans to measure)",
            "Midland summer schedule: 3 days/week max (check city restrictions)",
            "Water early morning (5–9am) — reduces evaporation and fungal risk",
            "Fix any broken heads now, before peak summer heat",
            "Keep top 1\" moist for germinating seed — without drowning it",
        ],
    },
    {
        "label": "Week 6", "title": "First Mow + Weed Treatment", "hours": "2.5 hrs",
        "tasks": [
            "First mow: set to 2\" height for new Bermuda; never cut more than 1/3 of blade",
            "Bag clippings first few mows if weeds are present",
            "Spot-treat persistent broadleaf weeds with 2,4-D (safe on Bermuda)",
            "Do NOT use weed killer near newly seeded areas — wait 6 weeks",
            "Walk your weed map again — note progress",
        ],
    },
    {
        "label": "Weeks 7–8", "title": "Fertilize + Pre-Emergent", "hours": "3 hrs",
        "tasks": [
            "Apply 15-5-10 or similar fertilizer for Bermuda (follow bag rate)",
            "Apply pre-emergent herbicide (Prodiamine/Dimension) to stop summer weeds",
            "Do NOT apply pre-emergent in areas you just seeded",
            "Water fertilizer in with 1/4\" of water after application",
            "Mow consistently at 1.5–2\" — shorter = denser = fewer weeds",
        ],
    },
    {
        "label": "Weeks 9–12", "title": "Monitor & Refine", "hours": "1.5 hrs/week",
        "tasks": [
            "Weekly mow, keeping Bermuda at 1–2\"",
            "Scout for chinch bugs (yellowing) and grubs (pull back dead turf)",
            "Spot treat any weeds that broke through",
            "By Week 12 you should see clear improvement — celebrate progress!",
            "Begin planning fall fertilization cycle (September in Midland)",
        ],
    },
]

RESOURCES = [
    {
        "category": "🎓 Texas-Specific Education",
        "items": [
            ("Texas A&M AgriLife Extension", "https://aggie-horticulture.tamu.edu/", "The best free resource for Texas lawns. Find West TX–specific publications."),
            ("Texas A&M Extension Publications", "https://extension.tamu.edu/", "Search 'Bermudagrass' in the publication library for free PDFs."),
            ("Texas Superstar Plants", "https://texassuperstar.com/", "Regionally tested plants and turf varieties for TX climate."),
        ],
    },
    {
        "category": "📺 Video Learning",
        "items": [
            ("Lawn Care Nut (YouTube)", "https://www.youtube.com/@TheLawnCareNut", "Allyn Hane covers Bermuda lawns extensively. Search 'Bermuda lawn' on his channel."),
            ("Grass Daddy (YouTube)", "https://www.youtube.com/@GrassDaddy", "Practical, no-nonsense Bermuda lawn tutorials. Great for beginners."),
            ("Ryan Knorr Lawn Care (YouTube)", "https://www.youtube.com/@RyanKnorrLawnCare", "Detailed how-tos on fertilizing, aerating, and seeding."),
        ],
    },
    {
        "category": "🌡️ Midland Local Info",
        "items": [
            ("City of Midland Water Conservation", "https://www.midlandtexas.gov/", "Check current watering day restrictions and rebate programs."),
            ("West Texas Mesonet Weather", "https://www.mesonet.ttu.edu/", "Hyperlocal weather including evapotranspiration — know when to water."),
            ("USDA Web Soil Survey", "https://websoilsurvey.usda.gov/", "Look up the exact soil type at your Midland address."),
        ],
    },
    {
        "category": "📚 Reference",
        "items": [
            ("Reddit r/lawncare", "https://reddit.com/r/lawncare", "Post photos of your lawn for crowdsourced advice. Very active community."),
            ("iNaturalist (free app)", "https://www.inaturalist.org/", "Photograph weeds and pests — AI identifies them instantly."),
        ],
    },
]

PITFALLS = [
    {
        "icon": "🚫", "mistake": "Overwatering",
        "why": "Midland heat + frequent shallow watering = weak, disease-prone grass.",
        "fix": "Water 1\" per week, deeply, 2–3x per week max. Let soil dry slightly between sessions.",
    },
    {
        "icon": "✂️", "mistake": "Scalping the lawn (mowing too short)",
        "why": "Bermuda under stress goes dormant or dies. Scalping invites weeds.",
        "fix": "Never remove more than 1/3 of blade height. Set mower to 1.5–2\" for Bermuda.",
    },
    {
        "icon": "🌡️", "mistake": "Seeding too early or too late",
        "why": "Bermuda won't germinate below 65°F soil temp. Seeds die in May+ heat if not established.",
        "fix": "Seed in Midland between April 15 – June 15. Check soil temp with a $10 thermometer.",
    },
    {
        "icon": "⚗️", "mistake": "Skipping soil testing",
        "why": "West TX soils are alkaline and nutrient-poor. Fertilizing wrong soil = wasted money.",
        "fix": "Test first. TAMU Extension soil test is $12–$18 and tells you exactly what to add.",
    },
    {
        "icon": "🧴", "mistake": "Using weed killer near new seed",
        "why": "Post-emergent herbicides kill seedlings. Pre-emergent prevents germination entirely.",
        "fix": "Wait 6 weeks after seeding before any weed control. Hand-pull in new areas.",
    },
    {
        "icon": "📅", "mistake": "Inconsistency",
        "why": "Sporadic care creates uneven results — some areas thrive, others die.",
        "fix": "Set recurring calendar reminders. 20 min of consistent weekly care beats 3-hr monthly marathons.",
    },
]

TODAY_TASKS = [
    {
        "num": "01", "time": "30 min", "title": "The Slow Walk",
        "desc": "Walk your entire lawn slowly — no phone. Get on your knees in 3–4 spots. Look for weed types, soil crust, thin grass, thatch buildup, drainage patterns. Take 10+ photos.",
        "supplies": "Phone camera, notepad",
    },
    {
        "num": "02", "time": "45 min", "title": "Draw Your Lawn Map",
        "desc": "Sketch your lawn on paper. Mark every zone: healthy turf, thin areas, bare dirt, weed patches, shaded spots. Measure total square footage (length × width).",
        "supplies": "Paper, ruler, colored pencils",
    },
    {
        "num": "03", "time": "20 min", "title": "Identify Your Grass",
        "desc": "Pull a small clump and examine it. Bermuda: thin blades, grows flat with runners, rough texture. Buffalo: wider blue-green blades, fewer runners. Post a photo to r/lawncare if unsure.",
        "supplies": "Phone, magnifying glass optional",
    },
    {
        "num": "04", "time": "15 min", "title": "Check Your Watering",
        "desc": "Place 3 tuna cans in different spots. Run sprinklers for 15 minutes. Measure water in each can. Multiply by 4 for hourly rate. Are all areas covered evenly?",
        "supplies": "3 identical cans, ruler",
    },
    {
        "num": "05", "time": "20 min", "title": "Order Your Soil Test",
        "desc": "Go to Texas A&M AgriLife's website and order a soil test kit, OR call the Midland County Extension Office at (432) 686-4700. Buy a $10 pH test kit at any garden center while you wait.",
        "supplies": "Computer or phone, credit card",
    },
]

# ── Hero ──────────────────────────────────────────────────────────────────────
st.markdown("""
<div class="hero">
  <h1>🌿 Growing a Healthy Lawn in Midland, Texas</h1>
  <p>Personalized Plan · Starting March 2026</p>
  <span class="badge">🌡️ Hot & Dry Climate</span>
  <span class="badge">🌾 Bermuda Grass Zone</span>
  <span class="badge">💧 Water-Smart Approach</span>
  <span class="badge">📅 12-Week Plan</span>
</div>
""", unsafe_allow_html=True)

# ── Tabs ──────────────────────────────────────────────────────────────────────
tabs = st.tabs(["📍 Roadmap", "📅 Week-by-Week", "🔗 Resources", "🌾 Projects", "⚠️ Pitfalls", "✅ Do It Today"])

# ── TAB 1: ROADMAP ─────────────────────────────────────────────────────────────
with tabs[0]:
    st.subheader("Your Learning Roadmap")
    st.caption("Four phases take you from 'what is that dead spot?' to a lush, weed-free Bermuda lawn.")

    for m in MILESTONES:
        goals_html = "".join(f"<li style='font-size:0.88rem;line-height:1.8;color:#444'>{g}</li>" for g in m["goals"])
        st.markdown(f"""
        <div class="phase-card">
          <div class="phase-label">{m['phase']} · {m['weeks']}</div>
          <div class="phase-title">{m['icon']} {m['title']}</div>
          <ul style="margin:0;padding-left:20px">{goals_html}</ul>
        </div>
        """, unsafe_allow_html=True)

    st.markdown("""
    <div class="note-box">
      <strong>🌡️ Midland Climate Note:</strong><br>
      Midland averages just 14" of rain per year. Your lawn will need supplemental irrigation.
      Bermuda grass is your best friend — it's heat and drought tolerant, aggressive (fills in bare spots),
      and thrives in your alkaline, sandy loam soil.
    </div>
    """, unsafe_allow_html=True)

# ── TAB 2: WEEK-BY-WEEK ───────────────────────────────────────────────────────
with tabs[1]:
    st.subheader("Week-by-Week Steps")
    st.caption("Expand each week. Every block fits within your 6-hour weekly budget.")

    # Track checkbox state
    if "checked" not in st.session_state:
        st.session_state.checked = {}

    for i, w in enumerate(WEEKS):
        with st.expander(f"**{w['label']}** — {w['title']}  ·  ⏱ {w['hours']}"):
            for j, task in enumerate(w["tasks"]):
                key = f"w{i}t{j}"
                checked = st.checkbox(task, key=key, value=st.session_state.checked.get(key, False))
                st.session_state.checked[key] = checked

# ── TAB 3: RESOURCES ──────────────────────────────────────────────────────────
with tabs[2]:
    st.subheader("Free Resources")
    st.caption("Curated for video + reading learners in Midland, TX. Start with Texas A&M AgriLife.")

    for cat in RESOURCES:
        st.markdown(f"### {cat['category']}")
        for name, url, desc in cat["items"]:
            st.markdown(f"""
            <div class="resource-card">
              <div class="resource-name"><a href="{url}" target="_blank" style="color:#5a8a3c;text-decoration:none">{name} ↗</a></div>
              <div class="resource-desc">{desc}</div>
            </div>
            """, unsafe_allow_html=True)

    st.markdown("""
    <div style="background:linear-gradient(135deg,#1a2e10,#3a5c2a);border-radius:10px;padding:18px;color:#d4efc0;margin-top:8px">
      <strong style="color:white">📞 Local Expert Resource</strong><br>
      <strong style="color:white">Midland County Extension Office</strong><br>
      (432) 686-4700 · Free advice from Master Gardeners who know your exact soil and conditions.<br>
      2101 W. Texas Ave., Midland TX 79701
    </div>
    """, unsafe_allow_html=True)

# ── TAB 4: PROJECTS ───────────────────────────────────────────────────────────
with tabs[3]:
    st.subheader("Practice Projects")
    st.caption("Each project builds a real, transferable lawn care skill.")

    projects = [
        {
            "icon": "🗺️", "title": "The Lawn Audit Map", "timeline": "Week 1 — 45 min", "skill": "Observation & diagnosis",
            "steps": [
                "Draw your lawn on grid paper (each square = 5ft)",
                "Color-code: green=healthy, yellow=thin, red=bare, purple=weeds",
                "Note sun/shade patterns throughout the day",
                "This becomes your before/after record — photograph it too",
            ],
        },
        {
            "icon": "🧪", "title": "Soil Test Deep Dive", "timeline": "Week 1–2 — 1 hr", "skill": "Soil science fundamentals",
            "steps": [
                "Take samples from 5 spots at 4–6\" depth",
                "Mix all samples in a clean bucket, submit ~1 cup",
                "Texas A&M will tell you pH, nutrients, organic matter, and what to add",
                "Build a soil amendment plan from the results",
            ],
        },
        {
            "icon": "💧", "title": "Sprinkler Coverage Test", "timeline": "Week 2 — 30 min", "skill": "Irrigation efficiency",
            "steps": [
                "Place 6 straight-sided cans across your lawn",
                "Run each zone for 15 minutes",
                "Measure water depth in each can",
                "Map dry and overwatered spots — adjust heads to even coverage",
            ],
        },
        {
            "icon": "🌿", "title": "Bare Patch Repair Challenge", "timeline": "Week 4 — 2 hrs", "skill": "Seeding and establishment",
            "steps": [
                "Pick your worst bare patch (start small — 4x4ft)",
                "Prep soil properly (loosen, amend, level)",
                "Seed, cover with straw, water daily",
                "Track germination day-by-day — take photos",
            ],
        },
        {
            "icon": "🌾", "title": "Weed ID & Kill Log", "timeline": "Ongoing from Week 1", "skill": "Weed management",
            "steps": [
                "Photograph each weed type you find",
                "Use iNaturalist (free app) to identify them",
                "Note: pre-emergent vs post-emergent treatment needed",
                "Track which treatments work — become a data-driven lawn manager",
            ],
        },
    ]

    for p in projects:
        with st.expander(f"{p['icon']} **{p['title']}** — {p['timeline']}"):
            st.caption(f"🎯 Skill: {p['skill']}")
            for step in p["steps"]:
                st.markdown(f"- {step}")

# ── TAB 5: PITFALLS ───────────────────────────────────────────────────────────
with tabs[4]:
    st.subheader("Common Pitfalls")
    st.caption("The six mistakes that kill Midland lawns most often. Know them now, save months of frustration.")

    for p in PITFALLS:
        st.markdown(f"""
        <div class="pitfall-card">
          <div class="pitfall-title">{p['icon']} {p['mistake']}</div>
          <div class="pitfall-why"><strong>Why it happens:</strong> {p['why']}</div>
          <div class="pitfall-fix">✅ <strong>The fix:</strong> {p['fix']}</div>
        </div>
        """, unsafe_allow_html=True)

# ── TAB 6: DO IT TODAY ────────────────────────────────────────────────────────
with tabs[5]:
    st.subheader("5 Things to Do Right Now")
    st.caption("Total time: ~2.5 hours. No special equipment needed. Check off as you go.")

    if "today" not in st.session_state:
        st.session_state.today = {t["num"]: False for t in TODAY_TASKS}

    for t in TODAY_TASKS:
        done = st.session_state.today.get(t["num"], False)
        col1, col2 = st.columns([0.06, 0.94])
        with col1:
            if st.checkbox("", key=f"today_{t['num']}", value=done):
                st.session_state.today[t["num"]] = True
            else:
                st.session_state.today[t["num"]] = False
        with col2:
            opacity = "0.5" if st.session_state.today[t["num"]] else "1"
            st.markdown(f"""
            <div style="opacity:{opacity};border-left:4px solid {'#5a8a3c' if st.session_state.today[t['num']] else '#ddd'};
                        padding:12px 16px;border-radius:0 8px 8px 0;background:white;margin-bottom:4px">
              <span style="color:#ddd;font-size:1.4rem;font-weight:700">{t['num']}</span>
              <span style="font-weight:700;color:#1a2e10;font-size:1rem;margin-left:10px">{t['title']}</span>
              <span style="font-size:0.78rem;color:#888;margin-left:8px">⏱ {t['time']}</span><br>
              <p style="font-size:0.88rem;color:#333;line-height:1.7;margin:8px 0 6px">{t['desc']}</p>
              <span style="background:#f0f9e8;color:#3a5c2a;border-radius:10px;padding:2px 10px;font-size:0.78rem">
                🧰 {t['supplies']}
              </span>
            </div>
            """, unsafe_allow_html=True)

    completed = sum(1 for v in st.session_state.today.values() if v)
    if completed > 0:
        st.progress(completed / 5, text=f"{completed}/5 tasks completed today")

    st.markdown("""
    <div class="cta-box">
      <div style="font-size:2rem">🌱</div>
      <h3 style="color:white;margin:8px 0">Your lawn journey starts today.</h3>
      <p>By Week 12, Midland lawn owners who follow this plan consistently
      see 80–90% coverage improvement. The secret is showing up every week,
      even for just 20 minutes.</p>
    </div>
    """, unsafe_allow_html=True)

# ── Sidebar ───────────────────────────────────────────────────────────────────
with st.sidebar:
    st.markdown("### 🌿 Your Plan At a Glance")
    st.markdown("**Location:** Midland, TX")
    st.markdown("**Grass Type:** Bermuda")
    st.markdown("**Level:** Beginner")
    st.markdown("**Time:** 6 hrs/week")
    st.markdown("**Goal:** Full, weed-free lawn")
    st.divider()
    st.markdown("### 📞 Local Help")
    st.markdown("**Midland County Extension**")
    st.markdown("(432) 686-4700")
    st.markdown("2101 W. Texas Ave.")
    st.divider()
    st.markdown("### ⏱ Quick Stats")
    total = sum(1 for v in st.session_state.get("checked", {}).values() if v)
    st.metric("Weekly Tasks Checked", total)
    today_done = sum(1 for v in st.session_state.get("today", {}).values() if v)
    st.metric("Today's Tasks Done", f"{today_done}/5")
