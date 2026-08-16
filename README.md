# 2026 Texas Mentor Workshop 🤖

Official web guide and interactive presentation system for the **Texas Mentor Workshop 2026**, presented by **Pearadox (FRC #5414)**, **Spectrum (FRC #3847)**, and **Texas Torque (FRC #1477 & #7492 Turbo)**.

🔗 **Live Website**: [https://allengregoryiv.github.io/2026-TX-MentorWorkshop/](https://allengregoryiv.github.io/2026-TX-MentorWorkshop/)

---

## 🌟 Workshop Overview & Topics

This site converts the workshop presentation into an interactive web application and searchable mentor guide covering:

1. **Time Management & Season Planning**
   - Sustainable team building and identifying "Bus Factor = 1" risks
   - The Little Dog Robotics Resource Trade Matrix
   - The Powerhouse Pyramid (Resource Prioritization by FRC 4911/2910)
   - Goal setting, award strategies, and Houston/Texas practice field density

2. **Team Culture & Mentor/Student Dynamic**
   - Team longevity: Analyzing why 36.8% of FRC teams fail before Year 4
   - Pod structures and role distribution
   - FIRST LMS "Mentor Ready" training paths

3. **Brainstorming, Prototyping & Decision Points**
   - Rapid physical prototyping workflows
   - Game analysis and empirical trade-off matrices
   - Anti-patterns: Why teams should NEVER vote on design solutions or use arbitrary weighted matrices

4. **CAD & Onshape Best Practices**
   - Top-down robot architecture & subsystem document splitting
   - Community Featurescripts (OriginCube, Tube Converter, TPU Belt Generator)
   - Reca.lc mechanism sizing and shareable calculation URLs

5. **Competition Organization & Match Strategy**
   - Driver and drive team selection frameworks (Spectrum & Pearadox methods)
   - SPAM Paper Scouting vs. QR Scout (FRC 2713) digital offline scouting
   - The 6-step Picklist Meeting workflow (adapted from FRC 148)

6. **Team Operations, Grants & Summer Camps**
   - Reusable grant application repositories & live status tracking
   - PEARADOX summer day camp model generating $20,000+ annually
   - Specific parent volunteer asks and background check guidelines

7. **AI Tools & Modern Web Development**
   - Custom team software built with AI coding agents (Application portal, Attendance kiosk, Grants tracker, Parts tracker)
   - Writing context down: Structuring `CLAUDE.md` and repository rule files
   - Agent guardrails, automated git hooks, and the 5-part software quality rubric
   - Real-world pitfalls: Silent data truncation, deploy failure modes, and secrets isolation

8. **2026/2027 Control Systems & Changes**
   - SystemCore architecture: 5 independent CAN buses & dedicated SPI allocations
   - DIY SystemCore builds on Raspberry Pi 5
   - FTC <-> FRC hardware unification (MotionCore, 18V batteries, A301 motors)

9. **Electrical Reliability & Battery Management**
   - NordLock washer torque rules & cap screw fastening
   - Internal resistance (Rint) monitoring with Battery Beaks
   - Standardizing on WAGO 221 inline lever nuts

---

## 🛠️ Tech Stack & Features

- **Pure Modern Web**: Semantic HTML5, CSS3 with custom properties, and modular Vanilla JavaScript.
- **Presentation Mode**: Full keyboard navigation (`Left`/`Right` arrows, `Space`, `F` for fullscreen, `G` for slide grid).
- **Searchable Handbook Mode**: Instant keyword filtering across all topics and mentor notes.
- **Interactive Tools**:
  - Little Dog Robotics Resource Trade Matrix
  - Powerhouse Pyramid Explorer
  - SystemCore 5 CAN-Bus Planner
  - AI Software Quality Rubric
- **Dark / Light Theme**: Automatic preference detection with manual toggle persisted in `localStorage`.
- **Print / PDF Friendly**: Custom `@media print` stylesheets for exporting clean handouts.

---

## 🚀 Local Development

No build step required! Simply open `index.html` in any modern web browser or run a lightweight local web server:

```bash
# Using Python
python -m http.server 8080

# Using Node / npx
npx serve .
```

---

## 👥 Presenters & Hosts

- **Allen Gregory IV** — FRC Team 3847 Spectrum
- **Andrew** — FRC Team 5414 Pearadox
- **Scott Rip** — FRC Teams 1477 Texas Torque & 7492 Turbo
