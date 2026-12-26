// DATA ANALYTICS UNIVERSE v8 — Deduplicated & Cross-Verified Course Module: Module 6: AI, GenAI, ML Evaluation & Building AI Agents
// Synthesized from 234 study screenshots (0 duplicates, Dual-Language + SVGs)
window.CELESTIA_COURSES = window.CELESTIA_COURSES || {};
window.CELESTIA_COURSES["ai"] = {
  "id": "ai",
  "title": "Module 6: AI, GenAI, ML Evaluation & Building AI Agents",
  "short": "AI & Agents",
  "icon": "🤖",
  "accent": "#ec4899",
  "phaseDays": "Days 60–70",
  "calmNote": "2026 mein AI aapko replace nahi karega—par jo analyst AI ko smartly use karna jaanta hai, uski salary aur speed 3x hoti hai! Aap bina heavy math ke AI-enabled analyst ban sakti hain.",
  "topics": [
    {
      "id": "ai_prompt",
      "title": "Pro Prompt Engineering for Analysts (R-C-T-F-G Framework)",
      "level": "Absolute Zero",
      "timeMins": 10,
      "hinglish": "AI ko 'SQL likh do' bologe toh average jawab milega. Pro Analysts 5 cheezein dete hain: Role (Senior Analyst), Context (exact column names), Task (exact KPI), Format (clean code + bullets), aur Guardrail ('numbers khud se mat banao').",
      "english": "Structured Prompt Engineering (Role, Context/Schema, Task, Output Format, Guardrails) turns LLMs into reliable co-pilots for generating complex SQL CTEs, DAX measures, regex cleaning expressions, and executive insight summaries while minimizing ambiguity.",
      "indianCase": "Company ke Telecom Churn dataset (columns: cust_id, tenure, monthly_charges, contract, churn) ke liye instant MySQL + Python EDA script banwana.",
      "syntax": "Role: Senior Data Analyst.\nSchema: orders(order_id, cust_id, city, order_date, amount_inr, status).\nTask: Write a MySQL CTE to find MoM revenue growth for Delivered orders.\nFormat: Commented SQL + 2 edge cases.\nGuardrail: Do not invent columns or fake output numbers.",
      "ioTable": [
        [
          "Weak Prompt ❌",
          "Pro R-C-T-F-G Prompt ✅"
        ],
        [
          "\"Fix my Excel formula\"",
          "\"Act as Excel expert. My XLOOKUP returns #N/A between Text IDs in A2 and Number IDs in B:B. Give 1-line fix.\""
        ]
      ],
      "microWin": "Labs tab ke AI Prompt Builder mein ek real business sawaal daal kar apna pehla 100-score prompt banayein.",
      "interviewQ": "Q: Data analysis mein AI use karte waqt sabse bada risk kya hai? — Ans: 1) Data Privacy (kabhi confidential customer PII/data public AI mein paste mat karo), 2) Hallucinations (numbers ko hamesha SQL/Excel se verify karo).",
      "svg": "<svg viewBox=\"0 0 640 220\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;border-radius:10px;background:#0b122b;border:1px solid #9d174d;\">\n  <text x=\"20\" y=\"26\" fill=\"#f9a8d4\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\">PRO PROMPT BLUEPRINT &amp; RAG ARCHITECTURE (ZERO HALLUCINATION)</text>\n  <!-- RAG Flow -->\n  <rect x=\"20\" y=\"44\" width=\"132\" height=\"68\" rx=\"8\" fill=\"#0f172a\" stroke=\"#38bdf8\"/>\n  <text x=\"30\" y=\"64\" fill=\"#38bdf8\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\">1. Company Docs</text>\n  <text x=\"30\" y=\"82\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"10\">PDFs, Policies, CSV</text>\n  <text x=\"30\" y=\"98\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"9.5\">Split into Chunks</text>\n\n  <text x=\"157\" y=\"82\" fill=\"#f9a8d4\" font-size=\"16\">➔</text>\n  <rect x=\"176\" y=\"44\" width=\"136\" height=\"68\" rx=\"8\" fill=\"#0f172a\" stroke=\"#c084fc\"/>\n  <text x=\"186\" y=\"64\" fill=\"#c084fc\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\">2. Vector Search</text>\n  <text x=\"186\" y=\"82\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"10\">Embeddings match</text>\n  <text x=\"186\" y=\"98\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"9.5\">Top relevant lines</text>\n\n  <text x=\"317\" y=\"82\" fill=\"#f9a8d4\" font-size=\"16\">➔</text>\n  <rect x=\"336\" y=\"44\" width=\"136\" height=\"68\" rx=\"8\" fill=\"#0f172a\" stroke=\"#34d399\"/>\n  <text x=\"346\" y=\"64\" fill=\"#34d399\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\">3. LLM + Context</text>\n  <text x=\"346\" y=\"82\" fill=\"#cbd5e1\" font-family=\"sans-serif\" font-size=\"10\">Prompt + Retrieved</text>\n  <text x=\"346\" y=\"98\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"9.5\">Facts only (Open Book)</text>\n\n  <text x=\"477\" y=\"82\" fill=\"#f9a8d4\" font-size=\"16\">➔</text>\n  <rect x=\"496\" y=\"44\" width=\"126\" height=\"68\" rx=\"8\" fill=\"#4c0519\" stroke=\"#fb7185\"/>\n  <text x=\"506\" y=\"64\" fill=\"#fecdd3\" font-family=\"sans-serif\" font-size=\"11.5\" font-weight=\"bold\">4. Verified Ans</text>\n  <text x=\"506\" y=\"82\" fill=\"#ffffff\" font-family=\"sans-serif\" font-size=\"10\">Grounded Output</text>\n  <text x=\"506\" y=\"98\" fill=\"#fda4af\" font-family=\"sans-serif\" font-size=\"9.5\">Cited &amp; Accurate!</text>\n\n  <!-- 5-Part Prompt Formula -->\n  <rect x=\"20\" y=\"130\" width=\"602\" height=\"72\" rx=\"8\" fill=\"#1e1b4b\" stroke=\"#818cf8\"/>\n  <text x=\"34\" y=\"150\" fill=\"#fde047\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">R-C-T-F-G Pro Analyst Prompt Formula:</text>\n  <text x=\"34\" y=\"170\" fill=\"#e2e8f0\" font-family=\"monospace\" font-size=\"11\">[Role] Senior Analyst + [Context] Table Columns + [Task] Exact KPI/Query</text>\n  <text x=\"34\" y=\"188\" fill=\"#5eead4\" font-family=\"monospace\" font-size=\"11\">+ [Format] Table/SQL/Bullets + [Guardrail] \"Do not invent numbers; state assumptions\"</text>\n</svg>"
    },
    {
      "id": "ai_rag",
      "title": "LLMs, RAG Architecture & Preventing Hallucinations",
      "level": "Core",
      "timeMins": 12,
      "hinglish": "LLM (jaise Gemini) ek topper student hai jisne duniya ki kitabein padhi hain, par use aapki company ki private files nahi pata. RAG (Retrieval-Augmented Generation) matlab use 'Open-Book Exam' dena—pehle company PDF se exact paragraph dhoondhna, phir usi ke base par answer likhwana!",
      "english": "Large Language Models predict tokens from pre-training and can hallucinate proprietary or recent facts. Retrieval-Augmented Generation (RAG) indexes internal documents into vector embeddings, retrieves top relevant chunks at query time, and grounds the LLM response strictly in verified sources.",
      "indianCase": "Indian FinTech company ke 500-page RBI compliance & loan policy PDF se employees ke liye instant Q&A assistant banana.",
      "syntax": "User Query ➔ Vector Search (Find Top-3 PDF Chunks) ➔ Prompt: 'Answer ONLY from these chunks; if missing say Not Found' ➔ Grounded Answer",
      "ioTable": [
        [
          "Pure LLM",
          "RAG System"
        ],
        [
          "Memory se jawab deta hai",
          "Company files padh kar jawab deta hai"
        ],
        [
          "Hallucination risk high",
          "Cited & verifiable answers"
        ]
      ],
      "microWin": "Interview mein RAG ko ek line mein 'Open-Book Exam for AI' bolkar samjhao—interviewer turant impress ho jayega!",
      "interviewQ": "Q: Fine-tuning aur RAG mein kab kya choose karein? — Ans: Jab data baar-baar update hota hai (policies, daily sales) tab RAG best aur sasta hai; Fine-tuning sirf specific tone/format sikhane ke liye hoti hai.",
      "svg": ""
    },
    {
      "id": "ai_ml",
      "title": "ML Intuition & FinTel Churn Capstone + Interview Pitch",
      "level": "Job-Ready",
      "timeMins": 15,
      "hinglish": "Data Analyst ko complex ML coding nahi chahiye, par 3 cheezon ki clear samajh honi chahiye: Regression (kitna ₹?), Classification (Churn karega Yes/No?), aur Clustering (customer groups). Capstone project ko hamesha STAR + Business Impact (₹ ya %) mein sunao!",
      "english": "Modern analysts bridge descriptive BI and predictive AI by framing problems as Regression (continuous forecast), Classification (binary/multi-class risk like churn or fraud), or Clustering (unsupervised customer segmentation), and pitching end-to-end case studies using the STAR framework.",
      "indianCase": "Capstone Project: FinTel Telecom Churn Analysis — SQL se 26% churn pakda (Month-to-Month users), Power BI dashboard banaya, aur retention offer se ₹14 Lakh/month bachaane ka recommendation diya.",
      "syntax": "30-Sec Interview Pitch (STAR):\n• Situation: FinTel faced 26% customer churn.\n• Task: Identify high-risk segments & revenue leakage.\n• Action: Cleaned 7,000 rows in Python, ran SQL cohort CTEs, built Power BI Churn Dashboard.\n• Result: Found Month-to-Month + >₹1,500 bill users had 42% churn; proposed annual discount saving ~18% churn.",
      "ioTable": [
        [
          "ML Type",
          "Output",
          "Indian Business Example"
        ],
        [
          "Regression",
          "Exact Number",
          "Diwali Sales Forecast (₹)"
        ],
        [
          "Classification",
          "Yes / No",
          "UPI Fraud or Telecom Churn"
        ],
        [
          "Clustering",
          "Segments",
          "VIP vs Discount Shoppers"
        ]
      ],
      "microWin": "Upar wala 4-line STAR pitch aaine ke saamne 2 baar bolkar practice karein—confidence 2x ho jayega!",
      "interviewQ": "Q: Churn Rate ka formula kya hota hai? — Ans: (Customers Lost in Period ÷ Customers at Start of Period) × 100.",
      "svg": "<svg viewBox=\"0 0 640 185\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;border-radius:10px;background:#0b122b;border:1px solid #9d174d;\">\n  <text x=\"20\" y=\"26\" fill=\"#f9a8d4\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\">ML INTUITION FOR ANALYSTS — 3 TYPES IN 60 SECONDS</text>\n  <rect x=\"20\" y=\"44\" width=\"192\" height=\"122\" rx=\"8\" fill=\"#0f172a\" stroke=\"#38bdf8\"/>\n  <text x=\"32\" y=\"66\" fill=\"#38bdf8\" font-family=\"sans-serif\" font-size=\"12.5\" font-weight=\"bold\">1. Regression (Number)</text>\n  <text x=\"32\" y=\"88\" fill=\"#e2e8f0\" font-family=\"sans-serif\" font-size=\"11\">Predict exact value (₹/%)</text>\n  <text x=\"32\" y=\"108\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">Ex: Next month Diwali</text>\n  <text x=\"32\" y=\"123\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">sales kitni ₹ hogi?</text>\n  <text x=\"32\" y=\"150\" fill=\"#fde047\" font-family=\"monospace\" font-size=\"10\">Metric: RMSE, R²</text>\n\n  <rect x=\"224\" y=\"44\" width=\"192\" height=\"122\" rx=\"8\" fill=\"#0f172a\" stroke=\"#34d399\"/>\n  <text x=\"236\" y=\"66\" fill=\"#34d399\" font-family=\"sans-serif\" font-size=\"12.5\" font-weight=\"bold\">2. Classification (Label)</text>\n  <text x=\"236\" y=\"88\" fill=\"#e2e8f0\" font-family=\"sans-serif\" font-size=\"11\">Predict Yes/No Category</text>\n  <text x=\"236\" y=\"108\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">Ex: Customer Churn</text>\n  <text x=\"236\" y=\"123\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">karega ya Stay? Fraud?</text>\n  <text x=\"236\" y=\"150\" fill=\"#fde047\" font-family=\"monospace\" font-size=\"10\">Metric: Precision, F1</text>\n\n  <rect x=\"428\" y=\"44\" width=\"194\" height=\"122\" rx=\"8\" fill=\"#0f172a\" stroke=\"#facc15\"/>\n  <text x=\"440\" y=\"66\" fill=\"#facc15\" font-family=\"sans-serif\" font-size=\"12.5\" font-weight=\"bold\">3. Clustering (Groups)</text>\n  <text x=\"440\" y=\"88\" fill=\"#e2e8f0\" font-family=\"sans-serif\" font-size=\"11\">Bina label ke groups</text>\n  <text x=\"440\" y=\"108\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">Ex: VIP Buyers vs</text>\n  <text x=\"440\" y=\"123\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">Discount Hunters (K-Means)</text>\n  <text x=\"440\" y=\"150\" fill=\"#fde047\" font-family=\"monospace\" font-size=\"10\">Unsupervised Learning</text>\n</svg>"
    },
    {
      "id": "ai_llm_eval",
      "title": "How LLMs Work + ML Models Cheat Sheet & Model Evaluation (Confusion Matrix)",
      "level": "Core",
      "timeMins": 14,
      "hinglish": "LLM 4 steps mein kaam karta hai: **Tokenization** (text ko tukdon mein todna) → **Embeddings** (numbers/vectors) → **Transformer Attention** (context samajhna) → **Next-Token Prediction**. Aur ML model sirf bana dena kaafi nahi—use check karna zaroori hai! Imbalanced data (jaise 1% Fraud) par **Accuracy jhoot bolti hai**; wahan **Recall** (fraud pakadna) aur **Precision** (galat alert na bhejna) + **F1 Score** dekhte hain.",
      "english": "LLMs tokenize input, map tokens to vector embeddings, apply Transformer self-attention, and predict the next token probabilistically. For tabular ML (Linear/Logistic Regression, Decision Trees, Random Forest, Gradient Boosting, K-Means, Time-Series), analysts evaluate Classification via Confusion Matrix (Accuracy, Precision, Recall, F1) and Regression via MAE/RMSE while watching for Overfitting.",
      "indianCase": "UPI Fraud Detection (99% genuine, 1% fraud): Agar model sabko 'Safe' bole toh Accuracy 99% aayegi par saare frauds miss ho jayenge! Isliye Fraud mein **Recall** sabse zaroori metric hai.",
      "syntax": "Confusion Matrix Metrics:\n• Accuracy  = (TP + TN) / Total  (Avoid on imbalanced data!)\n• Precision = TP / (TP + FP)     (Spam/Offers: avoid false alarms)\n• Recall    = TP / (TP + FN)     (Fraud/Cancer: don't miss real cases!)\n• F1 Score  = Harmonic Mean of Precision & Recall\n• Regression: MAE (avg error) | RMSE (penalizes big errors)",
      "ioTable": [
        [
          "Model",
          "Use For",
          "Strength"
        ],
        [
          "Linear / Logistic",
          "Sales ₹ / Churn Yes-No",
          "Simple & highly explainable"
        ],
        [
          "Random Forest / XGBoost",
          "Tabular business data",
          "High accuracy, wins industry"
        ],
        [
          "K-Means / Time-Series",
          "Segments / Monthly demand",
          "Groups & seasonality"
        ]
      ],
      "microWin": "Interview tip: Hamesha simple baseline model (Linear/Logistic) se start karo, tabhi complex boosting model par jao jab zaroorat ho!",
      "interviewQ": "Q: Overfitting kya hota hai? — Ans: Jab model training data ko ratta maar le (train score 99%) par naye unseen test data par fail ho jaye (test score 60%).",
      "svg": ""
    },
    {
      "id": "ai_agents_build",
      "title": "How to Build an AI Agent (Agentic AI + Data Analytics Agent Step-by-Step)",
      "level": "Job-Ready (2027 Skill)",
      "timeMins": 15,
      "hinglish": "Normal AI (Chatbot) sirf jawab likhta hai; **AI Agent** khud plan banata hai, tools chalata hai (SQL run karna, CSV clean karna, email bhejna), galti hone par khud fix karta hai aur final report deta hai! **Formula: AI Agent = LLM (Brain) + Tools (Hands) + Memory + Feedback Loop.** Aap bina coding (n8n/Make) ya Python + Gemini API se apna pehla Data Analyst Agent 1 din mein bana sakti hain!",
      "english": "Agentic AI moves beyond single-turn generation into autonomous goal execution using four pillars: an LLM Planner (breaks tasks into steps), Tools/Function Calling (SQL, Python, APIs, Web), Memory (short-term context + vector store), and an Observation-Feedback Loop. Analysts can build agents via no-code orchestration (n8n, Make) or code frameworks (Gemini Function Calling, LangGraph, CrewAI).",
      "indianCase": "Automated Morning Sales Agent: Roz subah 9 AM par n8n/Python agent database se kal ka SQL data fetch karta hai, anomalies pakadta hai, chart banata hai aur manager ko summary bhejta hai.",
      "syntax": "Step-by-Step: Build Your First Data Analyst AI Agent\n1. Define Narrow Goal (e.g. 'Clean CSV + Find Top 3 Churn Drivers')\n2. Give Tools (Read CSV, Run SQL/Pandas, Draw Chart)\n3. Add Guardrails (No real PII, Verify math via code, Max 5 loop steps)\n4. Add Memory + Feedback Loop (If SQL fails -> read error -> retry)\n5. Deploy (No-Code: n8n / Make | Code: Gemini API + Python)",
      "ioTable": [
        [
          "7 AI Skills for 2027 Analysts",
          "What You Do"
        ],
        [
          "1. AI Agent Dev & 2. Workflow Auto",
          "n8n, Make, Gemini API agents"
        ],
        [
          "3. RAG & LLM Engineering",
          "Company PDF/Doc Q&A systems"
        ],
        [
          "4. AI Storytelling & 5. Data Eval",
          "Fast demos, cleaning & annotation"
        ],
        [
          "6. AI Security & 7. Governance",
          "Stop prompt injection, bias & leaks"
        ]
      ],
      "microWin": "Abhi isi DATA ANALYTICS UNIVERSE app ke **Kalyugi → 🤖 Data Agent** mode mein koi bhi CSV upload karke live AI Agent workflow chalakar dekhein!",
      "interviewQ": "Q: Traditional LLM aur Agentic AI mein kya farq hai? — Ans: Traditional LLM reactive single-prompt text deta hai; Agentic AI goal-driven hota hai — woh khud plan karta hai, external tools (SQL/Python/API) call karta hai, result observe karta hai, aur task poora hone tak loop karta hai.",
      "svg": "<svg viewBox=\"0 0 640 225\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;border-radius:12px;background:#fdfaf3;border:2px solid #d6cbb8;\">\n  <rect x=\"0\" y=\"0\" width=\"22\" height=\"225\" fill=\"#1e293b\"/>\n  <circle cx=\"11\" cy=\"24\" r=\"5\" fill=\"#f8fafc\"/><circle cx=\"11\" cy=\"64\" r=\"5\" fill=\"#f8fafc\"/><circle cx=\"11\" cy=\"104\" r=\"5\" fill=\"#f8fafc\"/><circle cx=\"11\" cy=\"144\" r=\"5\" fill=\"#f8fafc\"/><circle cx=\"11\" cy=\"184\" r=\"5\" fill=\"#f8fafc\"/>\n  <text x=\"38\" y=\"28\" fill=\"#1e293b\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"900\">AGENTIC AI ARCHITECTURE — HOW AN AI AGENT THINKS &amp; ACTS</text>\n  <!-- 4 Steps -->\n  <rect x=\"36\" y=\"46\" width=\"128\" height=\"72\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n  <text x=\"48\" y=\"66\" fill=\"#1d4ed8\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">1. User Goal</text>\n  <text x=\"48\" y=\"84\" fill=\"#1e293b\" font-family=\"sans-serif\" font-size=\"10\">\"CSV clean karo,</text>\n  <text x=\"48\" y=\"98\" fill=\"#1e293b\" font-family=\"sans-serif\" font-size=\"10\">top 3 city nikalo\"</text>\n\n  <text x=\"170\" y=\"88\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"bold\">➔</text>\n  <rect x=\"192\" y=\"46\" width=\"136\" height=\"72\" rx=\"10\" fill=\"#f3e8ff\" stroke=\"#9333ea\" stroke-width=\"2\"/>\n  <text x=\"204\" y=\"66\" fill=\"#7e22ce\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">2. LLM Planner</text>\n  <text x=\"204\" y=\"84\" fill=\"#1e293b\" font-family=\"sans-serif\" font-size=\"10\">Breaks into steps</text>\n  <text x=\"204\" y=\"98\" fill=\"#1e293b\" font-family=\"sans-serif\" font-size=\"10\">+ Memory check</text>\n\n  <text x=\"334\" y=\"88\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"bold\">➔</text>\n  <rect x=\"356\" y=\"46\" width=\"132\" height=\"72\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n  <text x=\"368\" y=\"66\" fill=\"#b45309\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">3. Tools Call</text>\n  <text x=\"368\" y=\"84\" fill=\"#1e293b\" font-family=\"sans-serif\" font-size=\"10\">SQL / Python /</text>\n  <text x=\"368\" y=\"98\" fill=\"#1e293b\" font-family=\"sans-serif\" font-size=\"10\">APIs / Charts</text>\n\n  <text x=\"494\" y=\"88\" fill=\"#1e293b\" font-size=\"18\" font-weight=\"bold\">➔</text>\n  <rect x=\"514\" y=\"46\" width=\"110\" height=\"72\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n  <text x=\"524\" y=\"66\" fill=\"#15803d\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">4. Verify</text>\n  <text x=\"524\" y=\"84\" fill=\"#1e293b\" font-family=\"sans-serif\" font-size=\"10\">Check result &amp;</text>\n  <text x=\"524\" y=\"98\" fill=\"#1e293b\" font-family=\"sans-serif\" font-size=\"10\">give Insights!</text>\n\n  <!-- Loop back arrow -->\n  <path d=\"M 568 122 C 568 152, 260 152, 260 122\" fill=\"none\" stroke=\"#db2777\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/>\n  <text x=\"328\" y=\"160\" fill=\"#be185d\" font-family=\"sans-serif\" font-size=\"11\" font-weight=\"bold\">↺ Feedback &amp; Self-Correction Loop (Retry if error!)</text>\n\n  <rect x=\"36\" y=\"176\" width=\"588\" height=\"36\" rx=\"8\" fill=\"#0f172a\"/>\n  <text x=\"48\" y=\"192\" fill=\"#fde047\" font-family=\"monospace\" font-size=\"10.5\" font-weight=\"bold\">Agent = LLM (Brain) + Tools (Hands: SQL/Python/API) + Memory + Loop</text>\n  <text x=\"48\" y=\"206\" fill=\"#99f6e4\" font-family=\"sans-serif\" font-size=\"10\">No-Code: n8n / Make | Code: Gemini API Function Calling, LangGraph, CrewAI</text>\n</svg>"
    }
  ],
  "situations": [
    {
      "situation": "AI ne SQL/DAX code diya par run karne par error aa gaya",
      "why": "AI ko aapke exact SQL dialect (MySQL vs SQL Server) ya exact table names nahi pata the.",
      "fix": "Exact error message + apne 3 column names wapas AI ko dein: 'MySQL 8.0 use kar rahi hoon, ye error aaya, fix karo.'",
      "code": "Prompt: 'Fix for MySQL 8.0. Error: <paste error>. Columns: ...'"
    },
    {
      "situation": "AI ne analysis mein galat total / hallucinated numbers de diye",
      "why": "LLMs text prediction models hain, direct mental math par bharosa nahi karna chahiye.",
      "fix": "AI se hamesha Python/SQL code likhwao aur code khud run karke exact number nikalo.",
      "code": "Rule: Let AI write the CODE, let Python/SQL compute the NUMBER."
    },
    {
      "situation": "Company ka real customer CSV AI mein upload karna safe hai kya?",
      "why": "PII (Name, Phone, Aadhaar, Email, Bank info) public AI mein daalna policy violation hai.",
      "fix": "Sirf column names + 3 dummy fake rows bhejein, asli file kabhi upload na karein.",
      "code": "Share Schema + 3 Fake Rows Only!"
    },
    {
      "situation": "Interview mein 'Aap fresher / career-gap ho' bolne par nervous feel hota hai",
      "why": "Self-doubt ki wajah se apni actual skills chhupa lena.",
      "fix": "Gap par sorry mat bolo—seedha apne 3 hands-on projects (Excel, SQL+Power BI, Python+AI) aur GitHub portfolio dikhao!",
      "code": "'I invested focused time building 3 end-to-end analytics projects...'"
    },
    {
      "situation": "Resume ATS mein shortlist nahi ho raha",
      "why": "Generic objectives aur tools keywords missing hona.",
      "fix": "Har project mein 1 metric (₹ / % / rows count) + exact keywords (SQL, Excel, Power BI, DAX, Python, Pandas, EDA) daalein.",
      "code": "Action Verb + Tool + Dataset Size + Business Result"
    },
    {
      "situation": "Case study question dekh kar blank ho jaati hoon",
      "why": "Seedha solution par jump karne ka pressure.",
      "fix": "3-step calm formula bolo: '1) Clarify business goal, 2) Check data quality & KPIs, 3) Segment by City/Time to find root cause.'",
      "code": "Goal → Clean Data → Segment → Actionable Recommendation"
    }
  ]
};

window.SQL_UNIVERSE_COURSES = window.CELESTIA_COURSES;
