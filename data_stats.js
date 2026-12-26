// DATA ANALYTICS UNIVERSE v8 — Deduplicated & Cross-Verified Course Module: Module 5: Statistics, Probability & Visualization Rules
// Synthesized from 234 study screenshots (0 duplicates, Dual-Language + SVGs)
window.CELESTIA_COURSES = window.CELESTIA_COURSES || {};
window.CELESTIA_COURSES["stats"] = {
  "id": "stats",
  "title": "Module 5: Statistics, Probability & Visualization Rules",
  "short": "Stats & Viz",
  "icon": "📐",
  "accent": "#06b6d4",
  "phaseDays": "Core Foundation",
  "calmNote": "Statistics ka naam sun kar maths ka darr mat lao! Data Analytics mein sirf 6 simple concepts (Average, Median, Spread, Correlation, Bell Curve, Sampling Bias) aane se aap 90% interviews aaraam se crack kar logi.",
  "topics": [
    {
      "id": "st_found",
      "title": "What is Data Analytics? Analysis Loop & Data Types",
      "level": "Absolute Zero",
      "timeMins": 8,
      "hinglish": "Raw Data (jaise '450, 320') ka koi matlab nahi jab tak use context na mile ('Delhi orders +20% this week' = Information → Insight → Action!). Har analyst ka 6-step loop hota hai: Question → Collect → Clean → Explore → Visualize → Decide. Data 2 tarah ka hota hai: Quantitative (Numbers: Sales, Age) aur Qualitative (Categories: City, Gender).",
      "english": "Data Analytics transforms raw unorganized facts into defensible business decisions through a repeatable loop (Question → Collect → Clean → Explore → Model/Summarize → Visualize → Decide). Datasets split into Structured (tables) vs Unstructured (text/images), and Quantitative (discrete/continuous metrics) vs Qualitative (nominal/ordinal categories).",
      "indianCase": "Swiggy order log ('42 min, Koramangala, Rain') raw data hai; 'Baarish mein delivery +15 min slow hoti hai, extra riders deploy karo' actionable insight hai.",
      "syntax": "Golden Equation:\nRaw Data ➔ Clean Info ➔ Business Insight ➔ ₹ Action!\n/* Hamesha business question se start karo, dataset se nahi */",
      "ioTable": [
        [
          "Data Type",
          "Sub-Type",
          "Indian Example"
        ],
        [
          "Quantitative",
          "Discrete (Count)",
          "Number of orders (1, 2, 3)"
        ],
        [
          "Quantitative",
          "Continuous (Measure)",
          "Bill ₹452.50, Delivery 24.5 mins"
        ],
        [
          "Qualitative",
          "Nominal / Ordinal",
          "City (Delhi) / Rating (1–5 Stars)"
        ]
      ],
      "microWin": "Kisi bhi project ko start karne se pehle 1 paper par likho: 'Is analysis se manager ka kaun sa decision aasaan hoga?'",
      "interviewQ": "Q: Data, Information aur Insight mein kya farq hai? — Ans: Data raw numbers hai ('80, 90'); Information context hai ('Sales 90L hui'); Insight reason + action hai ('UPI cashback se sales +12% badhi, is campaign ko scale karo').",
      "svg": ""
    },
    {
      "id": "st_desc",
      "title": "Descriptive Stats: Mean, Median, Mode, Std Dev & Correlation",
      "level": "Core",
      "timeMins": 12,
      "hinglish": "**Mean** normal average hai par 1 extreme outlier use bigaad deta hai (jaise 9 students ki salary ₹5L aur 1 CEO ki ₹5Cr → Mean galat lagega, par **Median** bilkul sahi beech ki value dega!). **Standard Deviation (σ)** batata hai ki numbers average se kitne faile hue hain. **Correlation (r: -1 se +1)** do cheezon ka rishta dikhata hai — par yaad rakho: *Correlation ≠ Causation!*",
      "english": "Central tendency (Mean, Median, Mode) summarizes typical values, while dispersion (Range, Variance, Standard Deviation) measures spread and consistency. Pearson Correlation (r from -1 to +1) quantifies linear relationships between two numeric variables—but analysts must never confuse correlation with causation.",
      "indianCase": "Garmi mein Ice-Cream sales aur AC sales dono ek saath badhte hain (High Correlation +0.9), par Ice-Cream khane se AC nahi bikta — dono ka asli kaaran Garmi (temperature) hai!",
      "syntax": "# Python / Excel Quick Commands:\nMean:   =AVERAGE(A:A)  | df['sal'].mean()\nMedian: =MEDIAN(A:A)   | df['sal'].median()\nStdDev: =STDEV.S(A:A)  | df['sal'].std()\nCorr:   =CORREL(A:A,B:B)| df['ad'].corr(df['sales'])",
      "ioTable": [
        [
          "Correlation (r)",
          "Meaning",
          "Example"
        ],
        [
          "+0.7 to +1.0",
          "Strong Positive",
          "Ad Spend ↑ → Sales ↑"
        ],
        [
          "0.0",
          "No linear link",
          "Shoe size vs Salary"
        ],
        [
          "-0.7 to -1.0",
          "Strong Negative",
          "Price ↑ → Demand ↓"
        ]
      ],
      "microWin": "Jab bhi koi 'Average' bole, hamesha poochho: 'Median kya hai? Koi outlier toh nahi?' — yeh asli senior analyst ki pehchaan hai!",
      "interviewQ": "Q: Salary ya House Price ke liye Mean ki jagah Median kyun use karte hain? — Ans: Kyunki salary/price right-skewed hote hain aur kuch extreme high values Mean ko artificially upar kheench leti hain.",
      "svg": ""
    },
    {
      "id": "st_prob",
      "title": "Distributions, 68-95-99.7 Rule, Population vs Sample & Sampling Bias",
      "level": "Job-Ready",
      "timeMins": 12,
      "hinglish": "Poori country ke sabhi log = **Population**; unme se chune hue 1,000 log = **Sample**. Normal Bell Curve mein **68%** data ±1σ mein, **95%** ±2σ mein, aur **99.7%** ±3σ mein hota hai — uske bahar jo hai woh **Outlier** hai! Agar aap sirf Metro cities ka survey karke poora India judge karoge toh use **Sampling Bias** kehte hain.",
      "english": "Inferential analytics estimates Population parameters (μ, σ) from representative Samples (x̄, s). The Empirical Rule (68-95-99.7%) flags anomalies beyond ±3σ in Normal distributions, while Binomial models Yes/No conversion counts and Poisson models events per hour. Preventing Sampling Bias ensures surveys and A/B tests reflect reality.",
      "indianCase": "UPI fraud detection mein agar customer ka normal spend ₹500–₹2,000 hai aur achanak ₹85,000 (>3σ outlier) transaction ho, toh system turant alert bhejta hai.",
      "syntax": "Z-Score (Outlier Check) = (Value - Mean) / StdDev\n/* Agar |Z-Score| > 3 hai ➔ Strong Outlier! */\nNormal = Bell Curve | Binomial = Yes/No trials | Poisson = Calls/Orders per hour",
      "ioTable": [
        [
          "Distribution",
          "Kab Dikhta Hai",
          "Indian Example"
        ],
        [
          "Normal (Bell)",
          "Continuous symmetric data",
          "Student exam marks, Heights"
        ],
        [
          "Binomial",
          "Fixed trials, Yes/No",
          "100 emails mein kitne clicks?"
        ],
        [
          "Poisson",
          "Rare events in fixed time",
          "Support calls per hour"
        ]
      ],
      "microWin": "A/B Test tip: Hamesha random aur barabar size ke samples compare karein taaki sampling bias result na bigaade.",
      "interviewQ": "Q: Sampling Bias kya hota hai? — Ans: Jab aapka sample poori population ko fairly represent nahi karta (e.g., sirf active app users se feedback lena aur churned users ko ignore karna).",
      "svg": "<svg viewBox=\"0 0 640 220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;border-radius:12px;background:#fdfaf3;border:2px solid #d6cbb8;\">\n  <rect x=\"0\" y=\"0\" width=\"22\" height=\"220\" fill=\"#1e293b\"/>\n  <circle cx=\"11\" cy=\"24\" r=\"5\" fill=\"#f8fafc\"/><circle cx=\"11\" cy=\"64\" r=\"5\" fill=\"#f8fafc\"/><circle cx=\"11\" cy=\"104\" r=\"5\" fill=\"#f8fafc\"/><circle cx=\"11\" cy=\"144\" r=\"5\" fill=\"#f8fafc\"/><circle cx=\"11\" cy=\"184\" r=\"5\" fill=\"#f8fafc\"/>\n  <text x=\"38\" y=\"28\" fill=\"#1e293b\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"900\">NORMAL DISTRIBUTION — 68-95-99.7 RULE &amp; OUTLIERS</text>\n  <!-- Bell Curve -->\n  <path d=\"M 60 162 C 130 162, 195 155, 245 100 C 285 52, 315 44, 330 44 C 345 44, 375 52, 415 100 C 465 155, 530 162, 600 162\" fill=\"rgba(56,189,248,0.22)\" stroke=\"#0284c7\" stroke-width=\"3\"/>\n  <line x1=\"55\" y1=\"162\" x2=\"610\" y2=\"162\" stroke=\"#334155\" stroke-width=\"2\"/>\n  <!-- Vertical lines for SD -->\n  <line x1=\"330\" y1=\"44\" x2=\"330\" y2=\"162\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/>\n  <line x1=\"255\" y1=\"90\" x2=\"255\" y2=\"162\" stroke=\"#0d9488\" stroke-width=\"1.5\" stroke-dasharray=\"3,2\"/>\n  <line x1=\"405\" y1=\"90\" x2=\"405\" y2=\"162\" stroke=\"#0d9488\" stroke-width=\"1.5\" stroke-dasharray=\"3,2\"/>\n  <line x1=\"180\" y1=\"142\" x2=\"180\" y2=\"162\" stroke=\"#ca8a04\" stroke-width=\"1.5\" stroke-dasharray=\"3,2\"/>\n  <line x1=\"480\" y1=\"142\" x2=\"480\" y2=\"162\" stroke=\"#ca8a04\" stroke-width=\"1.5\" stroke-dasharray=\"3,2\"/>\n  <!-- Labels -->\n  <text x=\"308\" y=\"178\" fill=\"#dc2626\" font-family=\"monospace\" font-size=\"11\" font-weight=\"bold\">Mean (μ)</text>\n  <text x=\"242\" y=\"178\" fill=\"#0f766e\" font-family=\"monospace\" font-size=\"10\">-1σ</text>\n  <text x=\"398\" y=\"178\" fill=\"#0f766e\" font-family=\"monospace\" font-size=\"10\">+1σ</text>\n  <text x=\"168\" y=\"178\" fill=\"#a16207\" font-family=\"monospace\" font-size=\"10\">-2σ</text>\n  <text x=\"472\" y=\"178\" fill=\"#a16207\" font-family=\"monospace\" font-size=\"10\">+2σ</text>\n  <text x=\"295\" y=\"112\" fill=\"#0f172a\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">68% Data</text>\n  <text x=\"285\" y=\"138\" fill=\"#0369a1\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\">← 95% (±2σ) →</text>\n  <rect x=\"38\" y=\"186\" width=\"585\" height=\"24\" rx=\"5\" fill=\"#0f172a\"/>\n  <text x=\"50\" y=\"202\" fill=\"#5eead4\" font-family=\"sans-serif\" font-size=\"10.5\" font-weight=\"bold\">±1σ = 68% | ±2σ = 95% | ±3σ = 99.7% (Beyond ±3σ = Outlier / Fraud / Anomaly!)</text>\n</svg>"
    },
    {
      "id": "st_viz",
      "title": "Data Visualization Rules, Anti-Patterns & Dashboards That Work",
      "level": "Core",
      "timeMins": 10,
      "hinglish": "Achha chart 5 second mein baat samjha deta hai; bura chart confuse karta hai! 4 Golden Rules: 1) Bar chart hamesha **0** se start karo (varna chhota farq bada jhoot lagta hai), 2) **3D Pie Charts** aur Rainbow colors bilkul mat lagao, 3) Ek chart = Ek clear message, 4) Vanity metrics (total clicks) ki bajay Actionable KPIs (Conversion %, Retention %) dikhao.",
      "english": "Visual integrity prevents misleading stakeholders: always anchor bar chart axes at zero, avoid 3D pie distortions, dual-axis manipulation, rainbow palettes, and chartjunk. High-impact dashboards clarify audience & refresh cadence, spotlight 3–5 vital KPIs, enable drill-down, and pair summary alerts with exploratory detail.",
      "indianCase": "Sales ₹98L se ₹100L hui — agar Y-axis 97L se start karoge toh 2% growth 3x jump dikhegi (misleading!). Hamesha 0-baseline rakhein.",
      "syntax": "4 Chart Anti-Patterns to NEVER Use:\n❌ 3D Pie Charts (Slices distort size)\n❌ Truncated Bar Axis (Not starting at 0)\n❌ Dual-Axis Tricks (Fake correlation)\n❌ 12-Color Rainbow Chartjunk",
      "ioTable": [
        [
          "Goal",
          "Best Visual",
          "Avoid"
        ],
        [
          "Compare Categories",
          "Sorted Horizontal Bar",
          "3D Pie Chart"
        ],
        [
          "Trend over Time",
          "Clean Line Chart",
          "Cluttered Stacked Bar"
        ],
        [
          "Distribution / Outliers",
          "Histogram / Boxplot",
          "Simple Average Card"
        ]
      ],
      "microWin": "Kisi bhi dashboard se 30% extra borders, gridlines aur legends hata kar dekho — turant Apple-level clean dikhega!",
      "interviewQ": "Q: Tableau aur Power BI mein 2 main differences kya hain? — Ans: Power BI Microsoft ecosystem (Excel/Azure) ke saath deeply integrated aur sasta hai (DAX + Power Query); Tableau heavy visual customization aur massive datasets ke liye popular hai.",
      "svg": ""
    }
  ],
  "situations": [
    {
      "situation": "Data ka Mean (Average) bahut high dikh raha hai par zyada tar customers chhota order karte hain",
      "why": "Kuch extreme bulk/VIP orders (outliers) ne Mean ko upar kheench diya hai.",
      "fix": "Mean ke saath Median aur 90th Percentile (P90) report karein.",
      "code": "df['amount'].agg(['mean', 'median'])"
    },
    {
      "situation": "Chart mein 2 metrics saath badhte dikhe, manager bol raha hai 'A causes B'",
      "why": "Spurious correlation — koi 3rd hidden factor (season/festival) dono ko chala raha hai.",
      "fix": "Hamesha A/B test ya control group check karein; politely bolein 'Strong correlation hai, causation test karna hoga.'",
      "code": "Correlation (r) ≠ Causation"
    },
    {
      "situation": "Survey/Sample results asli business numbers se match nahi kar rahe",
      "why": "Sampling Bias (sirf specific city ya happy users ka data liya gaya).",
      "fix": "Stratified random sampling karein (har city/tier se proportional data).",
      "code": "df.groupby('city').sample(frac=0.1, random_state=42)"
    },
    {
      "situation": "Pie chart mein 10 slices hain aur labels ek doosre par chadh rahe hain",
      "why": "5+ categories ke liye Pie chart bekaar hota hai.",
      "fix": "Top-5 + 'Others' karke Sorted Horizontal Bar Chart bana dein.",
      "code": "Top 5 + Others → Horizontal Bar Chart"
    },
    {
      "situation": "Dashboard par 15 KPI cards hain par CEO confuse ho raha hai",
      "why": "Cognitive overload + vanity metrics (no clear hierarchy).",
      "fix": "Sirf 4–5 decision KPIs top row mein rakhein, baaki drill-through page par bhejein.",
      "code": "Rule: 1 Dashboard Page = 1 Audience + Max 6 Visuals"
    }
  ]
};

window.SQL_UNIVERSE_COURSES = window.CELESTIA_COURSES;
