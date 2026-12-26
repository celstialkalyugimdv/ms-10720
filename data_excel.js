// DATA ANALYTICS UNIVERSE v8 — Deduplicated & Cross-Verified Course Module: Module 1: Microsoft Excel Mastery
// Synthesized from 234 study screenshots (0 duplicates, Dual-Language + SVGs)
window.CELESTIA_COURSES = window.CELESTIA_COURSES || {};
window.CELESTIA_COURSES["excel"] = {
  "id": "excel",
  "title": "Module 1: Microsoft Excel Mastery",
  "short": "Excel",
  "icon": "📊",
  "accent": "#10b981",
  "phaseDays": "Days 8–21",
  "calmNote": "Excel dekh kar bilkul mat ghabrao—yeh sirf ek smart register hai. Har din sirf 1 formula 2 baar khud type karo, 14 din mein aap office-ready ban jaogi!",
  "topics": [
    {
      "id": "xl_lock",
      "title": "Cell Referencing ($ Locking) & Clean Formatting",
      "level": "Absolute Zero",
      "timeMins": 10,
      "hinglish": "Jab formula neeche drag karte hain toh cell number khud badalta hai (Relative: B2 → B3). Agar kisi 1 fixed cell (jaise GST 18% jo E1 mein rakha hai) ko hilne nahi dena ho, toh F4 dabakar $ lagate hain ($E$1 = Absolute Lock). Desi analogy: Jaise ghar ka main taala lock karna taaki sab log usi ek rate se multiply karein.",
      "english": "Cell referencing controls how formulas behave when copied across rows or columns. Relative references (A2) adjust dynamically, while Absolute references ($E$1) lock both row and column using the $ sign (F4 shortcut). Mixed references ($A2 or A$2) lock only one axis—essential for building dynamic financial and pricing models.",
      "indianCase": "Flipkart seller ke 500 products par 18% GST nikalna: har row mein Price change hoga (B2, B3, B4), par GST cell $E$1 fixed rahega.",
      "syntax": "=B2 * $E$1\n/* Shortcut: Formula mein E1 par cursor rakh kar F4 dabao */",
      "ioTable": [
        [
          "Item",
          "Price (B)",
          "Formula (C)",
          "Output GST ₹"
        ],
        [
          "Bag",
          "1,000",
          "=B2*$E$1",
          "₹180"
        ],
        [
          "Mouse",
          "500",
          "=B3*$E$1",
          "₹90"
        ]
      ],
      "microWin": "Excel mein A1=1000, A2=500 aur E1=0.18 likhein. B1 mein =A1*$E$1 lagakar neeche drag karein!",
      "interviewQ": "Q: $A1 aur A$1 mein kya farq hai? — Ans: $A1 column A ko lock karta hai (row move ho sakti hai); A$1 row 1 ko lock karta hai (column move ho sakta hai).",
      "svg": "<svg viewBox=\"0 0 640 230\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;border-radius:10px;background:#0b122b;border:1px solid #1e3a5f;\">\n  <text x=\"20\" y=\"28\" fill=\"#5eead4\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\">EXCEL CELL LOCKING ($) — GST 18% EXAMPLE</text>\n  <!-- Grid Header -->\n  <rect x=\"20\" y=\"45\" width=\"348\" height=\"28\" fill=\"#1e293b\" rx=\"4\"/>\n  <text x=\"55\" y=\"64\" fill=\"#94a3b8\" font-family=\"monospace\" font-size=\"12\" font-weight=\"bold\">A (Item)</text>\n  <text x=\"145\" y=\"64\" fill=\"#94a3b8\" font-family=\"monospace\" font-size=\"12\" font-weight=\"bold\">B (Price ₹)</text>\n  <text x=\"240\" y=\"64\" fill=\"#fde047\" font-family=\"monospace\" font-size=\"12\" font-weight=\"bold\">C (GST Formula)</text>\n  <!-- Row 2 -->\n  <rect x=\"20\" y=\"75\" width=\"348\" height=\"32\" fill=\"#0f172a\" stroke=\"#334155\"/>\n  <text x=\"35\" y=\"96\" fill=\"#e2e8f0\" font-family=\"sans-serif\" font-size=\"12\">Laptop Bag</text>\n  <text x=\"155\" y=\"96\" fill=\"#e2e8f0\" font-family=\"monospace\" font-size=\"12\">1,000</text>\n  <text x=\"235\" y=\"96\" fill=\"#34d399\" font-family=\"monospace\" font-size=\"12\" font-weight=\"bold\">=B2*$E$1</text>\n  <!-- Row 3 -->\n  <rect x=\"20\" y=\"109\" width=\"348\" height=\"32\" fill=\"#0f172a\" stroke=\"#334155\"/>\n  <text x=\"35\" y=\"130\" fill=\"#e2e8f0\" font-family=\"sans-serif\" font-size=\"12\">Mouse</text>\n  <text x=\"155\" y=\"130\" fill=\"#e2e8f0\" font-family=\"monospace\" font-size=\"12\">500</text>\n  <text x=\"235\" y=\"130\" fill=\"#34d399\" font-family=\"monospace\" font-size=\"12\" font-weight=\"bold\">=B3*$E$1</text>\n  <!-- Row 4 -->\n  <rect x=\"20\" y=\"143\" width=\"348\" height=\"32\" fill=\"#0f172a\" stroke=\"#334155\"/>\n  <text x=\"35\" y=\"164\" fill=\"#e2e8f0\" font-family=\"sans-serif\" font-size=\"12\">Keyboard</text>\n  <text x=\"155\" y=\"164\" fill=\"#e2e8f0\" font-family=\"monospace\" font-size=\"12\">1,200</text>\n  <text x=\"235\" y=\"164\" fill=\"#34d399\" font-family=\"monospace\" font-size=\"12\" font-weight=\"bold\">=B4*$E$1</text>\n  <!-- Locked Cell E1 -->\n  <rect x=\"415\" y=\"50\" width=\"195\" height=\"58\" rx=\"10\" fill=\"#422006\" stroke=\"#facc15\" stroke-width=\"2\"/>\n  <text x=\"432\" y=\"72\" fill=\"#fde047\" font-family=\"monospace\" font-size=\"13\" font-weight=\"bold\">Cell E1 (LOCKED 🔒)</text>\n  <text x=\"432\" y=\"94\" fill=\"#ffffff\" font-family=\"monospace\" font-size=\"15\" font-weight=\"bold\">GST Rate = 18%</text>\n  <!-- Arrows -->\n  <path d=\"M 320 91 C 365 91, 375 78, 412 78\" stroke=\"#facc15\" stroke-width=\"2\" fill=\"none\" stroke-dasharray=\"4,3\"/>\n  <path d=\"M 320 125 C 370 125, 380 86, 412 84\" stroke=\"#facc15\" stroke-width=\"2\" fill=\"none\" stroke-dasharray=\"4,3\"/>\n  <path d=\"M 320 159 C 375 159, 390 95, 412 92\" stroke=\"#facc15\" stroke-width=\"2\" fill=\"none\" stroke-dasharray=\"4,3\"/>\n  <!-- Shortcut Legend -->\n  <rect x=\"20\" y=\"188\" width=\"590\" height=\"28\" rx=\"6\" fill=\"#134e4a\"/>\n  <text x=\"35\" y=\"206\" fill=\"#99f6e4\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">F4 Key Shortcut: 1x press = $E$1 (Full Lock) | 2x = E$1 (Row Lock) | 3x = $E1 (Col Lock)</text>\n</svg>"
    },
    {
      "id": "xl_ifs",
      "title": "Business Logic: IF, IFERROR, SUMIFS & COUNTIFS",
      "level": "Core",
      "timeMins": 12,
      "hinglish": "Office mein manager kabhi poora total nahi maangta—woh poochta hai 'Sirf Delhi ka Electronics sales kitna hai?'. Aise multi-condition totals ke liye SUMIFS aur COUNTIFS use hota hai. Aur IFERROR formula ko sundar banata hai taaki #DIV/0! ya #N/A ki jagah clean 0 ya 'Check' dikhe.",
      "english": "Conditional aggregation functions (SUMIFS, COUNTIFS, AVERAGEIFS) compute metrics across multiple business criteria simultaneously. Wrapping calculations inside IFERROR gracefully handles division-by-zero or missing-lookup errors, keeping executive reports clean and audit-ready.",
      "indianCase": "Swiggy city manager ko sirf 'Delhi' ke 'Delivered' orders ka total revenue aur order count nikalna hai (Cancelled orders hata kar).",
      "syntax": "=SUMIFS(Sales_Col, City_Col, \"Delhi\", Status_Col, \"Delivered\")\n=IFERROR(Profit / Revenue, 0)",
      "ioTable": [
        [
          "City",
          "Status",
          "Amount ₹",
          "Included in SUMIFS?"
        ],
        [
          "Delhi",
          "Delivered",
          "450",
          "Yes (+450)"
        ],
        [
          "Delhi",
          "Cancelled",
          "320",
          "No"
        ],
        [
          "Pune",
          "Delivered",
          "600",
          "No"
        ]
      ],
      "microWin": "Apni sheet mein =IF(B2>=1000, \"VIP\", \"Regular\") likhkar 5 rows par test karein.",
      "interviewQ": "Q: SUMIF aur SUMIFS mein syntax ka bada difference kya hai? — Ans: SUMIFS mein sum_range SABSE PEHLE aata hai, jabki SUMIF mein sum_range aakhir mein aata hai.",
      "svg": ""
    },
    {
      "id": "xl_clean",
      "title": "Data Cleaning Toolkit: TRIM, PROPER, Text-to-Columns & Duplicates",
      "level": "Core",
      "timeMins": 10,
      "hinglish": "Asli office data hamesha ganda milta hai—kahin ' delhi ' mein extra space hota hai, kahin 'mAdHaV' galat case mein. TRIM() faltu spaces hatata hai, PROPER() har word ka pehla letter capital karta hai, aur Data → Remove Duplicates repeat entries saaf karta hai.",
      "english": "Data cleaning typically accounts for 60–70% of an analyst's workflow. Combining TRIM (removes leading/trailing/extra spaces), CLEAN (removes non-printable characters), PROPER (standardizes capitalization), and Remove Duplicates ensures accurate joins, lookups, and aggregations.",
      "indianCase": "CRM se download hui 10,000 leads mein '  ghaziabad  ' aur 'Ghaziabad' alag count ho rahe the—TRIM(PROPER(A2)) ne ek click mein sab match kar diya.",
      "syntax": "=TRIM(PROPER(CLEAN(A2)))\n/* Shortcut: Ctrl + E (Flash Fill) naam split/combine karne ke liye */",
      "ioTable": [
        [
          "Raw Messy Text",
          "Formula",
          "Clean Output"
        ],
        [
          "\"  new   delhi \"",
          "=TRIM(PROPER(A2))",
          "\"New Delhi\""
        ],
        [
          "\"shivani.k@mail.com\"",
          "Text-to-Columns (@)",
          "\"shivani.k\" | \"mail.com\""
        ]
      ],
      "microWin": "Kisi cell mein '   data   analyst  ' likhein aur bagal mein =TRIM(PROPER(A1)) chalakar magic dekhein.",
      "interviewQ": "Q: Data clean karne ke pehle 3 steps kya hote hain? — Ans: 1) Raw sheet ki backup copy banana, 2) Duplicates aur extra spaces hatana, 3) Dates aur numbers ke data types verify karna.",
      "svg": ""
    },
    {
      "id": "xl_lookup",
      "title": "VLOOKUP vs XLOOKUP & INDEX-MATCH Mastery",
      "level": "Job-Ready",
      "timeMins": 15,
      "hinglish": "Do alag tables ko common ID se jorna lookup kehlata hai—jaise phonebook mein naam dhoondh kar number nikalna. VLOOKUP purana hero hai jo sirf RIGHT side se value laata hai; XLOOKUP modern superhero hai jo LEFT-RIGHT dono taraf se value laata hai aur error par khud 'Not Found' likh deta hai.",
      "english": "Lookup functions merge attributes across separate tables using a unique key. While VLOOKUP requires the lookup column to be leftmost and uses fragile column index numbers, XLOOKUP supports bidirectional lookups, exact match by default, and built-in if_not_found handling.",
      "indianCase": "Orders sheet mein sirf Product_ID (P102) hai; Product Master sheet se uska ₹ Price aur Category automatically fetch karna.",
      "syntax": "=VLOOKUP(B2, Master!$A:$D, 3, FALSE)\n=XLOOKUP(B2, Master!$B:$B, Master!$A:$A, \"Not Found\")",
      "ioTable": [
        [
          "Lookup Key",
          "Master Match",
          "Returned Price"
        ],
        [
          "P102",
          "Found in Row 5",
          "₹2,999"
        ],
        [
          "P999",
          "Missing",
          "\"Not Found\""
        ]
      ],
      "microWin": "VLOOKUP mein aakhiri argument hamesha FALSE (ya 0) likhne ki aadat daalein—isse kabhi galat approximate match nahi aata.",
      "interviewQ": "Q: VLOOKUP ki 3 limitations kya hain? — Ans: 1) Left lookup nahi kar sakta, 2) Beech mein naya column insert karne par col_index toot jata hai, 3) Default match approximate (TRUE) hota hai.",
      "svg": "<svg viewBox=\"0 0 640 230\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;border-radius:10px;background:#0b122b;border:1px solid #1e3a5f;\">\n  <text x=\"20\" y=\"26\" fill=\"#5eead4\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\">XLOOKUP vs VLOOKUP — ORDER TABLE SE PRICE LAANA</text>\n  <!-- Left Table -->\n  <rect x=\"20\" y=\"42\" width=\"230\" height=\"122\" rx=\"8\" fill=\"#0f172a\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/>\n  <text x=\"34\" y=\"62\" fill=\"#38bdf8\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">Orders Sheet (A2 = P102)</text>\n  <line x1=\"20\" y1=\"70\" x2=\"250\" y2=\"70\" stroke=\"#1e293b\"/>\n  <text x=\"34\" y=\"92\" fill=\"#e2e8f0\" font-family=\"monospace\" font-size=\"12\">Order_ID | Prod_ID | Price</text>\n  <rect x=\"28\" y=\"102\" width=\"214\" height=\"26\" rx=\"4\" fill=\"#1e3a8a\"/>\n  <text x=\"34\" y=\"119\" fill=\"#fde047\" font-family=\"monospace\" font-size=\"12\" font-weight=\"bold\">ORD-9    | P102    | [?]</text>\n  <text x=\"34\" y=\"148\" fill=\"#94a3b8\" font-family=\"monospace\" font-size=\"11\">ORD-10   | P105    | ...</text>\n  <!-- Right Table -->\n  <rect x=\"360\" y=\"42\" width=\"260\" height=\"122\" rx=\"8\" fill=\"#0f172a\" stroke=\"#34d399\" stroke-width=\"1.5\"/>\n  <text x=\"374\" y=\"62\" fill=\"#34d399\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">Product Master (Left/Right OK!)</text>\n  <line x1=\"360\" y1=\"70\" x2=\"620\" y2=\"70\" stroke=\"#1e293b\"/>\n  <text x=\"374\" y=\"92\" fill=\"#e2e8f0\" font-family=\"monospace\" font-size=\"12\">Price (Col A) | Prod_ID (Col B)</text>\n  <text x=\"374\" y=\"114\" fill=\"#94a3b8\" font-family=\"monospace\" font-size=\"12\">₹1,499        | P101</text>\n  <rect x=\"368\" y=\"122\" width=\"244\" height=\"26\" rx=\"4\" fill=\"#065f46\"/>\n  <text x=\"374\" y=\"139\" fill=\"#a7f3d0\" font-family=\"monospace\" font-size=\"12\" font-weight=\"bold\">₹2,999  ◀───  | P102 (MATCH!)</text>\n  <!-- Connecting Arrow -->\n  <path d=\"M 244 115 C 300 115, 310 135, 366 135\" stroke=\"#fde047\" stroke-width=\"2.5\" fill=\"none\"/>\n  <text x=\"262\" y=\"104\" fill=\"#fde047\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\">Lookup P102</text>\n  <!-- Formula Banner -->\n  <rect x=\"20\" y=\"178\" width=\"600\" height=\"38\" rx=\"8\" fill=\"#1e1b4b\" stroke=\"#818cf8\"/>\n  <text x=\"34\" y=\"195\" fill=\"#fde047\" font-family=\"monospace\" font-size=\"12\" font-weight=\"bold\">=XLOOKUP(B2, Master!B:B, Master!A:A, \"Not Found\")</text>\n  <text x=\"34\" y=\"210\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"11\">VLOOKUP sirf RIGHT dekh sakta hai; XLOOKUP LEFT-RIGHT dono dekhta hai + built-in Not Found!</text>\n</svg>"
    },
    {
      "id": "xl_pivot",
      "title": "Pivot Tables, Slicers & Executive Excel Dashboard",
      "level": "Job-Ready",
      "timeMins": 15,
      "hinglish": "50,000 rows ka summary bina ek bhi formula likhe 10 second mein banana ho, toh Pivot Table use karein! Bas 4 boxes samajh lo: Rows (left list), Columns (top headers), Values (jiska total/count chahiye), aur Filters/Slicers (clickable buttons).",
      "english": "Pivot Tables summarize large transactional datasets dynamically via drag-and-drop grouping, multi-level hierarchies, % of Grand Total calculations, and interactive Slicers. Connecting multiple Pivot Charts to shared Slicers creates an executive-ready interactive Excel dashboard.",
      "indianCase": "Retail chain ke 1 saal ke billing data se City-wise × Payment Mode (UPI vs Card) monthly revenue dashboard banana.",
      "syntax": "1. Click inside table → Insert → PivotTable (Alt + N + V)\n2. Drag City → Rows | Payment → Columns | Sales → Values\n3. PivotTable Analyze → Insert Slicer (Year, Category)",
      "ioTable": [
        [
          "City",
          "UPI Sales",
          "Card Sales",
          "Grand Total"
        ],
        [
          "Delhi",
          "₹4.2L",
          "₹1.8L",
          "₹6.0L"
        ],
        [
          "Mumbai",
          "₹5.1L",
          "₹2.4L",
          "₹7.5L"
        ]
      ],
      "microWin": "Apni practice CSV par 1 Pivot Table banakar 'Show Values As → % of Grand Total' try karein.",
      "interviewQ": "Q: Source data update karne par Pivot Table khud update kyun nahi hota? — Ans: Pivot Table memory cache par chalta hai; naye data ke liye Right-click → Refresh (ya Alt+F5) karna hota hai, aur data ko Ctrl+T Table mein rakhna best practice hai.",
      "svg": "<svg viewBox=\"0 0 640 225\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;border-radius:10px;background:#0b122b;border:1px solid #1e3a5f;\">\n  <text x=\"20\" y=\"26\" fill=\"#5eead4\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\">PIVOT TABLE 4-BOX DRAG &amp; DROP MAP (50,000 ROWS → 1 SUMMARY)</text>\n  <!-- 4 Quadrants -->\n  <rect x=\"20\" y=\"42\" width=\"145\" height=\"68\" rx=\"8\" fill=\"#1e293b\" stroke=\"#38bdf8\"/>\n  <text x=\"32\" y=\"60\" fill=\"#38bdf8\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">1. FILTERS</text>\n  <text x=\"32\" y=\"80\" fill=\"#e2e8f0\" font-family=\"sans-serif\" font-size=\"11\">Year = 2026</text>\n  <text x=\"32\" y=\"96\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">(Poore report ka filter)</text>\n\n  <rect x=\"175\" y=\"42\" width=\"145\" height=\"68\" rx=\"8\" fill=\"#1e293b\" stroke=\"#a78bfa\"/>\n  <text x=\"187\" y=\"60\" fill=\"#a78bfa\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">2. COLUMNS</text>\n  <text x=\"187\" y=\"80\" fill=\"#e2e8f0\" font-family=\"sans-serif\" font-size=\"11\">Category (UPI/Card)</text>\n  <text x=\"187\" y=\"96\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">(Upar ki headings)</text>\n\n  <rect x=\"20\" y=\"120\" width=\"145\" height=\"68\" rx=\"8\" fill=\"#1e293b\" stroke=\"#34d399\"/>\n  <text x=\"32\" y=\"138\" fill=\"#34d399\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">3. ROWS</text>\n  <text x=\"32\" y=\"158\" fill=\"#e2e8f0\" font-family=\"sans-serif\" font-size=\"11\">City (Delhi, Pune)</text>\n  <text x=\"32\" y=\"174\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">(Left side ki list)</text>\n\n  <rect x=\"175\" y=\"120\" width=\"145\" height=\"68\" rx=\"8\" fill=\"#1e293b\" stroke=\"#facc15\"/>\n  <text x=\"187\" y=\"138\" fill=\"#facc15\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">4. VALUES (Σ)</text>\n  <text x=\"187\" y=\"158\" fill=\"#e2e8f0\" font-family=\"sans-serif\" font-size=\"11\">Sum of Sales ₹</text>\n  <text x=\"187\" y=\"174\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">(Numbers: Sum/Count)</text>\n\n  <!-- Arrow to Output -->\n  <text x=\"330\" y=\"120\" fill=\"#fde047\" font-size=\"22\" font-weight=\"bold\">➔</text>\n  <rect x=\"360\" y=\"42\" width=\"260\" height=\"146\" rx=\"8\" fill=\"#0f172a\" stroke=\"#14b8a6\" stroke-width=\"1.5\"/>\n  <text x=\"374\" y=\"64\" fill=\"#5eead4\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">Instant Executive Output</text>\n  <text x=\"374\" y=\"90\" fill=\"#94a3b8\" font-family=\"monospace\" font-size=\"11\">City   | UPI ₹  | Card ₹ | Total</text>\n  <line x1=\"370\" y1=\"98\" x2=\"610\" y2=\"98\" stroke=\"#334155\"/>\n  <text x=\"374\" y=\"118\" fill=\"#e2e8f0\" font-family=\"monospace\" font-size=\"11\">Delhi  | 4.2L   | 1.8L   | 6.0L</text>\n  <text x=\"374\" y=\"138\" fill=\"#e2e8f0\" font-family=\"monospace\" font-size=\"11\">Mumbai | 5.1L   | 2.4L   | 7.5L</text>\n  <text x=\"374\" y=\"158\" fill=\"#e2e8f0\" font-family=\"monospace\" font-size=\"11\">Pune   | 2.9L   | 1.1L   | 4.0L</text>\n  <text x=\"374\" y=\"178\" fill=\"#fde047\" font-family=\"monospace\" font-size=\"11\" font-weight=\"bold\">TOTAL  | 12.2L  | 5.3L   | 17.5L</text>\n  <text x=\"20\" y=\"210\" fill=\"#99f6e4\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\">Shortcut: Click inside table → Alt + N + V → Enter | Data change hone par Right-Click → Refresh!</text>\n</svg>"
    },
    {
      "id": "xl_text_pro",
      "title": "Power Functions: SUMPRODUCT, IFS, TEXTSPLIT, TEXTJOIN & Data Validation",
      "level": "Core",
      "timeMins": 12,
      "hinglish": "Jab multiple IF lagane se formula ganda ho jaye toh `IFS()` use karein. Qty × Price ko bina helper column banaye seedha total nikalna ho toh `SUMPRODUCT(Qty, Price)` magic karta hai! Aur Text todne-jodne ke liye `LEFT`, `RIGHT`, `MID`, `TEXTSPLIT`, `TEXTJOIN` aur `Ctrl+E` (Flash Fill) office mein roz kaam aate hain.",
      "english": "Modern Excel functions replace clunky nested formulas: IFS evaluates multiple conditions cleanly, SUMPRODUCT performs row-wise array multiplication and conditional counting without helper columns, and TEXTSPLIT/TEXTJOIN parse messy strings cleanly. Data Validation restricts user inputs (dropdowns, date rules) to prevent dirty data at entry.",
      "indianCase": "Invoice sheet mein 500 items ki Qty × Unit Price ka seedha Grand Total nikalna bina extra column add kiye (`=SUMPRODUCT(D2:D501, E2:E501)`).",
      "syntax": "=SUMPRODUCT(D2:D11, E2:E11)\n=SUMPRODUCT((B2:B11=\"North\") * F2:F11)\n=IFS(A2>=90,\"A\", A2>=75,\"B\", TRUE,\"C\")\n=TEXTJOIN(\", \", TRUE, A2:A5)",
      "ioTable": [
        [
          "Function",
          "Kaam (Use Case)",
          "Example Result"
        ],
        [
          "SUMPRODUCT",
          "Row-by-row multiply & sum",
          "Qty×Price = ₹9,310"
        ],
        [
          "IFS",
          "Clean multi-condition grade",
          "Score 82 → 'B'"
        ],
        [
          "TEXTJOIN",
          "Ignore blanks & join text",
          "'Delhi, Mumbai, Pune'"
        ]
      ],
      "microWin": "Excel mein Data → Data Validation → List se 30 second mein City dropdown banakar dekhein!",
      "interviewQ": "Q: CONCAT aur TEXTJOIN mein kya farq hai? — Ans: CONCAT blank cells ko skip nahi karta aur separator nahi deta; TEXTJOIN custom delimiter (jaise ', ') deta hai aur empty cells ignore kar sakta hai.",
      "svg": ""
    },
    {
      "id": "xl_vs_pbi",
      "title": "Excel vs Power BI — Kab Kya Use Karna Hai? (Interview Decision Matrix)",
      "level": "Job-Ready",
      "timeMins": 8,
      "hinglish": "Excel aur Power BI dushman nahi, best friends hain! Chhota/medium data (<1 lakh rows), quick ad-hoc calculations, aur manual entry ke liye Excel best hai. Lakhon-crore rows, multiple tables (SQL+CSV), automatic daily refresh aur interactive CEO dashboards ke liye Power BI king hai.",
      "english": "Excel excels at ad-hoc financial modeling, quick data exploration, and tabular editing up to ~1M rows. Power BI handles multi-million-row relational models via VertiPaq compression, automates Power Query ETL refreshes, enforces Row-Level Security, and delivers interactive visual dashboards at scale.",
      "indianCase": "Monthly GST reconciliation sheet Excel mein banti hai; jabki 12 months × 50 stores ka automated sales dashboard Power BI mein banta hai.",
      "syntax": "Quick Rule:\n• Raw entry / Ad-hoc / What-If / <1L rows ➔ Excel\n• Multi-table / Auto-Refresh / Interactive CEO KPI / >1L rows ➔ Power BI",
      "ioTable": [
        [
          "Factor",
          "Excel",
          "Power BI"
        ],
        [
          "Data Scale",
          "Small–Medium (~1M max)",
          "Millions of rows (Compressed)"
        ],
        [
          "Refresh",
          "Mostly manual",
          "Scheduled Auto-Refresh"
        ],
        [
          "Best Use",
          "Modeling & Ad-hoc",
          "Interactive Executive Dashboards"
        ]
      ],
      "microWin": "Interview mein bolo: 'Main Excel quick exploration aur ad-hoc checks ke liye, aur Power BI automated multi-table dashboards ke liye use karti hoon.'",
      "interviewQ": "Q: Kya Power BI Excel ko completely replace kar dega? — Ans: Nahi — Excel ad-hoc cell-level modeling aur financial sheets mein unbeatable hai; Power BI reporting aur BI automation ke liye hai.",
      "svg": ""
    }
  ],
  "situations": [
    {
      "situation": "VLOOKUP / XLOOKUP mein #N/A aa raha hai jabki value samne dikh rahi hai",
      "why": "90% baar extra hidden space hota hai ya ek side Number hai aur doosri side Text.",
      "fix": "Dono columns par TRIM() lagayein aur Text-stored numbers ko Value() ya Text-to-Columns → Finish se number mein badlein.",
      "code": "=XLOOKUP(TRIM(A2), TRIM(B:B), C:C, \"Missing\")"
    },
    {
      "situation": "Formula drag karte hi #DIV/0! error poori report kharab kar raha hai",
      "why": "Denominator cell 0 ya blank hai (jaise 0 sales wale din profit % nikalna).",
      "fix": "Formula ko IFERROR() ke andar wrap kar dein taaki 0 ya dash dikhe.",
      "code": "=IFERROR(D2/C2, 0)"
    },
    {
      "situation": "#REF! error dikh raha hai",
      "why": "Jis row ya column ko formula refer kar raha tha woh delete ho gaya hai.",
      "fix": "Turant Ctrl+Z dabakar undo karein, aur future mein XLOOKUP/Table headers use karein.",
      "code": "Ctrl + Z (Undo) → Use Structured Table [@Sales]"
    },
    {
      "situation": "#VALUE! error aa raha hai SUM/Multiply karte waqt",
      "why": "Kisi number cell mein text, '₹' symbol, ya space ghusa hua hai.",
      "fix": "Ctrl+H (Find & Replace) se '₹' ya text hatayein, ya SUM() use karein (jo text ignore karta hai).",
      "code": "=SUM(B2:B50)  /* + sign ki jagah SUM use karein */"
    },
    {
      "situation": "#NAME? error aa raha hai",
      "why": "Formula ki spelling galat hai ya text ko double quotes \"\" mein nahi likha.",
      "fix": "Spelling check karein (jaise VLOOKP → VLOOKUP) aur text ko quotes mein daalein.",
      "code": "=IF(A2=\"Delhi\", \"North\", \"Other\")"
    },
    {
      "situation": "Dates 'DD-MM-YYYY' mein hain par Excel unhe sort ya group nahi kar raha",
      "why": "Excel ne unhe text samajh liya hai (US vs Indian date mismatch).",
      "fix": "Column select karein → Data → Text to Columns → Next → Next → Date: DMY → Finish.",
      "code": "Data → Text to Columns → DMY"
    },
    {
      "situation": "Pivot Table mein naya add kiya hua data nahi aa raha",
      "why": "Pivot range fixed thi (A1:F500) aur aapne Row 501 add ki.",
      "fix": "Raw data ko pehle Ctrl+T se Official Excel Table banayein, phir Pivot → Refresh All dabao.",
      "code": "Ctrl + T (Excel Table) + Alt + F5 (Refresh)"
    },
    {
      "situation": "1 lakh rows wali Excel file hang ya slow ho rahi hai",
      "why": "Volatile formulas (OFFSET/INDIRECT), poori column formatting, ya XLSB use na karna.",
      "fix": "Formulas ko Paste Values (Ctrl+Alt+V → V) karein jahan static chahiye, aur file ko .xlsb (Binary) mein save karein.",
      "code": "Save As → Excel Binary Workbook (.xlsb)"
    }
  ]
};

window.SQL_UNIVERSE_COURSES = window.CELESTIA_COURSES;
