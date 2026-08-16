// Data definition for Texas Mentor Workshop 2026 Presentation and Knowledge Base
const WORKSHOP_DATA = {
  metadata: {
    title: "Texas Mentor Workshop 2026",
    year: "2026",
    hosts: [
      { name: "Pearadox", team: "5414", website: "https://pearadox5414.weebly.com", color: "#22c55e" },
      { name: "Spectrum", team: "3847", website: "https://spectrum3847.org", color: "#38bdf8" },
      { name: "Texas Torque", team: "1477 / 7492", website: "https://texastorque.org", color: "#f97316" }
    ],
    presenters: ["Allen Gregory (3847)", "Andrew (5414)", "Scott (1477/7492)"]
  },

  slides: [
    {
      id: 1,
      type: "title",
      category: "Welcome",
      title: "Texas Mentor Workshop 2026",
      presenters: "Hosted by Pearadox 5414, Spectrum 3847, Texas Torque 1477 & 7492",
      bullets: [
        "Collaborative FRC Mentorship & Technical Strategy",
        "Discussion-based knowledge sharing across Texas robotics teams",
        "Best practices for season planning, team culture, CAD, controls, AI tools, and competition operations"
      ],
      notes: "Welcome to the Texas Mentor Workshop! This collaborative session brings together mentors across Texas to share candid insights, battle-tested workflows, and preparation strategies for upcoming FRC seasons."
    },
    {
      id: 2,
      type: "content",
      category: "Introduction",
      title: "What to Expect from the Workshop",
      bullets: [
        "We'd like this to be more discussion-based and hands-on.",
        "We have slides with talking points to help keep the conversation going through lulls.",
        "These slides are dynamic and actively updated with participant contributions.",
        "Don't be afraid to interject, disagree, interrupt, or express interest in topics not in these slides.",
        "The intent isn't for Allen, Andrew, and Scott to 'lecture' for the duration of the workshop.",
        "A lot of what we share is based on our experiences—evaluate how it fits into your own team's culture and resources.",
        "There are lots of people in the room with expertise in a diverse range of topics. Please share!"
      ],
      notes: "Encourage active participation. Mentoring has no single right answer; every team has different constraints, school environments, and goals."
    },
    {
      id: 3,
      type: "section",
      category: "Planning",
      sectionNumber: "01",
      title: "Time Management & Season Planning",
      notes: "Setting realistic goals, understanding resource trade-offs, and pacing your season."
    },
    {
      id: 4,
      type: "content",
      category: "Planning",
      title: "What Does Sustainable Mean?",
      bullets: [
        "Building awareness in the community:",
        [
          "Documenting and sharing (e.g., Pearadox documents: TIGERS as well as training on what is a TIGER).",
          "You never know what kind of snowball effect it will have.",
          "Figure out your 'wow factors' and make them stick."
        ],
        "Rough S.W.O.T. Analysis: Identify key areas where your 'bus factor' is 1 (if one mentor leaves, does the capability vanish?).",
        "Define what your success is, and make sure others know you are succeeding:",
        [
          "Set achievable goals for your available resources.",
          "Celebrate achieving them loudly.",
          "Focus on 1–2 specific awards, functioning every match, or scoring X game pieces consistently.",
          "Parents being excited to district administrators and principals gets more support than almost anything else."
        ],
        "Network with other teams (like this workshop!) and never hesitate to ask for help."
      ],
      notes: "Sustainability is about institutional resilience, celebrating small wins, and making sure team culture doesn't rely solely on a single individual."
    },
    {
      id: 5,
      type: "tool-matrix",
      category: "Planning",
      title: "The Resource Trade Matrix",
      subtitle: "Credit: Katie Widen / Little Dog Robotics (2020)",
      bullets: [
        "Robotics teams are resource-constrained systems balancing Time, Money, Equipment, Experience, Network, and Knowledge.",
        "When you lack one resource, trade another to bridge the gap:",
        [
          "Need Time + Have Money → Buy COTS components or pre-made assemblies.",
          "Need Money + Have Time → Fabricate custom in-house and apply for grants.",
          "Need Experience + Have Network → Reach out to neighboring teams and mentors for design reviews.",
          "Need Knowledge + Have Time → Research, build prototypes, and iterate early."
        ]
      ],
      notes: "Use the interactive matrix below in the Guide mode to explore trade-offs for your team's specific budget and timeline."
    },
    {
      id: 6,
      type: "tool-pyramid",
      category: "Planning",
      title: "The Powerhouse Pyramid",
      subtitle: "Improving Performance through Resource Prioritization (Steph & Evan Morrison - FRC 4911 / 2910)",
      bullets: [
        "Tiers of Robot Reliability & Strategic Capability:",
        [
          "Foundation: Basic Mobility (Drivetrain reliability is #1).",
          "Tier 1: Basic Scoring (Late 2nd round District/Regional pick).",
          "Tier 2: Basic Autonomous (Early 2nd round / Late 1st round pick).",
          "Tier 3: Intermediate Scoring (D/R Captain or late 1st round pick).",
          "Tier 4: Operational Proficiency (DCMP/CMP early 2nd round pick).",
          "Tier 5: Intermediate Autonomous (D/R High seed or early 1st pick).",
          "Tier 6: Advanced Scoring (D/R Favorite, DCMP/CMP Captain/1st pick).",
          "Tier 7: Advanced Autonomous & Operational Mastery (DCMP Subdivision Favorite).",
          "Peak: Elite Scoring + Elite Autonomous = Powerhouse / Einstein Championship Favorite."
        ],
        "Rule of thumb: Master the bottom layers completely before adding complex mechanisms."
      ],
      notes: "Teams often fail by attempting Elite Scoring mechanisms before achieving rock-solid Basic Mobility and Operational Proficiency."
    },
    {
      id: 7,
      type: "content",
      category: "Planning",
      title: "Goal Setting & Celebrating Wins",
      bullets: [
        "Be sure to celebrate your goals internally and externally.",
        "Align awards with what your team needs:",
        [
          "If you need money → focus on the Sustainability / Entrepreneurship Award.",
          "If you want to be recognizable in the school/community → focus on Imagery & Branding."
        ],
        "Be loud about celebrating wins:",
        [
          "If your robot is only capable of ~8 pre-loaded fuel in auto and 3 cycles in teleop, celebrate in the pits and stands every time you hit that target, regardless of win/loss.",
          "Celebrate with your school district whenever you bring home any banner, trophy, or recognition.",
          "If you set a goal to submit 10 grants and you do, celebrate as a team even before knowing the outcome."
        ]
      ],
      notes: "Culture follows what you celebrate. Celebrating process goals keeps morale high regardless of match schedule RNG."
    },
    {
      id: 8,
      type: "content",
      category: "Planning",
      title: "Game Piece Pre-Orders & Field Logistics",
      bullets: [
        "Pre-order early from AndyMark when available.",
        "Full field game piece set is typically ~$900.",
        "Shipping logistics: Shipping for 3/5 of a field set was ~$35 (watch for batch shipping).",
        "Official Blog Post Details:",
        [
          "Game pieces are manufactured overseas specific to FIRST specs.",
          "Similar generic items might be found on Amazon, but only official AndyMark items have guaranteed durometer, weight, and friction properties.",
          "Kickoff Kit of Parts (KoP) will have basic pieces, but usually below full practice threshold."
        ]
      ],
      notes: "Accurate game piece properties are vital for prototyping roller compressions, flywheel velocities, and intake geometry."
    },
    {
      id: 9,
      type: "content",
      category: "Planning",
      title: "Find Places to Practice (Field Access & Networking)",
      bullets: [
        "Houston and Texas have incredible field access density. Take full advantage of it!",
        "Pearadox (5414) Practice Field:",
        [
          "Open to small groups (robot + drive team + 1 adult required).",
          "Every Sunday starting in February (1:00 PM – 6:00 PM).",
          "Other days doable with advance coordination."
        ],
        "College Park (CP) Robotics (1477 Texas Torque & 7492 Turbo):",
        [
          "Open to small groups any day the teams meet (1 adult required).",
          "Contact Scott Rip to confirm: mr.rip@texastorque.org"
        ]
      ],
      notes: "Driver practice on actual carpet and official field elements is the single highest ROI activity in FRC."
    },
    {
      id: 10,
      type: "content",
      category: "Kickoff",
      title: "Kickoff & Build Season Preparation",
      bullets: [
        "Anything you do before kickoff pays off tenfold during build season:",
        [
          "Plan out your Kickoff Day schedule and agenda.",
          "Audit and stock hardware (screws, bearings, tube nuts, wire, WAGOs).",
          "Organize lab logistics, snacks, and safety protocols.",
          "Honestly assess your team's manufacturing and programming strengths."
        ],
        "Recommended Resources:",
        [
          "Shelby from Team 581's in-depth Kickoff Breakdown Guide.",
          "Shaker Robotics (FRC 2791) Kickoff Question Worksheet (have students mentally evaluate every strategic question)."
        ]
      ],
      notes: "Kickoff day should focus on reading rules and understanding scoring equations, not jumping straight to CAD."
    },
    {
      id: 11,
      type: "content",
      category: "Kickoff",
      title: "Spectrum Kickoff Build Season Tips",
      bullets: [
        "Primary Goal: In the first 11 days of the season, decide on the architecture of the competition robot that gives the best opportunity to win DCMP and Einstein.",
        "The season is a marathon, not a sprint: You don't have to know what your final robot looks like on Day 1.",
        "Finding the right architecture (mechanism layout, packaging, handoffs) is the critical first step to a championship-tier robot."
      ],
      notes: "Spectrum 3847 11-day rule: Lock in 2D sketches and spatial volume bounding boxes by Day 11."
    },
    {
      id: 12,
      type: "content",
      category: "Kickoff",
      title: "Build Season Schedules & Communication",
      bullets: [
        "Weekly Recaps & Retrospectives with students and mentors.",
        "Regular build logs, photos, and parent email updates (e.g. Spectrum Build Blog on ChiefDelphi).",
        "Your overall schedule must be tailored to your school access, budget, and mentor availability."
      ],
      notes: "Public build blogs force clarity in design reasoning and help the entire FRC community."
    },
    {
      id: 13,
      type: "section",
      category: "Culture",
      sectionNumber: "02",
      title: "Team Culture & Mentor/Student Balance",
      notes: "Building an empowering team dynamic, retaining mentors, and student leadership structures."
    },
    {
      id: 14,
      type: "content",
      category: "Culture",
      title: "Mentor / Student Work Balance & Team Longevity",
      bullets: [
        "Every team is different: Ask 100 mentors and you will hear 100 opinions on the 'ideal' balance.",
        "A single team's dynamic can change from year to year or month to month depending on student maturity.",
        "Andrew's Philosophy: 'I put in a consistent high effort; depending on team needs, it flexes between admin, culture, CAD, machining, and logistics.'",
        "A team is unlikely to survive without dedicated mentors:",
        [
          "36.8% of FRC teams fold before Year 4 (Kaplan-Meier survival analysis).",
          "Causes: Rookie grants expire, founding students graduate, and FRC logistics are intensely demanding.",
          "Mentors provide the multi-year throughline to retain institutional knowledge."
        ]
      ],
      notes: "Mentors are essential partners in FIRST, not passive observers. Engaged mentorship ensures safety and sustainability."
    },
    {
      id: 15,
      type: "content",
      category: "Culture",
      title: "Engaging Your Students & Role Structures",
      bullets: [
        "Make sure students understand the 'why' behind tasks, not just the 'what'.",
        "Find the balance: Know when to be a safety net vs when to step in with direct technical instruction.",
        "Culture maxim: 'You get what you celebrate.' Make conscious space in meetings for praise.",
        "Pearadox Pods & Role System:",
        [
          "Helps prevent bystander effect ('not my job' or 'someone else is better at this').",
          "Helps students see how their specific subsystem or task connects to overall team success."
        ]
      ],
      notes: "Smaller pods with dedicated mentors give quiet students an active voice."
    },
    {
      id: 16,
      type: "content",
      category: "Culture",
      title: "Mentor Roles & Training Systems",
      bullets: [
        "FIRST LMS Training Portal: training.firstinspires.org (Mentor Ready modules).",
        "Empowerment Goal: Students work independently while actively seeking and valuing mentor input.",
        "School faculty are often overworked and underpaid:",
        [
          "Parent and mentor volunteer corps handle logistics (meals, travel, field construction, grant reviews).",
          "Initial investment to organize parent support yields years of sustained operational relief."
        ]
      ],
      notes: "Mentors provide guardrails so students can design and fail safely with quick recovery."
    },
    {
      id: 17,
      type: "section",
      category: "Design",
      sectionNumber: "03",
      title: "Brainstorming & Prototyping",
      notes: "Rapid physical prototypes, game understanding, and avoiding design decision traps."
    },
    {
      id: 18,
      type: "content",
      category: "Design",
      title: "Prototyping Principles & Decision Points",
      bullets: [
        "Goal of Every Prototype: Increase understanding of the game piece or robot geometry. Document results quantitatively.",
        "Understand the Game:",
        [
          "Read and dissect the rulebook all week.",
          "Analyze field drawings, official CAD models, and Field Tour videos.",
          "Predict match dynamics at different competition tiers (Quals vs DCMP vs Einstein).",
          "Read build blogs, Ri3D (Robot in 3 Days), and Everybot designs."
        ],
        "Decision Points:",
        [
          "What specific empirical data do you need to confirm design assumptions?",
          "When is a prototype 'good enough' that you know it can be refined into a world-class mechanism over 7+ weeks?"
        ],
        "Things We NEVER Do:",
        [
          "VOTE on robot designs — voting is a popularity contest, not an engineering decision.",
          "Weighted Decision Matrices — easily rigged and mathematically arbitrary.",
          "Decide on final design architecture too early without empirical prototyping data."
        ]
      ],
      notes: "Prototyping answers physics questions: compression, roller speed, handoff clearance, center of gravity."
    },
    {
      id: 19,
      type: "section",
      category: "CAD",
      sectionNumber: "04",
      title: "CAD & Onshape Workflow",
      notes: "Cloud CAD best practices, top-down design, and community libraries."
    },
    {
      id: 20,
      type: "content",
      category: "CAD",
      title: "Why Onshape for FRC Teams",
      bullets: [
        "Zero-install cloud platform: Runs smoothly on Chromebooks and school laptops.",
        "Real-time Google Docs-style collaboration: Multiple mentors and students working in the same document simultaneously.",
        "Time-saving Community Featurescripts (FRCDesignLib, OriginCube, Tube Converter, TPU Belt Generator, Bend Radius Guide).",
        "MKCAD Parts Library: Standard COTS motors, gearboxes, electronics, bearings, and wheels with accurate mass and center of gravity.",
        "Keeping Onshape Snappy:",
        [
          "Use Onshape Classroom for permission management and master document ownership.",
          "Split robot subsystems into separate linked documents (Top-Down Design).",
          "Check WebGL GPU settings at cad.onshape.com/check."
        ]
      ],
      notes: "Onshape has revolutionized FRC design by democratizing CAD access for students without gaming rigs."
    },
    {
      id: 21,
      type: "content",
      category: "CAD",
      title: "Calculators & Mechanical Sizing (Reca.lc)",
      bullets: [
        "Reca.lc is the gold standard suite of FRC engineering calculators:",
        [
          "Belt / Gear / Chain center-to-center distance calculator with standard COTS sizing.",
          "Linear motion & elevator kinematics (spool diameters, motor reduction, travel time).",
          "Arm & pivot mechanism torque / holding current calculations.",
          "Flywheel shooter spin-up times and surface speed ratios."
        ],
        "Every Reca.lc calculation generates a unique shareable URL—attach these URLs to CAD document tabs and design reviews for complete documentation."
      ],
      notes: "Always calculate motor current draw and stall conditions before purchasing gearboxes."
    },
    {
      id: 22,
      type: "section",
      category: "Strategy",
      sectionNumber: "05",
      title: "Competition Organization & Strategy",
      notes: "Drive team selection, scouting systems, picklist meetings, and data-driven match play."
    },
    {
      id: 23,
      type: "content",
      category: "Strategy",
      title: "Drive Team Selection & Dynamics",
      bullets: [
        "Selection Process:",
        [
          "Spectrum: Student nominations (including self-nomination) with coaches making final selections.",
          "Pearadox: Fall training meetings, drive practice drills, and communication games (Keep Talking and Nobody Explodes, Overcooked).",
          "References: Team 254 Driver Selection Document & Team 111 Drive Team Guide."
        ],
        "Adult on the Drive Team (Coach / Technician):",
        [
          "Both Spectrum and Pearadox advocate having an adult on the drive team.",
          "Adult absorbs external pressure, takes the blame for strategic missteps, and remains a level-headed anchor in high-stress playoff matches."
        ]
      ],
      notes: "Drive team skill accounts for more match wins than incremental mechanical optimizations."
    },
    {
      id: 24,
      type: "content",
      category: "Strategy",
      title: "Scouting Systems (Paper vs Digital)",
      bullets: [
        "Paper Scouting (SPAM Poor Man's Scouting System):",
        [
          "Printed sheets transcribed into spreadsheets; useful for collecting spatial drawings and defense notes without hardware dependencies."
        ],
        "Digital Scouting (QR Scout FRC 2713):",
        [
          "Paperless, web-based, completely offline-compatible.",
          "Encodes match data into 2D QR codes scanned directly into a master CSV database without event Wi-Fi.",
          "Affordable Amazon Fire tablets purchased on sale provide all-day battery life."
        ],
        "Strategy & Analytics Tools: The Blue Alliance (TBA), Statbotics.io (EPA ratings), and Sykes Event Simulator."
      ],
      notes: "Never rely on venue Wi-Fi or cellular networks for competition scouting sync."
    },
    {
      id: 25,
      type: "content",
      category: "Strategy",
      title: "3847's Picklist Meeting Workflow",
      bullets: [
        "Proven Playoff Selection Framework (Adapted from FRC 148):",
        [
          "Step 1: Story Time — Share notable observations, robot breakdowns, and driver demeanor from match play.",
          "Step 2: Pick Tier Names — Fun, memorable nicknames for each capability tier.",
          "Step 3: Discuss Our Situation — Are we a top seed picking partners, or playing from midfield looking to upset higher alliances?",
          "Step 4: Discuss Top Teams — Analyze the top 2–3 alliances forming at the event.",
          "Step 5: Define 3rd Robot Profile — Target specific complementary skills (climb consistency, fast feeding, shutdown defense).",
          "Step 6: Rank Teams — Tier at least 24 to 26 teams deep so you are never caught unprepared at alliance selection."
        ]
      ],
      notes: "Rank down to team 26 to ensure complete coverage for backup robots and unexpected declines."
    },
    {
      id: 26,
      type: "section",
      category: "Operations",
      sectionNumber: "06",
      title: "Team Operations, Grants & Summer Camps",
      notes: "Financial sustainability, grant tracking, summer camp revenue, and volunteer management."
    },
    {
      id: 27,
      type: "content",
      category: "Operations",
      title: "Grant Writing & Financial Systems",
      bullets: [
        "Involving Students & Mentors in Grants:",
        [
          "Accept that some years mentors will write grants, while other years students lead.",
          "Maintain a centralized Grant Tracking Database (Submission links, deadlines, award amounts, status).",
          "Treat grant applications like college essays: Build a reusable repository of answers and impact statistics."
        ],
        "Pearadox Summer Day Camps ($20,000+ Annual Revenue):",
        [
          "Run 3-day and 1-day camps using LEGO SPIKE Prime / Sphero kits.",
          "High school students lead instruction; mentors provide supervision.",
          "Use Zeffy to avoid ticket processing fees.",
          "Pricing benchmark: ~$10–$15 per student per hour."
        ]
      ],
      notes: "Day camps provide high revenue while serving as the primary recruitment pipeline for future team members."
    },
    {
      id: 28,
      type: "content",
      category: "Awards",
      title: "Judged Awards, Impact & WFFA",
      bullets: [
        "Judged Awards & Impact Award:",
        [
          "Equip all pit crew students with a concise team cheat sheet so shy students can answer judge questions confidently.",
          "Maintain at least one dedicated spokesperson in the pit at all times.",
          "Track community outreach hours and event metrics year-round."
        ],
        "FIRST Leadership Award (FLA / Dean's List):",
        [
          "Always nominate 2 sophomores or juniors—nomination confers official Semi-finalist status.",
          "Conduct mock interviews with students to practice articulating personal impact and wow factors."
        ],
        "Woodie Flowers Finalist Award (WFFA):",
        [
          "Inform the nominee mentor in advance so students can interview them for accurate details.",
          "Focus essay on emotional impact and personal growth in students' own authentic voices."
        ]
      ],
      notes: "Judges appreciate authentic student voices and measurable community impact over rehearsed scripts."
    },
    {
      id: 29,
      type: "section",
      category: "AI Tools",
      sectionNumber: "07",
      title: "AI Tools & Modern Web Development",
      notes: "Building custom team software with AI coding assistants, CLAUDE.md context, and quality rubrics."
    },
    {
      id: 30,
      type: "content",
      category: "AI Tools",
      title: "What Pearadox Built with AI Coding Agents",
      bullets: [
        "One Mentor + AI Coding Agents over a single summer built:",
        [
          "Student / Parent / Mentor Registration Portal (replaced messy Google Forms).",
          "Live Grants Tracker (replaced scattered Slack threads).",
          "Parts Fabrication & CNC Tracker (replaced manual spreadsheets).",
          "Attendance Kiosk Web App (modernized local Django/SQLite server).",
          "Outreach Impact Archive for Impact Award evidence."
        ],
        "Standard Architecture Stack: Next.js + Supabase (PostgreSQL) + Vercel with single sign-on (SSO) across applications."
      ],
      notes: "AI agents allow small robotics teams to deploy enterprise-grade custom web tools in days."
    },
    {
      id: 31,
      type: "content",
      category: "AI Tools",
      title: "Writing Context Down & Agent Guardrails",
      bullets: [
        "Treat the AI like a highly capable volunteer who shows up with zero memory every session.",
        "The CLAUDE.md / Agent Rules File:",
        [
          "Project overview, architecture diagrams, deploy procedures, and known gotchas.",
          "Standing instruction: Whenever code is modified, update the documentation in the same task."
        ],
        "Essential Guardrails:",
        [
          "Human controls releases; AI performs the labor.",
          "Never commit or push directly to production branches without explicit user instruction.",
          "Strictly zero student PII in logs, prompts, or AI memory files.",
          "Automated Git pre-commit hooks running type checks and unit test suites."
        ]
      ],
      notes: "Documentation is the AI agent's long-term memory and creates permanent team institutional knowledge."
    },
    {
      id: 32,
      type: "content",
      category: "AI Tools",
      title: "Verifying Reality & The Quality Rubric",
      bullets: [
        "AI code fails confidently—build rigorous verification into your development cycle:",
        [
          "Security: 30% (Authentication, Supabase RLS policies, secrets protection).",
          "Error Handling: 20% (Edge cases, network dropouts, retry logic).",
          "Functionality: 20% ('It works' is only a fifth of 'it ships').",
          "Testing: 15% (Unit tests for table ownership and cookies).",
          "Code Quality: 15% (Maintainability and clarity)."
        ],
        "Run cheap feasibility probes early: Verify school firewalls and network restrictions (e.g. *.vercel.app blocking) before writing full applications."
      ],
      notes: "A working prototype on a home network may fail completely on a school district firewall."
    },
    {
      id: 33,
      type: "content",
      category: "AI Tools",
      title: "Real-World AI Coding Pitfalls to Avoid",
      bullets: [
        "Silent Data Truncation: Database APIs (e.g., Supabase 1000-row limit) truncate without warning—always test boundary limits.",
        "Silent Deploy Failures: Free tier hosting may reject unverified git commit authors silently.",
        "Doc Drift: Ephemeral status markers rot quickly; write durable architectural facts in docs.",
        "Stale Training Data: AIs generate deprecated framework patterns unless instructed to read official docs first.",
        "Secrets Sprawl: Store API keys in local `.env` files and strictly exclude them from git tracking."
      ],
      notes: "Boundary testing prevents silent corruption in production database tables."
    },
    {
      id: 34,
      type: "section",
      category: "Controls",
      sectionNumber: "08",
      title: "2026/2027 Control Systems & Changes",
      notes: "SystemCore, 5 CAN bus architecture, DIY controllers, and FTC/FRC hardware unification."
    },
    {
      id: 35,
      type: "content",
      category: "Controls",
      title: "SystemCore Architecture & 5 CAN Buses",
      bullets: [
        "SystemCore is the next-generation robot controller scheduled for FRC:",
        [
          "5 independent CAN buses for increased bandwidth and fault isolation.",
          "Bus 2 has a dedicated SPI bus → Ideal for high-bandwidth drivetrain swerve modules.",
          "Bus 0 + 1 share an SPI; Bus 3 + 4 share an SPI.",
          "Isolate out-of-frame mechanisms or energy chain wiring onto separate CAN buses to prevent total robot disconnect if a wire is nicked."
        ],
        "Vivid Radio Best Practices: Power directly from the PDH or via a dedicated POE injector cable."
      ],
      notes: "Isolating CAN buses prevents a single damaged wire on an intake or elevator from disabling your drivetrain."
    },
    {
      id: 36,
      type: "content",
      category: "Controls",
      title: "DIY SystemCore & FTC-FRC Unification",
      bullets: [
        "DIY SystemCore for Early Learning (ChiefDelphi / Team 177 & 429 Bobcat Robotics):",
        [
          "Built on Raspberry Pi 5 (4GB) with Waveshare CAN HAT.",
          "Allows off-season programming and simulation practice before official hardware arrives."
        ],
        "FTC <-> FRC Hardware Unification:",
        [
          "MotionCore controller with 18V power tool battery.",
          "Standardized A301 brushless motors and unified Driver Station software across both programs."
        ]
      ],
      notes: "Shared architectures will allow students and mentors to transfer skills seamlessly between FTC and FRC."
    },
    {
      id: 37,
      type: "section",
      category: "Electrical",
      sectionNumber: "09",
      title: "Electrical, Batteries & Hardware Basics",
      notes: "NordLock washers, Battery Beak testing, WAGO inline lever nuts, and wiring reliability."
    },
    {
      id: 38,
      type: "content",
      category: "Electrical",
      title: "Battery Best Practices & Maintenance",
      bullets: [
        "Use quality batteries less than 3 years old (MK Battery / Genesis / Duracell).",
        "Battery Terminal Connection Rules:",
        [
          "Use cap screws, NordLock vibration-proof washers, and locknuts.",
          "Torque tightly—the terminal lug must not wiggle or rotate under any force.",
          "Discard standard split washers (they fail under FRC impact loads).",
          "Use 1/4-28 locknuts and NordLocks on the 120A main breaker."
        ],
        "Testing with the Battery Beak: Record Internal Resistance (Rint) and reject any battery above 0.018 Ohms for competition matches."
      ],
      notes: "Loose battery terminals are the #1 cause of brownouts and mid-match radio resets in FRC."
    },
    {
      id: 39,
      type: "content",
      category: "Electrical",
      title: "Lever Nuts & Wiring Reliability",
      bullets: [
        "WAGO 221 Inline Lever Nuts for FRC:",
        [
          "Standardize low-current and motor power wiring on genuine WAGO lever nuts.",
          "Strip wire to the exact specified gauge length marked on the connector housing.",
          "Use 3D printed wire organizers and channels for clean strain relief."
        ],
        "General Principle: 'If you think a wire or connection can fail, it will fail in Finals 3.' Perform tug tests on every single crimp and connection."
      ],
      notes: "Standardizing wire gauges, colors, and fasteners dramatically speeds up pit repairs between matches."
    }
  ],

  resources: [
    {
      category: "Design & CAD",
      items: [
        { name: "Onshape for FRC", url: "https://onshape4frc.com", desc: "Tutorials, parts libraries, and learning pathways for FRC teams." },
        { name: "FRCDesign.org", url: "https://frcdesign.org", desc: "Comprehensive design curriculum, KrayonCAD, and top-down design guides." },
        { name: "Reca.lc Calculators", url: "https://reca.lc", desc: "Kinematics, C2C belt/gear, arm, flywheel, and ratio calculations with URL sharing." },
        { name: "Spectrum CAD Collection", url: "https://cadcollection.spectrum3847.org", desc: "Extensive searchable directory of competitive FRC CAD models." },
        { name: "MKCAD Parts Library", url: "https://onshape4frc.com/mkcad", desc: "Standardized COTS parts with accurate weights and center of gravity." },
        { name: "Instructables: Build Fast FRC", url: "https://www.instructables.com/How-to-Build-your-Everything-Really-Really-Fast/", desc: "Fast and budget-friendly prototyping techniques." }
      ]
    },
    {
      category: "Strategy & Scouting",
      items: [
        { name: "QRScout (FRC 2713)", url: "https://github.com/frc2713/QRScout", desc: "Offline digital scouting app encoding match stats into scannable QR codes." },
        { name: "Statbotics.io", url: "https://statbotics.io", desc: "Comprehensive EPA (Expected Points Added) analytics and event projections." },
        { name: "The Blue Alliance", url: "https://www.thebluealliance.com", desc: "Historical match data, rankings, video archives, and API insights." },
        { name: "Team 254 Driver Selection", url: "https://www.team254.com/documents/driverselection/", desc: "The Cheesy Poofs' structured driver selection handbook and scoring criteria." },
        { name: "Spectrum Scouting Sheet", url: "https://spectrum3847.org", desc: "Public match scouting sheets and alliance selection matrices." }
      ]
    },
    {
      category: "Control Systems & AI",
      items: [
        { name: "ChiefDelphi DIY SystemCore", url: "https://www.chiefdelphi.com/t/diy-systemcore-for-early-learning/520408/103?u=ahartnet", desc: "DIY SystemCore implementation on Raspberry Pi 5 for 2026/2027 prep." },
        { name: "Bobcat Robotics 2026/2027 Build Thread", url: "https://www.chiefdelphi.com/t/team-177-429-bobcat-robotics-program-2026-2027-build-thread/522511/16?u=ahartnet", desc: "Early testing and hardware notes on next-generation controls." },
        { name: "4414 AI Mentor Presentation", url: "https://www.youtube.com/live/6IibKxvrXrc?is=7GEmvjy0m28OocDI", desc: "High Tide mentor keynote on building software with AI agents." },
        { name: "FIRST Training Portal (LMS)", url: "https://training.firstinspires.org/", desc: "Official Mentor Ready and Volunteer training certifications." },
        { name: "WPILib Documentation", url: "https://docs.wpilib.org", desc: "Official control system and robotics programming documentation." }
      ]
    },
    {
      category: "Hardware, Electrical & Tools",
      items: [
        { name: "Zebracorns Battery Guide (FRC 900)", url: "https://team900.org/blog/ZebraBatteryGuide/", desc: "The definitive guide to SLA battery chemistry, charging, and maintenance." },
        { name: "Spectrum 3847 Battery Video", url: "https://youtube.com/@Spectrum3847", desc: "Best practices for NordLock washers, torque specs, and cabling." },
        { name: "Prototype Motor Controller from Drill", url: "https://www.chiefdelphi.com/t/prototype-motor-controller-from-cordless-drill/412445", desc: "Convert cordless drill switches into portable prototyping test rigs." },
        { name: "PearLogger Attendance Tracker", url: "https://github.com/Pearadox/PearLogger2", desc: "Raspberry Pi attendance kiosk developed by Pearadox 5414." }
      ]
    }
  ]
};
