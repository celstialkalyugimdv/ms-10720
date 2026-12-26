// DATA ANALYTICS UNIVERSE v8 — Deduplicated & Cross-Verified Course Module: Module 2: SQL Mastery (MySQL)
// Synthesized from 234 study screenshots (0 duplicates, Dual-Language + SVGs)
window.CELESTIA_COURSES = window.CELESTIA_COURSES || {};
window.CELESTIA_COURSES["sql"] = {
  "id": "sql",
  "title": "Module 2: SQL Mastery (MySQL)",
  "short": "SQL",
  "icon": "🗄️",
  "accent": "#8b5cf6",
  "phaseDays": "Days 22–35",
  "calmNote": "SQL bilkul aasaan English sentences jaisa hai! Bas 6 keywords yaad rakho: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY—poori company ka data aapke control mein hoga.",
  "topics": [
    {
      "id": "sql_order",
      "title": "Database Keys & Exact SQL Execution Order",
      "level": "Absolute Zero",
      "timeMins": 12,
      "hinglish": "Hum query SELECT se likhna shuru karte hain, par database dimaag mein sabse pehle FROM aur WHERE chalata hai! Primary Key har row ka unique Aadhaar number hai (no duplicate, no NULL), aur Foreign Key doosri table se rishta jodti hai.",
      "english": "Relational databases enforce data integrity using Primary Keys (unique, non-null row identifiers) and Foreign Keys (referential links). Understanding SQL's logical execution order (FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT) explains why column aliases work in ORDER BY but not in WHERE.",
      "indianCase": "Hospital database mein `patients(patient_id PK)` aur `bills(bill_id PK, patient_id FK)` ko link karke Delhi ke ₹5,000+ bills nikalna.",
      "syntax": "SELECT dept, SUM(bill_amt) AS total_rev\nFROM hospital_bills\nWHERE city = 'Delhi'\nGROUP BY dept\nHAVING SUM(bill_amt) > 50000\nORDER BY total_rev DESC\nLIMIT 5;",
      "ioTable": [
        [
          "Clause",
          "Kaam (Purpose)",
          "Runs At Step"
        ],
        [
          "FROM/JOIN",
          "Tables load karna",
          "Step 1"
        ],
        [
          "WHERE",
          "Rows filter karna",
          "Step 2"
        ],
        [
          "GROUP BY",
          "Category buckets",
          "Step 3"
        ],
        [
          "HAVING",
          "Groups filter karna",
          "Step 4"
        ],
        [
          "SELECT",
          "Output columns",
          "Step 5"
        ]
      ],
      "microWin": "Labs tab mein WHERE aur GROUP BY wali preset query chala kar city ko 'Mumbai' badal kar test karein.",
      "interviewQ": "Q: WHERE aur HAVING mein kya farq hai? — Ans: WHERE raw rows ko GROUP BY se pehle filter karta hai (no SUM/COUNT); HAVING aggregated groups ko GROUP BY ke baad filter karta hai.",
      "svg": "<svg viewBox=\"0 0 640 220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;border-radius:10px;background:#0b122b;border:1px solid #312e81;\">\n  <text x=\"20\" y=\"26\" fill=\"#c4b5fd\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\">SQL EXECUTION ORDER (DATABASE ASLI MEIN KIS ORDER MEIN CHALATA HAI)</text>\n  <!-- Boxes Row 1 -->\n  <rect x=\"20\" y=\"46\" width=\"135\" height=\"52\" rx=\"8\" fill=\"#1e1b4b\" stroke=\"#818cf8\"/>\n  <text x=\"32\" y=\"66\" fill=\"#fde047\" font-family=\"monospace\" font-size=\"12\" font-weight=\"bold\">1. FROM / JOIN</text>\n  <text x=\"32\" y=\"84\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"10\">Tables load &amp; jorna</text>\n\n  <text x=\"160\" y=\"76\" fill=\"#5eead4\" font-size=\"16\">➔</text>\n  <rect x=\"178\" y=\"46\" width=\"135\" height=\"52\" rx=\"8\" fill=\"#1e1b4b\" stroke=\"#38bdf8\"/>\n  <text x=\"190\" y=\"66\" fill=\"#38bdf8\" font-family=\"monospace\" font-size=\"12\" font-weight=\"bold\">2. WHERE</text>\n  <text x=\"190\" y=\"84\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"10\">Raw rows filter karo</text>\n\n  <text x=\"318\" y=\"76\" fill=\"#5eead4\" font-size=\"16\">➔</text>\n  <rect x=\"336\" y=\"46\" width=\"135\" height=\"52\" rx=\"8\" fill=\"#1e1b4b\" stroke=\"#34d399\"/>\n  <text x=\"348\" y=\"66\" fill=\"#34d399\" font-family=\"monospace\" font-size=\"12\" font-weight=\"bold\">3. GROUP BY</text>\n  <text x=\"348\" y=\"84\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"10\">Buckets banao</text>\n\n  <text x=\"476\" y=\"76\" fill=\"#5eead4\" font-size=\"16\">➔</text>\n  <rect x=\"494\" y=\"46\" width=\"128\" height=\"52\" rx=\"8\" fill=\"#1e1b4b\" stroke=\"#fb7185\"/>\n  <text x=\"506\" y=\"66\" fill=\"#fb7185\" font-family=\"monospace\" font-size=\"12\" font-weight=\"bold\">4. HAVING</text>\n  <text x=\"506\" y=\"84\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"10\">Groups filter karo</text>\n\n  <!-- Boxes Row 2 -->\n  <rect x=\"20\" y=\"122\" width=\"175\" height=\"52\" rx=\"8\" fill=\"#064e3b\" stroke=\"#34d399\"/>\n  <text x=\"32\" y=\"142\" fill=\"#6ee7b7\" font-family=\"monospace\" font-size=\"12\" font-weight=\"bold\">5. SELECT + DISTINCT</text>\n  <text x=\"32\" y=\"160\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"10\">Columns &amp; Alias chuno</text>\n\n  <text x=\"202\" y=\"152\" fill=\"#5eead4\" font-size=\"16\">➔</text>\n  <rect x=\"222\" y=\"122\" width=\"180\" height=\"52\" rx=\"8\" fill=\"#0f172a\" stroke=\"#facc15\"/>\n  <text x=\"234\" y=\"142\" fill=\"#fde047\" font-family=\"monospace\" font-size=\"12\" font-weight=\"bold\">6. ORDER BY</text>\n  <text x=\"234\" y=\"160\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"10\">High-to-Low sort karo</text>\n\n  <text x=\"410\" y=\"152\" fill=\"#5eead4\" font-size=\"16\">➔</text>\n  <rect x=\"430\" y=\"122\" width=\"192\" height=\"52\" rx=\"8\" fill=\"#0f172a\" stroke=\"#f472b6\"/>\n  <text x=\"442\" y=\"142\" fill=\"#f9a8d4\" font-family=\"monospace\" font-size=\"12\" font-weight=\"bold\">7. LIMIT / TOP</text>\n  <text x=\"442\" y=\"160\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"10\">Sirf Top-N rows dikhao</text>\n\n  <text x=\"20\" y=\"202\" fill=\"#fde047\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\">Interview Secret: WHERE mein SUM() isliye nahi chalta kyunki WHERE, GROUP BY se pehle run hota hai!</text>\n</svg>"
    },
    {
      "id": "sql_joins",
      "title": "All SQL JOINs (INNER, LEFT, RIGHT & Anti-Join)",
      "level": "Core",
      "timeMins": 15,
      "hinglish": "Jab Customer ka naam ek table mein aur uska Order doosri table mein ho, toh JOIN lagta hai. INNER JOIN sirf unhe dikhata hai jo dono mein hain. LEFT JOIN left table ke SAARE log rakhta hai—jinhone order nahi kiya unke aage NULL aa jata hai (inactive customers dhoondhne ka best trick!).",
      "english": "SQL JOINs combine rows across normalized tables via matching keys. INNER JOIN returns only intersecting records, LEFT JOIN preserves all records from the left table (filling non-matches with NULL), and a LEFT ANTI-JOIN (LEFT JOIN ... WHERE b.id IS NULL) efficiently identifies unmatched records such as churned or zero-order customers.",
      "indianCase": "Zomato marketing team ko un saare registered users ki list chahiye jinhone pichle 30 din mein EK BHI order nahi kiya (LEFT JOIN + WHERE o.order_id IS NULL).",
      "syntax": "SELECT c.cust_id, c.name, o.amount\nFROM customers c\nLEFT JOIN orders o ON c.cust_id = o.cust_id\nWHERE o.order_id IS NULL;  -- Zero-order customers!",
      "ioTable": [
        [
          "cust_id",
          "name",
          "o.amount (LEFT JOIN)"
        ],
        [
          "C01",
          "Aarav",
          "₹1,200"
        ],
        [
          "C02",
          "Riya",
          "NULL (No Order!)"
        ]
      ],
      "microWin": "Hamesha table aliases use karein (`customers c`, `orders o`) taaki query chhoti aur clean dikhe.",
      "interviewQ": "Q: INNER JOIN mein rows kabhi original table se ZYADA kaise aa jati hain? — Ans: Jab right table mein join key duplicate ho (1-to-Many ya Many-to-Many match), toh row multiplication (fan-out) ho jata hai.",
      "svg": "<svg viewBox=\"0 0 640 220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;border-radius:10px;background:#0b122b;border:1px solid #312e81;\">\n  <text x=\"20\" y=\"26\" fill=\"#c4b5fd\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\">SQL JOINS VISUAL GUIDE — CUSTOMERS (A) &amp; ORDERS (B)</text>\n  <!-- INNER JOIN -->\n  <rect x=\"18\" y=\"42\" width=\"142\" height=\"145\" rx=\"8\" fill=\"#0f172a\" stroke=\"#334155\"/>\n  <circle cx=\"72\" cy=\"95\" r=\"30\" fill=\"rgba(56,189,248,0.22)\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n  <circle cx=\"106\" cy=\"95\" r=\"30\" fill=\"rgba(52,211,153,0.22)\" stroke=\"#34d399\" stroke-width=\"2\"/>\n  <ellipse cx=\"89\" cy=\"95\" rx=\"13\" ry=\"24\" fill=\"#fde047\" opacity=\"0.85\"/>\n  <text x=\"36\" y=\"148\" fill=\"#fde047\" font-family=\"monospace\" font-size=\"12\" font-weight=\"bold\">INNER JOIN</text>\n  <text x=\"28\" y=\"166\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"10\">Sirf common match</text>\n  <text x=\"28\" y=\"179\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"9.5\">Rows: Jinhone order kiya</text>\n\n  <!-- LEFT JOIN -->\n  <rect x=\"172\" y=\"42\" width=\"142\" height=\"145\" rx=\"8\" fill=\"#0f172a\" stroke=\"#334155\"/>\n  <circle cx=\"226\" cy=\"95\" r=\"30\" fill=\"#38bdf8\" opacity=\"0.72\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n  <circle cx=\"260\" cy=\"95\" r=\"30\" fill=\"rgba(52,211,153,0.12)\" stroke=\"#34d399\" stroke-width=\"2\"/>\n  <text x=\"195\" y=\"148\" fill=\"#38bdf8\" font-family=\"monospace\" font-size=\"12\" font-weight=\"bold\">LEFT JOIN</text>\n  <text x=\"182\" y=\"166\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"10\">Saare A + match B</text>\n  <text x=\"182\" y=\"179\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"9.5\">Unmatched B = NULL</text>\n\n  <!-- RIGHT JOIN -->\n  <rect x=\"326\" y=\"42\" width=\"142\" height=\"145\" rx=\"8\" fill=\"#0f172a\" stroke=\"#334155\"/>\n  <circle cx=\"380\" cy=\"95\" r=\"30\" fill=\"rgba(56,189,248,0.12)\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n  <circle cx=\"414\" cy=\"95\" r=\"30\" fill=\"#34d399\" opacity=\"0.72\" stroke=\"#34d399\" stroke-width=\"2\"/>\n  <text x=\"346\" y=\"148\" fill=\"#34d399\" font-family=\"monospace\" font-size=\"12\" font-weight=\"bold\">RIGHT JOIN</text>\n  <text x=\"336\" y=\"166\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"10\">Saare B + match A</text>\n  <text x=\"336\" y=\"179\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"9.5\">Unmatched A = NULL</text>\n\n  <!-- LEFT ANTI (NO ORDERS) -->\n  <rect x=\"480\" y=\"42\" width=\"142\" height=\"145\" rx=\"8\" fill=\"#0f172a\" stroke=\"#334155\"/>\n  <circle cx=\"534\" cy=\"95\" r=\"30\" fill=\"#fb7185\" opacity=\"0.75\" stroke=\"#fb7185\" stroke-width=\"2\"/>\n  <circle cx=\"568\" cy=\"95\" r=\"30\" fill=\"#0f172a\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"3,2\"/>\n  <text x=\"492\" y=\"148\" fill=\"#fb7185\" font-family=\"monospace\" font-size=\"11.5\" font-weight=\"bold\">LEFT + IS NULL</text>\n  <text x=\"490\" y=\"166\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"10\">Sirf unmatched A</text>\n  <text x=\"490\" y=\"179\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"9.5\">Zero-order customers!</text>\n\n  <text x=\"20\" y=\"207\" fill=\"#a7f3d0\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\">Real Office Use: 85% time LEFT JOIN use hota hai taaki main customer list ka ek bhi record gayab na ho.</text>\n</svg>"
    },
    {
      "id": "sql_case",
      "title": "CASE WHEN Business Buckets & NULL Mastery",
      "level": "Core",
      "timeMins": 10,
      "hinglish": "Excel ke IF() ka SQL bhai hai CASE WHEN! Isse aap numbers ko business labels (High/Medium/Low) mein baant sakte hain. Aur yaad rakhein: SQL mein NULL matlab 'unknown', isliye kabhi `= NULL` nahi likhte—hamesha `IS NULL` ya `COALESCE(col, 0)` likhte hain.",
      "english": "CASE WHEN enables conditional bucketing and pivot-style conditional aggregations (SUM(CASE WHEN ...)) directly inside SQL. Because NULL represents an unknown state, equality checks fail (= NULL yields UNKNOWN); always use IS NULL / IS NOT NULL and COALESCE() to substitute safe defaults.",
      "indianCase": "UPI transactions ko amount ke hisaab se 'Micro (<₹500)', 'Mid (₹500-5000)', aur 'High (>₹5000)' buckets mein baant kar count nikalna.",
      "syntax": "SELECT\n  CASE\n    WHEN amount > 5000 THEN 'High'\n    WHEN amount >= 500 THEN 'Mid'\n    ELSE 'Micro'\n  END AS txn_tier,\n  COUNT(*) AS total_txns,\n  COALESCE(SUM(discount), 0) AS total_disc\nFROM upi_txns\nGROUP BY 1;",
      "ioTable": [
        [
          "txn_tier",
          "total_txns",
          "total_disc"
        ],
        [
          "High",
          "140",
          "₹12,400"
        ],
        [
          "Mid",
          "890",
          "₹4,500"
        ],
        [
          "Micro",
          "2,410",
          "₹0"
        ]
      ],
      "microWin": "Yaad rakho: `COALESCE(discount, 0)` har NULL ko 0 bana deta hai taaki calculation kabhi break na ho.",
      "interviewQ": "Q: COUNT(*) aur COUNT(column_name) mein kya difference hai? — Ans: COUNT(*) saari rows ginta hai (NULL samet); COUNT(column_name) sirf non-NULL values ginta hai.",
      "svg": ""
    },
    {
      "id": "sql_window",
      "title": "CTEs (WITH Clause) & Window Functions (RANK, Running Total)",
      "level": "Job-Ready",
      "timeMins": 15,
      "hinglish": "Interview ka sabse favourite sawaal: 'Har city ke Top 3 highest-paying customers nikalo!' GROUP BY rows ko chipka deta hai, par Window Functions (`OVER (PARTITION BY ... ORDER BY ...)`) har row ko zinda rakh kar uske saamne Rank ya Running Total likh dete hain. CTE (`WITH`) query ko 2 simple steps mein tod kar crystal clear bana deta hai.",
      "english": "Common Table Expressions (CTEs) improve readability by breaking complex logic into named temporary result sets. Window functions compute rankings (ROW_NUMBER, RANK, DENSE_RANK), running totals (SUM() OVER), and period comparisons (LAG/LEAD) across partitions without collapsing row granularity.",
      "indianCase": "Har state ke Top-2 highest selling stores aur month-over-month (MoM) revenue growth nikalna.",
      "syntax": "WITH ranked_sales AS (\n  SELECT city, customer, SUM(amount) AS spend,\n         DENSE_RANK() OVER (PARTITION BY city ORDER BY SUM(amount) DESC) AS rnk\n  FROM sales\n  GROUP BY city, customer\n)\nSELECT * FROM ranked_sales WHERE rnk <= 3;",
      "ioTable": [
        [
          "Scores",
          "ROW_NUMBER",
          "RANK",
          "DENSE_RANK"
        ],
        [
          "100",
          "1",
          "1",
          "1"
        ],
        [
          "90",
          "2",
          "2",
          "2"
        ],
        [
          "90",
          "3",
          "2",
          "2"
        ],
        [
          "80",
          "4",
          "4 (Gap!)",
          "3 (No Gap!)"
        ]
      ],
      "microWin": "Interview tip: 2nd highest salary ya Top-3 ke liye hamesha DENSE_RANK() bolo taaki tie hone par rank skip na ho!",
      "interviewQ": "Q: ROW_NUMBER, RANK aur DENSE_RANK mein difference? — Ans: Ties (90, 90) par ROW_NUMBER 2,3 deta hai; RANK 2,2 dekar 3 skip (next 4) karta hai; DENSE_RANK 2,2 dekar next 3 deta hai.",
      "svg": ""
    },
    {
      "id": "sql_cmds_ops",
      "title": "SQL Command Types (DDL/DML/DQL/TCL/DCL) & Filtering Operators",
      "level": "Absolute Zero",
      "timeMins": 12,
      "hinglish": "SQL ke saare commands 5 families mein bante hain: DDL (table ka structure), DML (data insert/update/delete), DQL (SELECT — jo analyst 90% use karta hai), TCL (COMMIT/ROLLBACK), aur DCL (GRANT/REVOKE). Filtering mein `IN`, `BETWEEN`, `LIKE '%pattern%'`, aur `IS NULL` roz use hote hain.",
      "english": "SQL commands are categorized into DDL (CREATE, ALTER, DROP, TRUNCATE), DML (INSERT, UPDATE, DELETE), DQL (SELECT), TCL (COMMIT, ROLLBACK, SAVEPOINT), and DCL (GRANT, REVOKE). Filtering operators (=, <>, IN, BETWEEN, LIKE with % and _ wildcards, and IS NULL) refine datasets precisely before aggregation.",
      "indianCase": "Customer table se sirf 'A' se start hone wale (`LIKE 'A%'`) ya ₹10,000–₹50,000 (`BETWEEN`) ke Delhi/Pune (`IN`) orders nikalna.",
      "syntax": "SELECT name, city, amount FROM orders\nWHERE city IN ('Delhi', 'Pune')\n  AND amount BETWEEN 10000 AND 50000\n  AND name LIKE 'A%'\n  AND phone IS NOT NULL;",
      "ioTable": [
        [
          "Operator",
          "Meaning",
          "Example"
        ],
        [
          "IN (...)",
          "Multiple exact matches",
          "city IN ('Delhi','Pune')"
        ],
        [
          "LIKE 'A%'",
          "Starts with A (% = any chars)",
          "Aarav, Ananya"
        ],
        [
          "LIKE '_a%'",
          "2nd letter is 'a' (_ = 1 char)",
          "Rahul, Madhav"
        ]
      ],
      "microWin": "Yaad rakho: `BETWEEN` inclusive hota hai (dono start & end values include hoti hain).",
      "interviewQ": "Q: DELETE, TRUNCATE aur DROP mein kya difference hai? — Ans: DELETE DML hai (WHERE ke saath specific rows hatata hai, Rollback possible); TRUNCATE DDL hai (saari rows turant empty karta hai, structure rehta hai); DROP poori table hi delete kar deta hai.",
      "svg": "<svg viewBox=\"0 0 640 215\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;border-radius:12px;background:#fdfaf3;border:2px solid #d6cbb8;\">\n  <rect x=\"0\" y=\"0\" width=\"22\" height=\"215\" fill=\"#1e293b\"/>\n  <circle cx=\"11\" cy=\"24\" r=\"5\" fill=\"#f8fafc\"/><circle cx=\"11\" cy=\"60\" r=\"5\" fill=\"#f8fafc\"/><circle cx=\"11\" cy=\"96\" r=\"5\" fill=\"#f8fafc\"/><circle cx=\"11\" cy=\"132\" r=\"5\" fill=\"#f8fafc\"/><circle cx=\"11\" cy=\"168\" r=\"5\" fill=\"#f8fafc\"/><circle cx=\"11\" cy=\"198\" r=\"5\" fill=\"#f8fafc\"/>\n  <text x=\"38\" y=\"28\" fill=\"#1e293b\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"900\">5 TYPES OF SQL COMMANDS (INTERVIEW FAVORITE)</text>\n  <rect x=\"36\" y=\"42\" width=\"110\" height=\"125\" rx=\"8\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.5\"/>\n  <text x=\"56\" y=\"62\" fill=\"#b91c1c\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">DDL (Structure)</text>\n  <text x=\"46\" y=\"84\" fill=\"#1e293b\" font-family=\"monospace\" font-size=\"11\">• CREATE</text>\n  <text x=\"46\" y=\"102\" fill=\"#1e293b\" font-family=\"monospace\" font-size=\"11\">• ALTER</text>\n  <text x=\"46\" y=\"120\" fill=\"#1e293b\" font-family=\"monospace\" font-size=\"11\">• DROP</text>\n  <text x=\"46\" y=\"138\" fill=\"#1e293b\" font-family=\"monospace\" font-size=\"11\">• TRUNCATE</text>\n\n  <rect x=\"154\" y=\"42\" width=\"110\" height=\"125\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/>\n  <text x=\"176\" y=\"62\" fill=\"#b45309\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">DML (Data)</text>\n  <text x=\"164\" y=\"84\" fill=\"#1e293b\" font-family=\"monospace\" font-size=\"11\">• INSERT</text>\n  <text x=\"164\" y=\"102\" fill=\"#1e293b\" font-family=\"monospace\" font-size=\"11\">• UPDATE</text>\n  <text x=\"164\" y=\"120\" fill=\"#1e293b\" font-family=\"monospace\" font-size=\"11\">• DELETE</text>\n  <text x=\"164\" y=\"148\" fill=\"#78350f\" font-family=\"sans-serif\" font-size=\"9.5\">(Row level)</text>\n\n  <rect x=\"272\" y=\"42\" width=\"110\" height=\"125\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#22c55e\" stroke-width=\"1.5\"/>\n  <text x=\"292\" y=\"62\" fill=\"#15803d\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">DQL (Query)</text>\n  <text x=\"282\" y=\"88\" fill=\"#1e293b\" font-family=\"monospace\" font-size=\"12\" font-weight=\"bold\">• SELECT</text>\n  <text x=\"282\" y=\"114\" fill=\"#166534\" font-family=\"sans-serif\" font-size=\"10\">Analysts use</text>\n  <text x=\"282\" y=\"130\" fill=\"#166534\" font-family=\"sans-serif\" font-size=\"10\">this 90% time!</text>\n\n  <rect x=\"390\" y=\"42\" width=\"110\" height=\"125\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#3b82f6\" stroke-width=\"1.5\"/>\n  <text x=\"408\" y=\"62\" fill=\"#1d4ed8\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">TCL (Safe)</text>\n  <text x=\"400\" y=\"84\" fill=\"#1e293b\" font-family=\"monospace\" font-size=\"11\">• COMMIT</text>\n  <text x=\"400\" y=\"102\" fill=\"#1e293b\" font-family=\"monospace\" font-size=\"11\">• ROLLBACK</text>\n  <text x=\"400\" y=\"120\" fill=\"#1e293b\" font-family=\"monospace\" font-size=\"11\">• SAVEPOINT</text>\n\n  <rect x=\"508\" y=\"42\" width=\"116\" height=\"125\" rx=\"8\" fill=\"#f3e8ff\" stroke=\"#a855f7\" stroke-width=\"1.5\"/>\n  <text x=\"524\" y=\"62\" fill=\"#7e22ce\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">DCL (Access)</text>\n  <text x=\"518\" y=\"84\" fill=\"#1e293b\" font-family=\"monospace\" font-size=\"11\">• GRANT</text>\n  <text x=\"518\" y=\"102\" fill=\"#1e293b\" font-family=\"monospace\" font-size=\"11\">• REVOKE</text>\n  <text x=\"518\" y=\"132\" fill=\"#6b21a8\" font-family=\"sans-serif\" font-size=\"9.5\">(Admin perms)</text>\n\n  <rect x=\"36\" y=\"176\" width=\"588\" height=\"28\" rx=\"6\" fill=\"#0f172a\"/>\n  <text x=\"48\" y=\"194\" fill=\"#fde047\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\">DELETE = row-by-row (Rollback OK) | TRUNCATE = saari rows saaf (Fast) | DROP = poori table khatam!</text>\n</svg>"
    },
    {
      "id": "sql_subq_views_idx",
      "title": "Subqueries, EXISTS, Views, Indexes, EXPLAIN & ACID Transactions",
      "level": "Job-Ready",
      "timeMins": 15,
      "hinglish": "Query ke andar ek aur query = Subquery! `EXISTS` tab fast hota hai jab sirf check karna ho ki matching record hai ya nahi. **View** ek saved virtual table hai taaki bar-bar lambi query na likhni pade. **Index** kitab ke index page jaisa hai jo search 100x tez karta hai (par insert thoda slow). **Transaction (ACID)** bank transfer jaisa hai—ya toh poora paise kat kar credit hon (`COMMIT`), ya fail hone par sab wapas (`ROLLBACK`)!",
      "english": "Subqueries (scalar, IN, correlated EXISTS) nest queries for dynamic filtering. Views store reusable virtual SELECT definitions, Indexes (B-Tree) accelerate lookups verified via EXPLAIN execution plans, and ACID Transactions (Atomicity, Consistency, Isolation, Durability) guarantee all-or-nothing database integrity via COMMIT and ROLLBACK.",
      "indianCase": "UPI payment mein sender account se ₹500 katna aur receiver mein add hona — dono ek ACID Transaction mein hote hain; agar server gira toh ROLLBACK sab safe rakhta hai.",
      "syntax": "CREATE VIEW v_city_sales AS\n  SELECT city, SUM(amount) rev FROM orders GROUP BY city;\n\nCREATE INDEX idx_orders_cust ON orders(cust_id);\nEXPLAIN SELECT * FROM orders WHERE cust_id = 101;\n\nSTART TRANSACTION;\n  UPDATE accounts SET bal = bal - 500 WHERE id = 1;\n  UPDATE accounts SET bal = bal + 500 WHERE id = 2;\nCOMMIT; -- ya error par ROLLBACK;",
      "ioTable": [
        [
          "Concept",
          "Kya Hota Hai",
          "Analyst Benefit"
        ],
        [
          "View",
          "Saved virtual query",
          "Clean reusable KPI layer"
        ],
        [
          "Index",
          "Fast lookup pointer",
          "10x–100x faster WHERE/JOIN"
        ],
        [
          "EXPLAIN",
          "Query execution plan",
          "Pakdo ki Index use hua ya nahi"
        ],
        [
          "ACID",
          "Atomicity/Consistency/Isolation/Durability",
          "Zero half-broken payments"
        ]
      ],
      "microWin": "Correlated subquery ki jagah aksar JOIN ya CTE zyada readable aur fast hota hai — `EXPLAIN` chalakar speed check karna pro habit hai!",
      "interviewQ": "Q: Har column par Index kyun nahi bana dete? — Ans: Indexes SELECT ko fast karte hain par extra disk space lete hain aur har INSERT/UPDATE/DELETE ko slow kar dete hain.",
      "svg": ""
    }
  ],
  "situations": [
    {
      "situation": "Error: Expression not in GROUP BY clause (ONLY_FULL_GROUP_BY)",
      "why": "SELECT mein koi aisa column hai jo na SUM/COUNT ke andar hai na GROUP BY mein.",
      "fix": "SELECT ke sabhi non-aggregated columns ko GROUP BY mein exact likhein.",
      "code": "SELECT city, category, SUM(amt) FROM sales GROUP BY city, category;"
    },
    {
      "situation": "WHERE col = NULL likhne par 0 rows aa rahi hain",
      "why": "SQL mein NULL kisi ke barabar nahi hota (NULL = NULL is Unknown).",
      "fix": "Hamesha IS NULL ya IS NOT NULL use karein.",
      "code": "SELECT * FROM users WHERE phone IS NULL;"
    },
    {
      "situation": "JOIN ke baad SUM(sales) double ya triple ho gaya!",
      "why": "Right table mein same ID ki 2-3 rows thin (fan-out duplicate explosion).",
      "fix": "JOIN karne se pehle right table ko CTE mein GROUP BY karke 1-row-per-ID bana lein.",
      "code": "WITH agg_pay AS (SELECT order_id, SUM(paid) p FROM payments GROUP BY 1) ..."
    },
    {
      "situation": "WHERE SUM(amount) > 10000 par syntax error aa raha hai",
      "why": "Aggregate functions WHERE mein allowed nahi hote.",
      "fix": "GROUP BY ke baad HAVING use karein.",
      "code": "SELECT city, SUM(amount) FROM sales GROUP BY city HAVING SUM(amount) > 10000;"
    },
    {
      "situation": "Har department ki 2nd highest salary kaise nikalein?",
      "why": "Simple ORDER BY LIMIT 1 OFFSET 1 ties (same salary) par fail ho jata hai.",
      "fix": "CTE + DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) lagayein.",
      "code": "WHERE rnk = 2"
    },
    {
      "situation": "Duplicate rows table se detect kaise karein?",
      "why": "Same transaction ya email do baar upload ho gaya.",
      "fix": "GROUP BY unique columns + HAVING COUNT(*) > 1 chalayein.",
      "code": "SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;"
    },
    {
      "situation": "Month-over-Month (MoM) growth % SQL mein kaise nikalenge?",
      "why": "Pichle mahine ki value current row mein laani hai.",
      "fix": "LAG(rev) OVER (ORDER BY month) se previous month value fetch karein.",
      "code": "ROUND((rev - LAG(rev) OVER(ORDER BY m)) * 100.0 / LAG(rev) OVER(ORDER BY m), 2)"
    },
    {
      "situation": "LIKE '%abc%' query badi table par bahut slow chal rahi hai",
      "why": "Leading wildcard (%) index use nahi karne deta.",
      "fix": "Exact prefix ('abc%') ya WHERE date range lagakar pehle data chhota karein.",
      "code": "WHERE created_at >= '2026-01-01' AND name LIKE 'Del%'"
    }
  ]
};

window.SQL_UNIVERSE_COURSES = window.CELESTIA_COURSES;
