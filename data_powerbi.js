// DATA ANALYTICS UNIVERSE v8 — Deduplicated & Cross-Verified Course Module: Module 3: Power BI & DAX Storytelling
// Synthesized from 234 study screenshots (0 duplicates, Dual-Language + SVGs)
window.CELESTIA_COURSES = window.CELESTIA_COURSES || {};
window.CELESTIA_COURSES["powerbi"] = {
  "id": "powerbi",
  "title": "Module 3: Power BI & DAX Storytelling",
  "short": "Power BI",
  "icon": "📈",
  "accent": "#eab308",
  "phaseDays": "Days 36–47",
  "calmNote": "Power BI aapke kaam ko sabse zyada chamkata hai! Raw numbers ko ek sundar visual story mein badalne ka maza aayega—bas Star Schema aur 5 DAX formulas pakad lo.",
  "topics": [
    {
      "id": "pbi_pq",
      "title": "Power Query ETL: Clean Once, Refresh Forever",
      "level": "Absolute Zero",
      "timeMins": 12,
      "hinglish": "Power Query ek automatic washing machine hai—aap ek baar cleaning steps (Remove Blanks, Split Column, Unpivot, Change Type) record kar do, agle mahine naya CSV aate hi sirf 'Refresh' dabao aur poora data khud saaf ho jata hai!",
      "english": "Power Query (M language engine) performs repeatable Extract-Transform-Load (ETL) operations before data enters the model. Key transformations include promoting headers, enforcing data types, trimming whitespace, merging queries, and unpivoting wide monthly columns into analysis-friendly tall tables.",
      "indianCase": "Har mahine aane wali wide Excel sheet (Jan, Feb, Mar alag columns) ko Unpivot karke clean Date + Sales column banana.",
      "syntax": "Home → Transform Data → Select Month Columns → Transform → Unpivot Columns\n/* Right side 'Applied Steps' har action ko auto-save karta hai */",
      "ioTable": [
        [
          "Before (Wide - Bad)",
          "After Unpivot (Tall - Best)"
        ],
        [
          "City | Jan | Feb",
          "City | Month | Sales"
        ],
        [
          "Delhi | 10L | 12L",
          "Delhi | Jan | 10L  &  Delhi | Feb | 12L"
        ]
      ],
      "microWin": "Power Query mein hamesha sabse aakhir mein Data Types (Decimal, Date, Whole Number) check karein.",
      "interviewQ": "Q: Merge Queries aur Append Queries mein kya farq hai? — Ans: Merge columns jorta hai (SQL JOIN jaisa); Append rows neeche jorta hai (SQL UNION ALL jaisa, jaise Jan + Feb files).",
      "svg": "<svg viewBox=\"0 0 640 210\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;border-radius:10px;background:#0b122b;border:1px solid #854d0e;\">\n  <text x=\"20\" y=\"26\" fill=\"#fde047\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\">POWER QUERY ETL + DAX MEASURE ENGINE</text>\n  <!-- Pipeline -->\n  <rect x=\"20\" y=\"45\" width=\"135\" height=\"62\" rx=\"8\" fill=\"#0f172a\" stroke=\"#38bdf8\"/>\n  <text x=\"30\" y=\"66\" fill=\"#38bdf8\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">1. Raw CSV/SQL</text>\n  <text x=\"30\" y=\"84\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"10.5\">Messy dates, blanks</text>\n  <text x=\"30\" y=\"98\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">Power Query load</text>\n\n  <text x=\"160\" y=\"82\" fill=\"#fde047\" font-size=\"16\">➔</text>\n  <rect x=\"180\" y=\"45\" width=\"145\" height=\"62\" rx=\"8\" fill=\"#0f172a\" stroke=\"#34d399\"/>\n  <text x=\"190\" y=\"66\" fill=\"#34d399\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">2. Clean &amp; Unpivot</text>\n  <text x=\"190\" y=\"84\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"10.5\">Trim, Change Type</text>\n  <text x=\"190\" y=\"98\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">Auto-runs on Refresh!</text>\n\n  <text x=\"330\" y=\"82\" fill=\"#fde047\" font-size=\"16\">➔</text>\n  <rect x=\"350\" y=\"45\" width=\"135\" height=\"62\" rx=\"8\" fill=\"#0f172a\" stroke=\"#facc15\"/>\n  <text x=\"360\" y=\"66\" fill=\"#facc15\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">3. DAX Measures</text>\n  <text x=\"360\" y=\"84\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"10.5\">CALCULATE, DIVIDE</text>\n  <text x=\"360\" y=\"98\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">Zero RAM bloat</text>\n\n  <text x=\"490\" y=\"82\" fill=\"#fde047\" font-size=\"16\">➔</text>\n  <rect x=\"510\" y=\"45\" width=\"112\" height=\"62\" rx=\"8\" fill=\"#1e1b4b\" stroke=\"#f472b6\"/>\n  <text x=\"520\" y=\"66\" fill=\"#f9a8d4\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">4. Dashboard</text>\n  <text x=\"520\" y=\"84\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"10.5\">KPI + Slicers</text>\n  <text x=\"520\" y=\"98\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">CEO ready!</text>\n\n  <rect x=\"20\" y=\"124\" width=\"602\" height=\"70\" rx=\"8\" fill=\"#111827\" stroke=\"#334155\"/>\n  <text x=\"34\" y=\"144\" fill=\"#5eead4\" font-family=\"monospace\" font-size=\"11.5\" font-weight=\"bold\">Measure (Dynamic — Use 90% time):  Delhi Sales = CALCULATE([Total Sales], Dim_Cust[City]=\"Delhi\")</text>\n  <text x=\"34\" y=\"164\" fill=\"#fb7185\" font-family=\"monospace\" font-size=\"11.5\">Calculated Column (Row-by-row):    Sirf tab banao jab Slicer/Axis mein category chahiye (e.g. Age Bucket)</text>\n  <text x=\"34\" y=\"184\" fill=\"#fde047\" font-family=\"monospace\" font-size=\"11.5\">Safe Division Rule:                Hamesha DIVIDE(Num, Den, 0) use karo — / lagane par Infinity aata hai!</text>\n</svg>"
    },
    {
      "id": "pbi_star",
      "title": "Data Modeling: Star Schema & 1-to-Many Relationships",
      "level": "Core",
      "timeMins": 15,
      "hinglish": "Power BI mein sabse badi galti: saara data 1 badi flat table mein daal dena. Pro rule hai Star Schema—beech mein 1 Fact Table (sirf numbers & IDs: Sales, Qty) aur chaaron taraf chhoti Dimension Tables (Date, Customer, Product). Arrow hamesha 1 (Dim) se Many * (Fact) ki taraf jata hai!",
      "english": "Star Schema separates quantitative transactional data (Fact Tables) from descriptive attributes (Dimension Tables) linked via clean One-to-Many (1:*) single-direction relationships. It minimizes memory footprint via VertiPaq compression, eliminates ambiguous filter paths, and simplifies DAX.",
      "indianCase": "E-commerce report mein `Fact_Orders` (5 lakh rows) ko `Dim_Date`, `Dim_Customer`, aur `Dim_Product` se 1:* link karna.",
      "syntax": "Model View → Drag Dim_Customer[Cust_ID] (1) ➔ Fact_Orders[Cust_ID] (*)\n/* Mark Dim_Date as Official Date Table for YoY/MoM DAX! */",
      "ioTable": [
        [
          "Table Type",
          "Contains",
          "Size"
        ],
        [
          "Fact Table",
          "Sales ₹, Qty, Foreign Keys",
          "Long (Lakhs of rows)"
        ],
        [
          "Dimension Table",
          "City, Name, Category, Date",
          "Short & Unique (PK)"
        ]
      ],
      "microWin": "Kabhi bhi Many-to-Many (*:*) ya Both-direction filter bina majboori ke ON mat karna—report slow aur galat ho sakti hai.",
      "interviewQ": "Q: Star Schema Snowflake Schema se kyun better maana jata hai Power BI mein? — Ans: Kam joins ki wajah se VertiPaq queries faster chalti hain aur DAX formulas simple aur predictable rehte hain.",
      "svg": "<svg viewBox=\"0 0 640 230\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;border-radius:10px;background:#0b122b;border:1px solid #854d0e;\">\n  <text x=\"20\" y=\"26\" fill=\"#fde047\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\">POWER BI STAR SCHEMA — GOLDEN DATA MODELING RULE</text>\n  <!-- Center Fact Table -->\n  <rect x=\"235\" y=\"72\" width=\"170\" height=\"96\" rx=\"10\" fill=\"#422006\" stroke=\"#facc15\" stroke-width=\"2.2\"/>\n  <text x=\"255\" y=\"94\" fill=\"#fde047\" font-family=\"sans-serif\" font-size=\"13\" font-weight=\"bold\">⭐ FACT_SALES</text>\n  <text x=\"250\" y=\"114\" fill=\"#ffffff\" font-family=\"monospace\" font-size=\"11\">Order_ID, Date_Key</text>\n  <text x=\"250\" y=\"130\" fill=\"#ffffff\" font-family=\"monospace\" font-size=\"11\">Cust_ID, Prod_ID</text>\n  <text x=\"250\" y=\"148\" fill=\"#5eead4\" font-family=\"monospace\" font-size=\"11\" font-weight=\"bold\">Qty, Revenue ₹, Profit</text>\n\n  <!-- Dim Customer -->\n  <rect x=\"20\" y=\"46\" width=\"155\" height=\"64\" rx=\"8\" fill=\"#0f172a\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/>\n  <text x=\"32\" y=\"66\" fill=\"#38bdf8\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">Dim_Customer (1)</text>\n  <text x=\"32\" y=\"84\" fill=\"#cbd5e1\" font-family=\"monospace\" font-size=\"10.5\">Cust_ID (PK), Name</text>\n  <text x=\"32\" y=\"99\" fill=\"#cbd5e1\" font-family=\"monospace\" font-size=\"10.5\">City, Segment</text>\n\n  <!-- Dim Product -->\n  <rect x=\"20\" y=\"130\" width=\"155\" height=\"64\" rx=\"8\" fill=\"#0f172a\" stroke=\"#34d399\" stroke-width=\"1.5\"/>\n  <text x=\"32\" y=\"150\" fill=\"#34d399\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">Dim_Product (1)</text>\n  <text x=\"32\" y=\"168\" fill=\"#cbd5e1\" font-family=\"monospace\" font-size=\"10.5\">Prod_ID (PK), Brand</text>\n  <text x=\"32\" y=\"183\" fill=\"#cbd5e1\" font-family=\"monospace\" font-size=\"10.5\">Category, Cost</text>\n\n  <!-- Dim Date -->\n  <rect x=\"465\" y=\"46\" width=\"155\" height=\"64\" rx=\"8\" fill=\"#0f172a\" stroke=\"#c084fc\" stroke-width=\"1.5\"/>\n  <text x=\"477\" y=\"66\" fill=\"#c084fc\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">Dim_Date (1)</text>\n  <text x=\"477\" y=\"84\" fill=\"#cbd5e1\" font-family=\"monospace\" font-size=\"10.5\">Date_Key (PK), Month</text>\n  <text x=\"477\" y=\"99\" fill=\"#cbd5e1\" font-family=\"monospace\" font-size=\"10.5\">Quarter, FY_Year</text>\n\n  <!-- Dim Store -->\n  <rect x=\"465\" y=\"130\" width=\"155\" height=\"64\" rx=\"8\" fill=\"#0f172a\" stroke=\"#fb7185\" stroke-width=\"1.5\"/>\n  <text x=\"477\" y=\"150\" fill=\"#fb7185\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">Dim_Store (1)</text>\n  <text x=\"477\" y=\"168\" fill=\"#cbd5e1\" font-family=\"monospace\" font-size=\"10.5\">Store_ID (PK), Zone</text>\n  <text x=\"477\" y=\"183\" fill=\"#cbd5e1\" font-family=\"monospace\" font-size=\"10.5\">State, Manager</text>\n\n  <!-- 1-to-Many Lines -->\n  <line x1=\"175\" y1=\"80\" x2=\"235\" y2=\"105\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n  <text x=\"193\" y=\"88\" fill=\"#fde047\" font-size=\"11\" font-weight=\"bold\">1 → *</text>\n  <line x1=\"175\" y1=\"160\" x2=\"235\" y2=\"140\" stroke=\"#34d399\" stroke-width=\"2\"/>\n  <text x=\"193\" y=\"165\" fill=\"#fde047\" font-size=\"11\" font-weight=\"bold\">1 → *</text>\n  <line x1=\"465\" y1=\"80\" x2=\"405\" y2=\"105\" stroke=\"#c084fc\" stroke-width=\"2\"/>\n  <text x=\"418\" y=\"88\" fill=\"#fde047\" font-size=\"11\" font-weight=\"bold\">* ← 1</text>\n  <line x1=\"465\" y1=\"160\" x2=\"405\" y2=\"140\" stroke=\"#fb7185\" stroke-width=\"2\"/>\n  <text x=\"418\" y=\"165\" fill=\"#fde047\" font-size=\"11\" font-weight=\"bold\">* ← 1</text>\n\n  <text x=\"20\" y=\"216\" fill=\"#99f6e4\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\">Rule: Dimension tables (Who/What/When) hamesha FACT table (Numbers) ko 1-to-Many filter karti hain!</text>\n</svg>"
    },
    {
      "id": "pbi_dax",
      "title": "DAX Core: Measures vs Columns, CALCULATE & Time Intelligence",
      "level": "Job-Ready",
      "timeMins": 15,
      "hinglish": "Measure hawa mein calculate hota hai (zero extra storage, slicers ke saath live badalta hai)—90% time Measure banao! CALCULATE() DAX ka king hai jo filter badal kar calculation karta hai. Aur Time Intelligence (`SAMEPERIODLASTYEAR`, `TOTALYTD`) se 1 line mein YoY Growth nikal aati hai.",
      "english": "Measures evaluate dynamically under the visual's Filter Context without consuming RAM, whereas Calculated Columns compute row-by-row during refresh and increase model size. CALCULATE modifies filter context, DIVIDE prevents zero-division errors, and Time Intelligence functions compute YTD, MoM, and YoY KPIs over a continuous Date Table.",
      "indianCase": "CEO Dashboard par Total Revenue, Previous Year Revenue, aur YoY Growth % (Green ▲ / Red ▼) dikhana.",
      "syntax": "Total Sales = SUM(Fact_Sales[Amount])\nPY Sales = CALCULATE([Total Sales], SAMEPERIODLASTYEAR(Dim_Date[Date]))\nYoY Growth % = DIVIDE([Total Sales] - [PY Sales], [PY Sales], 0)",
      "ioTable": [
        [
          "DAX Measure",
          "Use Case"
        ],
        [
          "SUM / DISTINCTCOUNT",
          "Total Revenue, Unique Customers"
        ],
        [
          "CALCULATE + ALL",
          "% Share of Total Sales"
        ],
        [
          "SAMEPERIODLASTYEAR",
          "Year-over-Year (YoY) Comparison"
        ]
      ],
      "microWin": "Division ke liye `/` ki jagah hamesha `DIVIDE(a, b, 0)` likhein—dashboard kabhi 'Infinity' nahi dikhayega.",
      "interviewQ": "Q: ALL() aur ALLSELECTED() mein kya farq hai? — Ans: ALL() saare filters (slicer samet) hata deta hai; ALLSELECTED() sirf visual ke andar ka filter hatata hai par user ke Slicer selection ko respect karta hai.",
      "svg": ""
    },
    {
      "id": "pbi_modes_rls",
      "title": "Import vs DirectQuery, Filter Context (ALL/ALLEXCEPT) & Row-Level Security",
      "level": "Job-Ready",
      "timeMins": 15,
      "hinglish": "**Import Mode** data ko compress karke Power BI mein laata hai (super fast, 90% use). **DirectQuery** seedha SQL server se live padhta hai (real-time data ke liye). **ALLEXCEPT** city share nikalne mein kaam aata hai (baaki sab filter hatao, sirf Category rakho). **RLS (Row-Level Security)** se Delhi manager ko sirf Delhi ka data aur Mumbai manager ko sirf Mumbai ka data dikhta hai!",
      "english": "Storage modes balance performance and freshness: Import loads compressed in-memory data (fastest, full DAX), DirectQuery queries the source live, and Composite combines both. Advanced filter modifiers (ALL, ALLEXCEPT, REMOVEFILTERS) control % of total denominators, while Row-Level Security (RLS) restricts row visibility per logged-in user via USERPRINCIPALNAME().",
      "indianCase": "Pan-India sales dashboard ek hi banana, par RLS lagakar North Head ko sirf North states aur South Head ko sirf South states ka data dikhana.",
      "syntax": "% of All Sales = DIVIDE([Total Sales], CALCULATE([Total Sales], REMOVEFILTERS(Dim_City)), 0)\n% of Category = DIVIDE([Total Sales], CALCULATE([Total Sales], ALLEXCEPT(Fact_Sales, Dim_Prod[Category])), 0)\n/* RLS Filter Rule on Dim_Manager: [Email] = USERPRINCIPALNAME() */",
      "ioTable": [
        [
          "Mode / Function",
          "Behavior",
          "Best For"
        ],
        [
          "Import Mode",
          "In-memory compressed",
          "Fastest speed & full DAX"
        ],
        [
          "DirectQuery",
          "Live SQL queries",
          "Real-time / huge TB data"
        ],
        [
          "REMOVEFILTERS",
          "Clears filters inside CALCULATE",
          "Clean % of Grand Total"
        ],
        [
          "RLS",
          "User-based row filter",
          "Manager-wise data privacy"
        ]
      ],
      "microWin": "Interview mein yaad rakhna: Report = multi-page `.pbix` file from 1 dataset; Dashboard = 1-page pinned summary in Power BI Service across multiple reports!",
      "interviewQ": "Q: Power BI Gateway kya hota hai? — Ans: Ek secure bridge software jo Power BI Cloud Service ko company ke on-premise (local) SQL Server ya Excel files se automatically refresh karne deta hai.",
      "svg": ""
    },
    {
      "id": "pbi_zpattern",
      "title": "Executive Dashboard Design (Z-Pattern) & Real-Time Project Workflow",
      "level": "Job-Ready",
      "timeMins": 10,
      "hinglish": "Insaan ki aankh screen ko **Z-Pattern** mein padhti hai: Top-Left mein sabse zaroori KPI Cards (Revenue, Profit, Orders), beech mein Main Trend/Comparison Charts, aur neeche Detailed Table! Max 2–3 brand colors rakho, har page par max 6 visuals, aur chart title mein seedha answer likho (*'Delhi Drives 42% of Revenue'*).",
      "english": "Effective dashboards follow the Z-Pattern visual hierarchy (KPI summary cards top-left, slicers top/left, primary trends center, granular tables bottom), use disciplined 2–3 color palettes with generous whitespace, and execute an end-to-end BI lifecycle: Requirements → Power Query ETL → Star Schema → DAX → Visuals → UAT → Scheduled Publish.",
      "indianCase": "Store Executive Dashboard: Top row 4 KPI cards (Sales ₹15.9L, Orders 1,135, Margin 24%, AOV ₹1,400), middle Sales by Month + City, bottom Top 10 Products table.",
      "syntax": "Dashboard Golden Checklist:\n1. Z-Pattern Layout (KPIs Top → Trends Mid → Details Bottom)\n2. Max 6–7 visuals per page + 2–3 calm colors\n3. Actionable Titles + Last Refreshed Date shown\n4. Tooltips & Drill-Through instead of cramming 15 charts!",
      "ioTable": [
        [
          "DO ✅",
          "DON'T ❌"
        ],
        [
          "Start bar charts at 0",
          "3D Pie charts / Rainbow overload"
        ],
        [
          "2–3 consistent colors",
          "15 cramped charts on 1 page"
        ],
        [
          "Clear titles & units (₹ Lakhs)",
          "Unlabeled axes or raw decimals"
        ]
      ],
      "microWin": "Apne har Power BI project ke top-right corner mein 'Last Refreshed' date card zaroor lagayein — managers ko bahut pasand aata hai.",
      "interviewQ": "Q: Real-time Power BI project mein aapke steps kya hote hain? — Ans: 1) Business KPIs & audience samajhna, 2) Data connect & Power Query clean, 3) Star Schema model, 4) DAX measures, 5) Z-pattern visuals + Drill-through, 6) Numbers SQL se validate (UAT), 7) Publish + Gateway refresh.",
      "svg": ""
    }
  ],
  "situations": [
    {
      "situation": "Slicer ya Dropdown mein '(Blank)' option aa raha hai",
      "why": "Fact table mein koi aisi ID hai jo Dimension table mein maujood nahi (Referential Integrity break).",
      "fix": "Power Query mein missing IDs check karein ya Visual-level filter mein 'is not blank' lagayein.",
      "code": "Filter Pane → Field is not blank"
    },
    {
      "situation": "YoY / SAMEPERIODLASTYEAR measure BLANK aa raha hai",
      "why": "Date column mein gaps hain ya official Date Table mark nahi ki gayi.",
      "fix": "CALENDARAUTO() se continuous Dim_Date banayein → Right-click → Mark as Date Table.",
      "code": "Dim_Date = CALENDAR(DATE(2024,1,1), DATE(2026,12,31))"
    },
    {
      "situation": "Table visual ka Total Row galat number dikha raha hai",
      "why": "DAX measure row context ki bajay total level par formula dubara chalata hai (e.g. Avg * Sum).",
      "fix": "Iterator function SUMX() use karein taaki pehle row-wise calculate ho phir total jude.",
      "code": "Total Rev = SUMX(Fact_Sales, Fact_Sales[Qty] * Fact_Sales[UnitPrice])"
    },
    {
      "situation": "Months alphabetically (April, August, December) sort ho rahe hain!",
      "why": "Month Name text column hai.",
      "fix": "Month_Number (1–12) column banayein → Month_Name select karein → Sort by Column → Month_Number.",
      "code": "Column Tools → Sort by Column → Month_Num"
    },
    {
      "situation": "Many-to-Many (*:*) relationship warning aa rahi hai",
      "why": "Dono tables mein duplicate keys hain.",
      "fix": "Ek unique Bridge/Dimension table banakar dono tables ko 1:* link karein.",
      "code": "Power Query → Reference → Keep ID → Remove Duplicates"
    },
    {
      "situation": "Power BI file (.pbix) bahut slow open aur filter ho rahi hai",
      "why": "Unused columns, Auto Date/Time ON hona, ya bahut saare high-cardinality visuals.",
      "fix": "Settings mein Auto Date/Time OFF karein, extra columns delete karein, aur 1 page par max 6-7 visuals rakhein.",
      "code": "File → Options → Data Load → Uncheck Auto Date/Time"
    },
    {
      "situation": "Card visual mein 'Infinity' ya 'NaN' dikh raha hai",
      "why": "Forward slash (/) se 0 divide ho gaya.",
      "fix": "DIVIDE() function use karein with 0 alternate result.",
      "code": "Margin % = DIVIDE([Profit], [Sales], 0)"
    },
    {
      "situation": "CSV file move karne par 'Could not find path' error aa raha hai",
      "why": "Hardcoded local path (C:\\Users\\...) badal gaya.",
      "fix": "Transform Data → Data Source Settings → Change Source se naya path link karein (ya Parameter use karein).",
      "code": "Transform Data → Data Source Settings → Change Source"
    }
  ]
};

window.SQL_UNIVERSE_COURSES = window.CELESTIA_COURSES;
