// DATA ANALYTICS UNIVERSE v8 — Deduplicated & Cross-Verified Course Module: Module 4: Python & Pandas EDA
// Synthesized from 234 study screenshots (0 duplicates, Dual-Language + SVGs)
window.CELESTIA_COURSES = window.CELESTIA_COURSES || {};
window.CELESTIA_COURSES["python"] = {
  "id": "python",
  "title": "Module 4: Python & Pandas EDA",
  "short": "Python",
  "icon": "🐍",
  "accent": "#f97316",
  "phaseDays": "Days 48–59",
  "calmNote": "Coding dekh kar darna bilkul mana hai! Data Analytics mein aapko software engineer nahi banna—sirf 15 Pandas commands seekhni hain jo 10 lakh rows ko 2 second mein clean aur analyze kar deti hain.",
  "topics": [
    {
      "id": "py_core",
      "title": "Python Essentials: Variables, Lists, Dicts & Clean Loops",
      "level": "Absolute Zero",
      "timeMins": 12,
      "hinglish": "Python bilkul simple English jaisa hai. Variable ek dabba hai (`sales = 50000`), List ek line mein items (`['Delhi', 'Pune']`), aur Dictionary key-value pair (`{'city': 'Delhi', 'rev': 50000}`). Bas indentation (4 spaces) ka dhyaan rakhna hota hai!",
      "english": "Core Python structures—Variables, Lists (ordered mutable sequences), Dictionaries (key-value hash maps), Functions, and List Comprehensions—form the foundation for automating repetitive data pipelines and custom feature engineering.",
      "indianCase": "5 cities ke ₹ sales par 18% GST calculate karke clean summary print karna.",
      "syntax": "sales = [12000, 18500, 9400]\nwith_gst = [round(x * 1.18, 2) for x in sales]\nprint(f'Total with GST: ₹{sum(with_gst):,.2f}')",
      "ioTable": [
        [
          "Structure",
          "Bracket",
          "Example"
        ],
        [
          "List",
          "[ ]",
          "[\"Delhi\", \"Mumbai\"]"
        ],
        [
          "Tuple (Fixed)",
          "( )",
          "(2026, \"Q4\")"
        ],
        [
          "Dictionary",
          "{ }",
          "{\"city\": \"Pune\", \"rev\": 45000}"
        ]
      ],
      "microWin": "Apna naam aur dream salary variable mein store karke f-string se print karein: `print(f'Hi {name}')`.",
      "interviewQ": "Q: List aur Tuple mein kya farq hai? — Ans: List mutable (badal sakte hain, []) hoti hai; Tuple immutable (fix rehti hai, ()) aur thodi faster/safer hoti hai.",
      "svg": ""
    },
    {
      "id": "py_pandas",
      "title": "Pandas Mastery: Load, Inspect, Clean & GroupBy",
      "level": "Core",
      "timeMins": 15,
      "hinglish": "Pandas ko 'Super-Excel' samjho! Data load hote hi hamesha 4 doctor-checkup commands chalao: `df.shape`, `df.head()`, `df.info()`, `df.isna().sum()`. Missing numeric values ko outliers hone par `median()` se fill karo, aur `groupby()` se Excel Pivot Table 1 line mein banao.",
      "english": "Pandas DataFrames provide vectorized, high-speed tabular manipulation. Standard EDA begins with structural inspection (info, describe, isna), followed by type coercion, outlier-robust imputation (median/mode), label/position indexing (loc vs iloc), and Split-Apply-Combine aggregations via groupby().",
      "indianCase": "1 lakh e-commerce orders CSV se messy '₹12,500' text clean karke City-wise Average Order Value (AOV) nikalna.",
      "syntax": "import pandas as pd\ndf = pd.read_csv('orders.csv')\ndf['amt'] = df['amt'].astype(str).str.replace('[₹,]', '', regex=True).astype(float)\ndf['amt'] = df['amt'].fillna(df['amt'].median())\nsummary = df.groupby('city')['amt'].agg(['count', 'sum', 'mean']).reset_index()",
      "ioTable": [
        [
          "Command",
          "Kya Batata Hai"
        ],
        [
          "df.info()",
          "Columns, data types, non-null count"
        ],
        [
          "df.describe()",
          "Mean, Median (50%), Min, Max, Outliers"
        ],
        [
          "df.isna().sum()",
          "Har column mein kitne blanks hain"
        ]
      ],
      "microWin": "Yaad rakho: `loc` inclusive hota hai (0:5 mein 5 included), `iloc` exclusive (0:5 mein 0–4).",
      "interviewQ": "Q: Mean aur Median mein missing value bharne ke liye kab kaun sa use karein? — Ans: Jab data mein extreme outliers hon (jaise ek billionaire ki salary), tab hamesha MEDIAN use karein kyunki Mean outliers se kharab ho jata hai.",
      "svg": "<svg viewBox=\"0 0 640 225\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;border-radius:10px;background:#0b122b;border:1px solid #9a3412;\">\n  <text x=\"20\" y=\"26\" fill=\"#fdba74\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\">PYTHON PANDAS — DATA CLEANING &amp; GROUPBY DECISION FLOW</text>\n  <!-- Missing value tree -->\n  <rect x=\"20\" y=\"44\" width=\"290\" height=\"162\" rx=\"8\" fill=\"#0f172a\" stroke=\"#fb923c\"/>\n  <text x=\"34\" y=\"64\" fill=\"#fb923c\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">Missing Values (NaN) Decision Tree</text>\n  <rect x=\"34\" y=\"76\" width=\"262\" height=\"32\" rx=\"6\" fill=\"#1e293b\"/>\n  <text x=\"44\" y=\"96\" fill=\"#e2e8f0\" font-family=\"monospace\" font-size=\"11\">Check: df.isna().mean() * 100</text>\n  <rect x=\"34\" y=\"116\" width=\"124\" height=\"36\" rx=\"6\" fill=\"#064e3b\"/>\n  <text x=\"42\" y=\"131\" fill=\"#6ee7b7\" font-family=\"sans-serif\" font-size=\"10.5\" font-weight=\"bold\">&lt; 5% Missing?</text>\n  <text x=\"42\" y=\"145\" fill=\"#d1fae5\" font-family=\"monospace\" font-size=\"10\">df.dropna()</text>\n  <rect x=\"170\" y=\"116\" width=\"126\" height=\"36\" rx=\"6\" fill=\"#422006\"/>\n  <text x=\"178\" y=\"131\" fill=\"#fde047\" font-family=\"sans-serif\" font-size=\"10.5\" font-weight=\"bold\">Numeric Outliers?</text>\n  <text x=\"178\" y=\"145\" fill=\"#fef08a\" font-family=\"monospace\" font-size=\"10\">fillna(median())</text>\n  <rect x=\"34\" y=\"160\" width=\"262\" height=\"34\" rx=\"6\" fill=\"#1e1b4b\"/>\n  <text x=\"44\" y=\"181\" fill=\"#c4b5fd\" font-family=\"monospace\" font-size=\"10.5\">Category/Text Blank → fillna(mode()[0]) or \"Unknown\"</text>\n\n  <!-- Split Apply Combine -->\n  <rect x=\"328\" y=\"44\" width=\"294\" height=\"162\" rx=\"8\" fill=\"#0f172a\" stroke=\"#38bdf8\"/>\n  <text x=\"342\" y=\"64\" fill=\"#38bdf8\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">loc vs iloc &amp; GroupBy Split-Apply-Combine</text>\n  <rect x=\"342\" y=\"76\" width=\"266\" height=\"44\" rx=\"6\" fill=\"#172554\"/>\n  <text x=\"352\" y=\"94\" fill=\"#7dd3fc\" font-family=\"monospace\" font-size=\"11\" font-weight=\"bold\">loc  = Label based (df.loc[0:5, \"City\"])</text>\n  <text x=\"352\" y=\"111\" fill=\"#fde047\" font-family=\"monospace\" font-size=\"11\" font-weight=\"bold\">iloc = Index based (df.iloc[0:5, 0:2])</text>\n  <rect x=\"342\" y=\"130\" width=\"266\" height=\"64\" rx=\"6\" fill=\"#064e3b\"/>\n  <text x=\"352\" y=\"149\" fill=\"#6ee7b7\" font-family=\"monospace\" font-size=\"11\" font-weight=\"bold\">df.groupby(\"City\")[\"Sales\"].agg([\"sum\",\"mean\"])</text>\n  <text x=\"352\" y=\"167\" fill=\"#d1fae5\" font-family=\"sans-serif\" font-size=\"10.5\">1. SPLIT by City → 2. APPLY sum/mean</text>\n  <text x=\"352\" y=\"183\" fill=\"#d1fae5\" font-family=\"sans-serif\" font-size=\"10.5\">3. COMBINE into clean summary table!</text>\n</svg>"
    },
    {
      "id": "py_eda",
      "title": "EDA Storytelling & Visual Chart Selection (Matplotlib / Seaborn)",
      "level": "Job-Ready",
      "timeMins": 12,
      "hinglish": "Chart sirf sajane ke liye nahi hota—har business sawaal ka apna exact chart hota hai! Comparison ke liye Bar, Time trend ke liye Line, Outliers pakadne ke liye Boxplot, aur 2 numbers ka rishta dekhne ke liye Scatter/Heatmap.",
      "english": "Exploratory Data Analysis (EDA) uncovers distributions, anomalies, seasonality, and correlations before modeling or dashboarding. Choosing the right visual encoding (Bar for categories, Line for time series, Boxplot for outliers, Heatmap for correlation matrices) communicates actionable insights instantly.",
      "indianCase": "Delivery time outliers (90+ mins delays) pakadne ke liye City-wise Boxplot aur Ad Spend vs Revenue correlation check.",
      "syntax": "import seaborn as sns, matplotlib.pyplot as plt\nsns.boxplot(data=df, x='city', y='delivery_mins')\nplt.title('Delivery Time Spread & Outliers by City')\nplt.show()",
      "ioTable": [
        [
          "Business Sawaal",
          "Best Chart"
        ],
        [
          "Kaun sa city top par hai?",
          "Horizontal Bar Chart"
        ],
        [
          "Sales har mahine badh rahi hai?",
          "Line Chart"
        ],
        [
          "Kya fake/extreme outliers hain?",
          "Boxplot / Histogram"
        ]
      ],
      "microWin": "Har chart banane ke baad neeche 1 line 'So What?' insight zaroor likhein—interviewers isi par impress hote hain!",
      "interviewQ": "Q: Pie chart kab avoid karna chahiye? — Ans: Jab 4-5 se zyada categories hon ya values aapas mein bahut close hon—tab Bar chart zyada readable hota hai.",
      "svg": "<svg viewBox=\"0 0 640 190\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;border-radius:10px;background:#0b122b;border:1px solid #9a3412;\">\n  <text x=\"20\" y=\"26\" fill=\"#fdba74\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"bold\">EDA CHART SELECTOR — KAUN SA CHART KAB BANANA HAI?</text>\n  <rect x=\"20\" y=\"44\" width=\"142\" height=\"126\" rx=\"8\" fill=\"#0f172a\" stroke=\"#38bdf8\"/>\n  <text x=\"32\" y=\"66\" fill=\"#38bdf8\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">📊 Bar Chart</text>\n  <text x=\"32\" y=\"88\" fill=\"#e2e8f0\" font-family=\"sans-serif\" font-size=\"11\">Category Compare</text>\n  <text x=\"32\" y=\"108\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">Ex: Sales by City</text>\n  <text x=\"32\" y=\"124\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">or Top 5 Products</text>\n  <text x=\"32\" y=\"152\" fill=\"#fde047\" font-family=\"monospace\" font-size=\"10\">sns.barplot()</text>\n\n  <rect x=\"174\" y=\"44\" width=\"142\" height=\"126\" rx=\"8\" fill=\"#0f172a\" stroke=\"#34d399\"/>\n  <text x=\"186\" y=\"66\" fill=\"#34d399\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">📈 Line Chart</text>\n  <text x=\"186\" y=\"88\" fill=\"#e2e8f0\" font-family=\"sans-serif\" font-size=\"11\">Time Trend</text>\n  <text x=\"186\" y=\"108\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">Ex: Monthly ₹</text>\n  <text x=\"186\" y=\"124\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">Revenue Growth</text>\n  <text x=\"186\" y=\"152\" fill=\"#fde047\" font-family=\"monospace\" font-size=\"10\">sns.lineplot()</text>\n\n  <rect x=\"328\" y=\"44\" width=\"142\" height=\"126\" rx=\"8\" fill=\"#0f172a\" stroke=\"#facc15\"/>\n  <text x=\"340\" y=\"66\" fill=\"#facc15\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">📦 Hist / Boxplot</text>\n  <text x=\"340\" y=\"88\" fill=\"#e2e8f0\" font-family=\"sans-serif\" font-size=\"11\">Spread &amp; Outliers</text>\n  <text x=\"340\" y=\"108\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">Ex: Salary range,</text>\n  <text x=\"340\" y=\"124\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">Delivery delay</text>\n  <text x=\"340\" y=\"152\" fill=\"#fde047\" font-family=\"monospace\" font-size=\"10\">sns.boxplot()</text>\n\n  <rect x=\"482\" y=\"44\" width=\"140\" height=\"126\" rx=\"8\" fill=\"#0f172a\" stroke=\"#f472b6\"/>\n  <text x=\"494\" y=\"66\" fill=\"#f472b6\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">🔵 Scatter/Heat</text>\n  <text x=\"494\" y=\"88\" fill=\"#e2e8f0\" font-family=\"sans-serif\" font-size=\"11\">Relationship</text>\n  <text x=\"494\" y=\"108\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">Ex: Ad Spend vs</text>\n  <text x=\"494\" y=\"124\" fill=\"#94a3b8\" font-family=\"sans-serif\" font-size=\"10\">Sales Correlation</text>\n  <text x=\"494\" y=\"152\" fill=\"#fde047\" font-family=\"monospace\" font-size=\"10\">sns.heatmap()</text>\n</svg>"
    },
    {
      "id": "py_exc_stdlib",
      "title": "Python Pro Toolkit: Lambda, Try-Except Error Handling & Standard Libraries",
      "level": "Core",
      "timeMins": 12,
      "hinglish": "Asli automation script tab toot-ti hai jab koi file missing ho ya galat data aa jaye. `try / except` aapke code ka airbag hai — crash hone ki jagah clean message deta hai! Saath hi `lambda` (1-line function), `datetime` (dates), `json` (API data), `re` (regex cleaning), aur `pathlib/os` (folders automate karna) har analyst ko aane chahiye.",
      "english": "Production data scripts rely on defensive try/except/else/finally error handling (catching FileNotFoundError, KeyError, ValueError), concise lambda/map/filter transformations, and Python's standard library: json (APIs), datetime (time-series), re (regex parsing), os/pathlib (automated file pipelines), and virtual environments (python -m venv).",
      "indianCase": "Roz subah folder mein aane wali 10 sales CSV files ko loop se read karna — agar kisi 1 file mein corrupt data ho toh script crash na ho (`try/except`) aur baaki 9 files process ho jayein.",
      "syntax": "from pathlib import Path\nimport json, datetime\n\ntry:\n    df = pd.read_csv(Path('data/sales.csv'))\nexcept FileNotFoundError:\n    print('File nahi mili — path check karein!')\nfinally:\n    print('Run logged at:', datetime.date.today())",
      "ioTable": [
        [
          "Library / Tool",
          "Kaam (Use Case)",
          "Example"
        ],
        [
          "json",
          "API responses read/write",
          "json.loads(text)"
        ],
        [
          "datetime",
          "Date diff & formatting",
          "datetime.date.today()"
        ],
        [
          "re (Regex)",
          "Phone/Email/₹ clean",
          "re.sub(r'[^0-9]', '', s)"
        ],
        [
          "pathlib / os",
          "Auto-read folder CSVs",
          "Path('data').glob('*.csv')"
        ]
      ],
      "microWin": "Apne Python code mein hamesha specific error catch karein (`except ValueError:`) — khali `except:` bugs chhupa deta hai.",
      "interviewQ": "Q: `try-except` mein `else` aur `finally` kab chalte hain? — Ans: `else` sirf tab chalta hai jab koi error NA aaye; `finally` HAMESHA chalta hai (error aaye ya na aaye — file/DB close karne ke liye).",
      "svg": ""
    }
  ],
  "situations": [
    {
      "situation": "KeyError: 'Sales' aa raha hai",
      "why": "Column naam mein spelling, case ('sales' vs 'Sales') ya hidden space hai.",
      "fix": "Saare column names ko strip & lowercase kar lein start mein hi.",
      "code": "df.columns = df.columns.str.strip().str.lower()"
    },
    {
      "situation": "UnicodeDecodeError: 'utf-8' codec can't decode byte (CSV load fail)",
      "why": "Excel se saved CSV aksar latin1/cp1252 encoding mein hoti hai.",
      "fix": "read_csv mein `encoding='latin1'` ya `'cp1252'` pass karein.",
      "code": "df = pd.read_csv('file.csv', encoding='latin1')"
    },
    {
      "situation": "SettingWithCopyWarning dikh raha hai filter ke baad edit karne par",
      "why": "Aap filtered slice par directly edit kar rahe hain bina .copy() kiye.",
      "fix": "Filter karte waqt `.copy()` lagayein.",
      "code": "delhi_df = df[df['city'] == 'Delhi'].copy()"
    },
    {
      "situation": "Currency column '₹14,500' string bana hua hai, sum() nahi chal raha",
      "why": "₹ symbol aur comma ki wajah se datatype object (text) hai.",
      "fix": "Regex se non-numeric symbols hata kar float mein convert karein.",
      "code": "df['amt'] = df['amt'].str.replace('[₹, ]','',regex=True).astype(float)"
    },
    {
      "situation": "Mixed date formats ('12/05/2026', '2026-05-13') parse fail ho rahe hain",
      "why": "Ek hi column mein alag formats ya invalid text hai.",
      "fix": "`pd.to_datetime(..., dayfirst=True, errors='coerce')` use karein.",
      "code": "df['date'] = pd.to_datetime(df['date'], dayfirst=True, errors='coerce')"
    },
    {
      "situation": "pd.merge() ke baad rows achanak 10x badh gayin",
      "why": "Join key dono tables mein duplicate hai (Many-to-Many Cartesian explosion).",
      "fix": "`validate='many_to_one'` parameter daalein aur duplicates pehle drop karein.",
      "code": "pd.merge(orders, cust.drop_duplicates('id'), on='id', how='left')"
    },
    {
      "situation": "groupby() ke baad result mein index ajeeb ho gaya, column access nahi ho raha",
      "why": "By default groupby column index ban jata hai.",
      "fix": "`.reset_index()` lagayein taaki normal clean DataFrame mile.",
      "code": "df.groupby('city', as_index=False)['sales'].sum()"
    },
    {
      "situation": "Bada CSV (500MB+) load karte hi laptop RAM full ho raha hai",
      "why": "Saare columns ek saath float64/object mein load ho rahe hain.",
      "fix": "Sirf zaroori columns (`usecols`) aur chunks (`chunksize=50000`) use karein.",
      "code": "pd.read_csv('big.csv', usecols=['city','amount'], chunksize=50000)"
    }
  ]
};

window.SQL_UNIVERSE_COURSES = window.CELESTIA_COURSES;
