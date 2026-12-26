// DATA ANALYTICS UNIVERSE v8 — Deduplicated & Cross-Verified Course Module: Module 7: Everyday Tech Fluency (Shortcuts, APIs & Internet)
// Synthesized from 234 study screenshots (0 duplicates, Dual-Language + SVGs)
window.CELESTIA_COURSES = window.CELESTIA_COURSES || {};
window.CELESTIA_COURSES["tech_basics"] = {
  "id": "tech_basics",
  "title": "Module 7: Everyday Tech Fluency (Shortcuts, APIs & Internet)",
  "short": "Tech Basics",
  "icon": "⚡",
  "accent": "#38bdf8",
  "phaseDays": "Daily Superpowers",
  "calmNote": "Ye woh practical cheezein hain jo har modern office aur tech job mein roz kaam aati hain — keyboard shortcuts aapki speed 2x karte hain aur APIs/Internet samajhne se aapko kabhi tech meetings mein awkward feel nahi hoga!",
  "topics": [
    {
      "id": "tb_shortcuts",
      "title": "Windows Function Keys (F1–F12) & Pro Alt/Ctrl Shortcuts",
      "level": "Absolute Zero",
      "timeMins": 8,
      "hinglish": "Mouse se har baar click karne ki jagah agar sirf 10 keyboard shortcuts aa jayein toh aap office mein pro lagogi! `F2` se file/cell turant edit/rename hoti hai, `F4` Excel mein `$` lock karta hai, `Alt+Tab` windows switch karta hai, `Win+Shift+S` screenshot leta hai, aur `Ctrl+Shift+N` naya folder banata hai.",
      "english": "Keyboard fluency accelerates daily analytics work across Windows, Excel, and browsers. Mastering Function keys (F2 Rename/Edit, F4 Lock/Repeat, F5 Refresh, F11 Fullscreen, F12 DevTools/SaveAs) and Alt/Ctrl combinations cuts repetitive mouse navigation dramatically.",
      "indianCase": "Excel, MySQL Workbench aur Chrome ke beech 1 second mein `Alt + Tab` se switch karna aur `Alt + PrtSc` se sirf active chart ka clean screenshot lena.",
      "syntax": "Must-Know Function & Alt Keys:\n• F2 = Rename file / Edit Excel cell | F4 = Lock $ in Excel\n• F5 = Refresh browser/sheet         | F11 = Full Screen | F12 = Save As / DevTools\n• Alt + Tab = Switch apps            | Alt + F4 = Close window\n• Ctrl + Shift + N = New Folder      | Win + Shift + S = Snipping Screenshot\n• Win + D / Alt + M = Minimize all   | Ctrl + Z / Y = Undo / Redo",
      "ioTable": [
        [
          "Shortcut",
          "Kaam (Action)",
          "Where Used"
        ],
        [
          "F2",
          "Edit cell / Rename file",
          "Excel & Windows"
        ],
        [
          "Alt + Tab",
          "Fast switch between apps",
          "Everywhere"
        ],
        [
          "Ctrl + Shift + L",
          "Instant Filter ON/OFF",
          "Excel Tables"
        ],
        [
          "Win + V",
          "Clipboard History (All copies!)",
          "Windows 11"
        ]
      ],
      "microWin": "Aaj Windows par `Win + V` dabakar Clipboard History ON kar lo — pichle 20 copy kiye hue text kabhi gayab nahi honge!",
      "interviewQ": "Bonus Daily Habit: Browser mein `Ctrl + Shift + T` dabane par galti se band hua tab wapas khul jata hai!",
      "svg": ""
    },
    {
      "id": "tb_apis",
      "title": "APIs, REST, HTTP Methods, Status Codes & Webhooks (Zero to Clear)",
      "level": "Core",
      "timeMins": 10,
      "hinglish": "API ko restaurant ke **Waiter** ki tarah samjho: Aap (App/Client) menu se order dete ho (`GET` = data lao, `POST` = naya save karo), Waiter (API) kitchen (Server) se JSON format mein plate laata hai! Jab kabhi screen par `404` (Not Found), `401` (Wrong API Key), `429` (Limit full), ya `500` (Server down) aaye — ab aapko turant samajh aa jayega ki dikkat kahan hai!",
      "english": "An API (Application Programming Interface) lets software systems exchange structured data (typically JSON) over HTTP using standard methods (GET, POST, PUT, DELETE), authentication (API Keys, OAuth 2.0, JWT), and status codes (200 OK, 400 Bad Request, 401/403 Auth, 404 Not Found, 429 Rate Limit, 500 Server Error). Webhooks push real-time notifications automatically when events happen.",
      "indianCase": "Aapka DATA ANALYTICS UNIVERSE app Kalyugi AI ko chalane ke liye Google Gemini API par `POST` request bhejta hai — aur status `200` aate hi reply screen par aa jata hai!",
      "syntax": "HTTP Request Anatomy:\nMethod: GET / POST  |  URL: https://api.site.com/v1/sales?city=Delhi\nHeaders: { \"Authorization\": \"Bearer YOUR_API_KEY\", \"Content-Type\": \"application/json\" }\nResponse (200 OK): { \"city\": \"Delhi\", \"revenue_inr\": 420000 }",
      "ioTable": [
        [
          "Status Code",
          "Asli Matlab",
          "Kya Karein"
        ],
        [
          "200 / 201",
          "Success / Created ✅",
          "Sab sahi chala!"
        ],
        [
          "400 / 404",
          "Bad Request / Not Found",
          "URL, model naam ya syntax check karo"
        ],
        [
          "401 / 403",
          "Unauthorized / Forbidden",
          "API Key ya permissions check karo"
        ],
        [
          "429",
          "Too Many Requests",
          "Free quota limit — 1 min wait karo"
        ],
        [
          "500 / 503",
          "Server Error",
          "Aapki galti nahi — server busy hai"
        ]
      ],
      "microWin": "Jab bhi Kalyugi ya Python script mein koi HTTP error number dikhe, bas upar wala table dekh kar 5 second mein root cause pakad lo!",
      "interviewQ": "Q: API aur Webhook mein kya farq hai? — Ans: API mein aap bar-bar poochte ho ('Naya order aaya kya?' = Pull); Webhook mein order aate hi server khud aapko alert bhej deta hai (Push — jaise Razorpay payment alert).",
      "svg": "<svg viewBox=\"0 0 640 205\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width:100%;height:auto;border-radius:12px;background:#fdfaf3;border:2px solid #d6cbb8;\">\n  <rect x=\"0\" y=\"0\" width=\"22\" height=\"205\" fill=\"#1e293b\"/>\n  <circle cx=\"11\" cy=\"24\" r=\"5\" fill=\"#f8fafc\"/><circle cx=\"11\" cy=\"64\" r=\"5\" fill=\"#f8fafc\"/><circle cx=\"11\" cy=\"104\" r=\"5\" fill=\"#f8fafc\"/><circle cx=\"11\" cy=\"144\" r=\"5\" fill=\"#f8fafc\"/><circle cx=\"11\" cy=\"184\" r=\"5\" fill=\"#f8fafc\"/>\n  <text x=\"38\" y=\"28\" fill=\"#1e293b\" font-family=\"sans-serif\" font-size=\"14\" font-weight=\"900\">HOW APIS WORK — RESTAURANT WAITER ANALOGY (REST &amp; JSON)</text>\n  <rect x=\"38\" y=\"46\" width=\"140\" height=\"72\" rx=\"10\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n  <text x=\"52\" y=\"68\" fill=\"#0369a1\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">📱 Client (App)</text>\n  <text x=\"52\" y=\"88\" fill=\"#1e293b\" font-family=\"sans-serif\" font-size=\"10\">Customer at table</text>\n  <text x=\"52\" y=\"104\" fill=\"#475569\" font-family=\"monospace\" font-size=\"9.5\">GET /orders?city=Del</text>\n\n  <rect x=\"242\" y=\"46\" width=\"146\" height=\"72\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n  <text x=\"266\" y=\"68\" fill=\"#b45309\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">🔌 API (Waiter)</text>\n  <text x=\"256\" y=\"88\" fill=\"#1e293b\" font-family=\"sans-serif\" font-size=\"10\">Checks API Key / Auth</text>\n  <text x=\"256\" y=\"104\" fill=\"#475569\" font-family=\"monospace\" font-size=\"9.5\">Carries JSON safely</text>\n\n  <rect x=\"456\" y=\"46\" width=\"166\" height=\"72\" rx=\"10\" fill=\"#dcfce7\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n  <text x=\"470\" y=\"68\" fill=\"#15803d\" font-family=\"sans-serif\" font-size=\"12\" font-weight=\"bold\">🗄️ Server + DB</text>\n  <text x=\"470\" y=\"88\" fill=\"#1e293b\" font-family=\"sans-serif\" font-size=\"10\">Kitchen prepares data</text>\n  <text x=\"470\" y=\"104\" fill=\"#475569\" font-family=\"monospace\" font-size=\"9.5\">200 OK {\"sales\": 42000}</text>\n\n  <text x=\"188\" y=\"88\" fill=\"#0284c7\" font-size=\"16\" font-weight=\"bold\">⇄</text>\n  <text x=\"406\" y=\"88\" fill=\"#16a34a\" font-size=\"16\" font-weight=\"bold\">⇄</text>\n\n  <rect x=\"38\" y=\"136\" width=\"584\" height=\"54\" rx=\"8\" fill=\"#0f172a\"/>\n  <text x=\"50\" y=\"156\" fill=\"#fde047\" font-family=\"monospace\" font-size=\"11\" font-weight=\"bold\">Methods: GET (Read) | POST (Create) | PUT (Update) | DELETE (Remove)</text>\n  <text x=\"50\" y=\"176\" fill=\"#5eead4\" font-family=\"monospace\" font-size=\"11\" font-weight=\"bold\">Status: 200 OK | 400 Bad Req | 401/403 Auth Error | 404 Not Found | 429 Limit | 500 Server</text>\n</svg>"
    },
    {
      "id": "tb_net",
      "title": "Internet, Cloud, Databases & Security Basics (Everyday Tech IQ)",
      "level": "Core",
      "timeMins": 8,
      "hinglish": "Normally har tech professional ko 6 words pata hone chahiye: **IP Address** (device ka ghar ka pata), **DNS** (website naam ko IP mein badalne wali phonebook), **HTTPS** (encrypted safe lock), **VPN** (office network ka private tunnel), **Cloud Storage vs Database** (Photos/PDFs Object Storage/Drive mein jaate hain, jabki Rows/Tables SQL Database mein), aur **CDN** (India ke paas wale server se fast photo/video load karna — jaise Instagram karta hai!).",
      "english": "Core infrastructure literacy covers IP/DNS routing, HTTPS/TLS encryption, LAN/WAN/VPN networking, separating relational Databases (metadata & rows) from Object Storage (media/files like S3) and CDNs (edge caching for low latency), plus basic caching (Redis) and async queues for scalable apps.",
      "indianCase": "Instagram jab aap photo upload karte ho toh photo Object Storage mein jati hai, caption/likes SQL Database mein, aur India mein fast loading CDN edge server se hoti hai!",
      "syntax": "Simple Mental Map:\n• Structured Rows (Sales, Users) ➔ SQL Database\n• Heavy Files (Photos, PDFs, Videos) ➔ Object Storage (S3 / Drive)\n• Fast Global Loading ➔ CDN + Cache\n• Safe Connection ➔ HTTPS (Encrypted)",
      "ioTable": [
        [
          "Term",
          "1-Line Simple Meaning"
        ],
        [
          "DNS",
          "Domain (google.com) → IP address translator"
        ],
        [
          "HTTPS",
          "Encrypted secure web traffic (padlock icon)"
        ],
        [
          "CDN",
          "Nearby cache server for instant loading"
        ],
        [
          "VPN",
          "Encrypted private tunnel for safe remote work"
        ]
      ],
      "microWin": "Yaad rakho: Kabhi bhi raw videos/photos SQL database ke andar store nahi karte — database mein sirf file ka URL link rakhte hain!",
      "interviewQ": "Q: HTTP aur HTTPS mein kya difference hai? — Ans: HTTPS mein SSL/TLS encryption hota hai taaki passwords, UPI details aur API keys beech mein koi hack/read na kar sake.",
      "svg": ""
    }
  ],
  "situations": [
    {
      "situation": "API call mein 401 ya 403 error aa raha hai",
      "why": "API key galat, expired, ya restricted hai.",
      "fix": "Key mein extra space check karein aur confirm karein ki API enabled hai.",
      "code": "Check API Key + Permissions"
    },
    {
      "situation": "API call mein 429 Too Many Requests aa raha hai",
      "why": "Free tier ka per-minute request limit cross ho gaya.",
      "fix": "30–60 second wait karein ya requests ke beech sleep/delay daalein.",
      "code": "time.sleep(2)  # Retry with backoff"
    },
    {
      "situation": "Browser ya app mein purana version atka hua dikh raha hai (Update ke baad bhi)",
      "why": "Browser/PWA cache purani file dikha raha hai.",
      "fix": "Ctrl+Shift+R (Hard Refresh) ya Site Data clear karke reload karein.",
      "code": "Ctrl + Shift + R  (Laptop) | Clear Site Data (Phone)"
    },
    {
      "situation": "Galti se important browser tab ya Excel window band ho gayi",
      "why": "Accidental click on X.",
      "fix": "Chrome mein Ctrl+Shift+T dabao — band hua tab turant wapas aa jayega!",
      "code": "Ctrl + Shift + T (Reopen Closed Tab)"
    }
  ]
};

window.SQL_UNIVERSE_COURSES = window.CELESTIA_COURSES;
