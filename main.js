/**
 * main.js - Cybersecurity Projects Blog Engine & Hidden Admin CMS
 */

document.addEventListener('DOMContentLoaded', () => {
  initLocalStorageDbs();
  initBackgroundNodes();
  initProjectsEngine();
  initAdminCmsEngine();
  checkSessionStatus();
});

/* ==========================================================================
   1. Floating Network Nodes Background Animation
   ========================================================================== */
function initBackgroundNodes() {
  const canvas = document.getElementById('nodes-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const particles = [];
  const maxDistance = 110;
  const particleCount = Math.min(60, Math.floor((width * height) / 20000));

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 2 + 1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 255, 209, 0.4)';
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];
      p1.update();
      p1.draw();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          const alpha = (1 - dist / maxDistance) * 0.12;
          ctx.strokeStyle = `rgba(0, 255, 209, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }

  animate();

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });
}

/* ==========================================================================
   2. LocalStorage Database Seeds
   ========================================================================== */
const DEFAULT_CATEGORIES = [
  { id: "cat-1", name: "Password Security", slug: "password-security", color: "#00FFD1" },
  { id: "cat-2", name: "Cryptography", slug: "cryptography", color: "#B026FF" },
  { id: "cat-3", name: "Steganography", slug: "steganography", color: "#00B7FF" },
  { id: "cat-4", name: "Malware Analysis", slug: "malware-analysis", color: "#FF0040" },
  { id: "cat-5", name: "Web Security", slug: "web-security", color: "#00FF41" },
  { id: "cat-6", name: "AI Security", slug: "ai-security", color: "#FF8C00" },
  { id: "cat-7", name: "Digital Forensics", slug: "digital-forensics", color: "#FF00EA" }
];

const DEFAULT_MEDIA = [
  { id: "media-1", name: "bg_placeholder.png", type: "image", url: "bg_placeholder.png", size: "245 KB", date: "2026-06-09" },
  { id: "media-2", name: "network_mesh.jpg", type: "image", url: "network_mesh.jpg", size: "512 KB", date: "2026-06-09" },
  { id: "media-3", name: "malware_sandbox_report.pdf", type: "pdf", url: "#", size: "1.2 MB", date: "2026-06-09" }
];

const DEFAULT_BLOGS = [
  {
    id: "blog-1",
    title: "Understanding AES vs RSA Encryption Performance",
    slug: "aes-vs-rsa-performance",
    category: "Cryptography",
    summary: "A brief architectural comparison analyzing standard hardware throughput speeds of symmetric ciphers against prime factorization protocols.",
    content: "### Symmetric vs Asymmetric Architecture\nSymmetric algorithms use the same key for encryption and decryption, making them fast and suitable for bulk data transfer. AES (Advanced Encryption Standard) operates on blocks of 128 bits, using keys of 128, 192, or 256 bits.\n\n### Mathematical Overhead\nRSA (Rivest-Shamir-Adleman) relies on the prime factorization problem, requiring huge keys (e.g. 2048 or 4096 bits) and heavy modular exponentiation. This causes substantial CPU load, which is why it is used for secure key exchanges (like TLS handshakes) rather than bulk data payloads.\n\n#### Summary Table\n| Cipher | Key Length | Performance | Typical Use Case |\n| :--- | :--- | :--- | :--- |\n| AES-256 | 256 bits | Fast (Hardware acceleration) | Disk encryption, TLS data |\n| RSA-2048 | 2048 bits | Slow (Heavy Math) | Signature verification, Key distribution |",
    author: "Master09",
    tags: ["[AES]", "[RSA]", "[PERFORMANCE]"],
    status: "published",
    created_at: "2026-06-09",
    updated_at: "2026-06-09"
  },
  {
    id: "blog-2",
    title: "Heuristics and EDR Evasion in Sandbox Labs",
    slug: "heuristics-and-edr-evasion",
    category: "Malware Analysis",
    summary: "Analyzing detection methodologies used by modern Endpoint Detection and Response systems to flag process hollowing.",
    content: "### Process Hollowing Mechanics\nProcess hollowing is a evasion technique where a legitimate process (like svchost.exe) is spawned in a suspended state, its memory is unmapped, and malicious code is injected in its place before resuming execution.\n\n### EDR Detection Strategies\n1. **API Hooking**: Monitoring suspicious sequences of calls such as VirtualAllocEx, WriteProcessMemory, and SetThreadContext.\n2. **Memory Page Integrity**: Flagging executable pages containing PE headers that are marked writable (PAGE_EXECUTE_READWRITE).\n3. **Behavioral Indicators**: Analyzing parent-child process tree mismatches.",
    author: "Master09",
    tags: ["[EDR]", "[EVASION]", "[MALWARE]"],
    status: "published",
    created_at: "2026-06-09",
    updated_at: "2026-06-09"
  }
];

const SEED_PROJECTS = [
  {
    id: "topic-1",
    title: "Password Strength Checker",
    slug: "password-checker",
    category: "Password Security",
    difficulty: "easy",
    readTime: "4 min read",
    thumbnail: "bg_placeholder.png",
    excerpt: "Evaluate password strength in real-time using entropy equations, dictionary matching lists, and secure breach checking models.",
    content: "A security auditing utility that analyzes proposed user credentials. Rather than checking simple regex rules, it evaluates true entropy, searches local breach lists, and alerts on easily guessable patterns.",
    attacker: "Attackers feed stolen database hashes into password-cracking rigs running Hashcat or John the Ripper. If users configure weak passwords, these GPU arrays find matches within seconds.",
    defender: "Defenders block standard brute-force vectors by implementing entropy policies, preventing credential reuse, and rejecting passwords discovered in public breach disclosures (e.g. RockYou).",
    tags: ["[AUTH]", "[SECURITY]", "[CRYPTO]"],
    status: "published",
    created_at: "2026-06-09",
    updated_at: "2026-06-09"
  },
  {
    id: "topic-2",
    title: "OSINT Passlist Generator",
    slug: "passlist-generator",
    category: "Password Security",
    difficulty: "medium",
    readTime: "6 min read",
    thumbnail: "bg_placeholder.png",
    excerpt: "Generate customized user-targeted wordlists based on target profiling, keyboard patterns, and leet-speak conversions.",
    content: "A targeted passlist generator that maps personal facts (birthdays, family names, cities, hobbies) and generates thousands of permutations, simulating a customized profile attack.",
    attacker: "Threat actors gather intelligence from LinkedIn, Facebook, and company portals to build localized passlists, increasing the success rate of credential stuffing bypasses.",
    defender: "Security teams execute similar custom mutations against core user tables to identify and force change alerts on susceptible personnel credentials.",
    tags: ["[OSINT]", "[BRUTE-FORCE]", "[WORDLIST]"],
    status: "published",
    created_at: "2026-06-09",
    updated_at: "2026-06-09"
  },
  {
    id: "topic-3",
    title: "Credential Hash Decoder",
    slug: "hash-decoder",
    category: "Password Security",
    difficulty: "medium",
    readTime: "5 min read",
    thumbnail: "bg_placeholder.png",
    excerpt: "Crack and audit MD5, SHA-1, and SHA-256 password hashes using precomputed dictionary lookups and salting tests.",
    content: "An auditing system demonstrating how cryptography hashes are reversed. It compares target inputs against precompiled datasets, highlighting why plain hashes are insecure.",
    attacker: "Once a SQL injection extracts password databases, attackers match raw MD5/SHA-1 hashes with online lookup databases or crack them locally using GPU-assisted dictionary attacks.",
    defender: "Systems engineers deploy slow, salted hashing schemes like bcrypt, Argon2, or PBKDF2, forcing attackers to compute hashes sequentially with massive computational overhead.",
    tags: ["[HASHING]", "[RAINBOW-TABLE]", "[SHA-256]"],
    status: "published",
    created_at: "2026-06-09",
    updated_at: "2026-06-09"
  },
  {
    id: "topic-4",
    title: "Symmetric Cipher Suite (AES)",
    slug: "symmetric-crypto",
    category: "Cryptography",
    difficulty: "medium",
    readTime: "5 min read",
    thumbnail: "bg_placeholder.png",
    excerpt: "Encrypt and decrypt payloads with AES-256, examining block cipher modes, initialization vectors (IDs), and ciphertext corruption.",
    content: "A demonstration suite for symmetric encryption (AES). It models encryption routines, explaining block sizing, padding requirements, and authentication mechanisms.",
    attacker: "Since brute-forcing AES-256 is mathematically impossible today, attackers target key storage in memory, capture hardcoded keys, or exploit flawed modes like ECB.",
    defender: "Defenders use authenticated modes like AES-GCM (which detects modifications) and protect keys inside Hardware Security Modules (HSMs) or vault systems.",
    tags: ["[AES-256]", "[CIPHER-MODES]", "[INTEGRITY]"],
    status: "published",
    created_at: "2026-06-09",
    updated_at: "2026-06-09"
  },
  {
    id: "topic-5",
    title: "Asymmetric RSA Key Exchange",
    slug: "asymmetric-crypto",
    category: "Cryptography",
    difficulty: "hard",
    readTime: "7 min read",
    thumbnail: "bg_placeholder.png",
    excerpt: "Generate RSA key pairs, encrypt messages with public keys, and verify digital signatures for secure communication.",
    content: "A learning console demonstrating public-key cryptography. Users generate key pairs, exchange public keys, encrypt secret payloads, and sign documents to guarantee authenticity.",
    attacker: "Attackers look for compromised private keys, exploit flawed random number generators, or target outdated key lengths (e.g. RSA-1024) to execute man-in-the-middle decryption.",
    defender: "Defenders enforce minimum key sizes of RSA-2048 or migrate to modern Elliptic Curve Cryptography (ECC) and monitor for certificate revocation.",
    tags: ["[RSA]", "[PUBLIC-KEY]", "[SIGNATURE]"],
    status: "published",
    created_at: "2026-06-09",
    updated_at: "2026-06-09"
  },
  {
    id: "topic-6",
    title: "LSB Image Steganography",
    slug: "steganography",
    category: "Steganography",
    difficulty: "medium",
    readTime: "6 min read",
    thumbnail: "bg_placeholder.png",
    excerpt: "Conceal and extract secret messages inside PNG images using Least Significant Bit (LSB) manipulation.",
    content: "An educational tool that embeds text inside image pixels. It alters the lowest bit of red, green, and blue values, keeping changes invisible to the naked eye.",
    attacker: "Advanced persistent threats (APTs) use steganography to sneak malware configurations or stolen data past security firewalls inside harmless image files.",
    defender: "Defenders monitor image entropy, compare pixel distributions, and run steganalysis scripts to identify anomalous files.",
    tags: ["[LSB]", "[COVERT-CHANNEL]", "[STEGANALYSIS]"],
    status: "published",
    created_at: "2026-06-09",
    updated_at: "2026-06-09"
  },
  {
    id: "topic-7",
    title: "PDF Crypt Locker Audit",
    slug: "pdf-locker",
    category: "Cryptography",
    difficulty: "medium",
    readTime: "5 min read",
    thumbnail: "bg_placeholder.png",
    excerpt: "Lock and secure PDF files using AES-256, while auditing suspicious JavaScript and structural anomalies.",
    content: "A utility that applies robust AES-256 protection to PDFs, alongside an audit scanner that checks for embedded scripts or suspicious execution objects.",
    attacker: "Attackers embed malicious scripts or exploit code inside PDF streams. When a user opens the PDF, the script triggers a background malware download.",
    defender: "Security gateways scan incoming files for objects like /JS or /Launch, disabling automatic script execution in corporate readers.",
    tags: ["[PDF-STRUCTURE]", "[ENCRYPTION]", "[SANDBOX]"],
    status: "published",
    created_at: "2026-06-09",
    updated_at: "2026-06-09"
  },
  {
    id: "topic-8",
    title: "DoS Flooding & Rate Limiting",
    slug: "dos-simulation",
    category: "Web Security",
    difficulty: "medium",
    readTime: "5 min read",
    thumbnail: "bg_placeholder.png",
    excerpt: "Simulate application-layer GET floods and implement defensive rate limiters (Token Bucket algorithm).",
    content: "A demonstration testing rate limits under a high-volume request flood, showing how token-bucket algorithms drop traffic to keep servers online.",
    attacker: "Attackers use scripts to send thousands of resource-heavy requests per second, exhausting connection pools and taking the website offline.",
    defender: "Defenders implement web application firewalls (WAFs), token-bucket rate limits, and caching to protect backend resources from overload.",
    tags: ["[SYN-FLOOD]", "[RATE-LIMITING]", "[TOKEN-BUCKET]"],
    status: "published",
    created_at: "2026-06-09",
    updated_at: "2026-06-09"
  },
  {
    id: "topic-9",
    title: "DDoS Botnet Visualizer",
    slug: "ddos-visualization",
    category: "Web Security",
    difficulty: "hard",
    readTime: "6 min read",
    thumbnail: "bg_placeholder.png",
    excerpt: "Analyze distributed botnet coordination, command-and-control (C2) flows, and scrubbing-center mitigations.",
    content: "A simulation of a distributed denial-of-service attack, illustrating how a central command-and-control server directs compromised machines to flood a target.",
    attacker: "By exploiting weak IoT credentials, attackers assemble large botnets to launch massive floods exceeding several hundred gigabits per second.",
    defender: "Enterprises route traffic through specialized scrubbing centers (e.g. Cloudflare) that drop flood traffic while passing clean user packets.",
    tags: ["[BOTNET]", "[C2-FLOWS]", "[SCRUBBING-CENTER]"],
    status: "published",
    created_at: "2026-06-09",
    updated_at: "2026-06-09"
  },
  {
    id: "topic-10",
    title: "WebRat Remote Shell Simulator",
    slug: "webrat-simulation",
    category: "Malware Analysis",
    difficulty: "hard",
    readTime: "7 min read",
    thumbnail: "bg_placeholder.png",
    excerpt: "Analyze reverse shell connections, persistent registry keys, and endpoint defense detection strategies.",
    content: "An educational simulator mapping a Remote Access Trojan (RAT) connection, explaining how outbound connections bypass firewalls and maintain access.",
    attacker: "Attackers infect systems via phishing to launch an outbound connection back to their server, bypassing standard firewall checks.",
    defender: "Defenders use Endpoint Detection and Response (EDR) to flag rogue background processes and identify persistent registry changes.",
    tags: ["[REVERSE-SHELL]", "[PERSISTENCE]", "[EDR-DETECTION]"],
    status: "published",
    created_at: "2026-06-09",
    updated_at: "2026-06-09"
  },
  {
    id: "topic-11",
    title: "Educational Virus & Yara Audit",
    slug: "virus-yara",
    category: "Malware Analysis",
    difficulty: "hard",
    readTime: "7 min read",
    thumbnail: "bg_placeholder.png",
    excerpt: "Study safe replication patterns in isolated virtual environments and write custom YARA rules to detect them.",
    content: "An educational sandbox explaining how viruses infect files, alongside a YARA rule editor to locate signature patterns in memory.",
    attacker: "Viruses attach themselves to clean host files, run their payload during normal execution, and search the disk to infect other programs.",
    defender: "Defenders scan disks with YARA rules, matching specific hex patterns and strings to identify and isolate malicious files.",
    tags: ["[REPLICATION]", "[YARA-RULES]", "[SIGNATURES]"],
    status: "published",
    created_at: "2026-06-09",
    updated_at: "2026-06-09"
  },
  {
    id: "topic-12",
    title: "Credential Phishing Simulator",
    slug: "phishing-sim",
    category: "Web Security",
    difficulty: "easy",
    readTime: "4 min read",
    thumbnail: "bg_placeholder.png",
    excerpt: "Audit email authentication records (SPF, DKIM, DMARC) and identify lookalike domains in mock phishing campaigns.",
    content: "An auditing dashboard displaying fake landing pages and email headers, highlighting spoofing markers and email verification issues.",
    attacker: "Attackers clone portal login pages, register lookalike domains, and spoof email headers to trick users into providing credentials.",
    defender: "Defenders enforce SPF, DKIM, and DMARC verification rules, block lookalike registrations, and use hardware MFA (FIDO2) to prevent credential theft.",
    tags: ["[SPF-DKIM]", "[DMARC]", "[SPOOFING]"],
    status: "published",
    created_at: "2026-06-09",
    updated_at: "2026-06-09"
  },
  {
    id: "topic-13",
    title: "Malware Assembly Sandbox",
    slug: "malware-assembly",
    category: "Malware Analysis",
    difficulty: "hard",
    readTime: "8 min read",
    thumbnail: "bg_placeholder.png",
    excerpt: "Assemble functional malware modules in a safe educational simulator, attempting to evade antivirus layers.",
    content: "An educational sandbox game where users assemble keyloggers, persistence tools, and encryptors to learn how malware functions and evade basic AV checks.",
    attacker: "Attackers write modular payloads, encrypt sensitive strings, and use anti-sandbox loops to hide malicious actions from dynamic analysis.",
    defender: "Security analysts run suspicious files in isolated sandboxes, monitor system calls, and create behavior-based rules to detect evasive tools.",
    tags: ["[SANDBOX-LAB]", "[AV-EVASION]", "[OBFUSCATION]"],
    status: "published",
    created_at: "2026-06-09",
    updated_at: "2026-06-09"
  },
  {
    id: "topic-14",
    title: "AI Phishing & Classifier Lab",
    slug: "ai-hacking",
    category: "AI Security",
    difficulty: "medium",
    readTime: "6 min read",
    thumbnail: "bg_placeholder.png",
    excerpt: "Compare AI-generated phishing emails against classification models (Naive Bayes) trained to detect them.",
    content: "An educational suite demonstrating AI-assisted social engineering. Users generate mock phishing emails and test them against a classifier trained to flag machine-generated text.",
    attacker: "Attackers use LLMs to scale hyper-targeted phishing campaigns without grammar issues, and apply models like PassGAN to crack passwords.",
    defender: "Defenders deploy machine-learning models to analyze email structure, monitor user behavior, and flag automated social engineering attempts.",
    tags: ["[PASSGAN]", "[LLM-ABUSE]", "[CLASSIFIER]"],
    status: "published",
    created_at: "2026-06-09",
    updated_at: "2026-06-09"
  },
  {
    id: "topic-15",
    title: "Volatile Memory Forensic Investigator",
    slug: "ram-forensics",
    category: "Digital Forensics",
    difficulty: "hard",
    readTime: "8 min read",
    thumbnail: "bg_placeholder.png",
    excerpt: "Analyze raw RAM dumps using Volatility command simulations to locate hidden processes and extract encryption keys.",
    content: "A forensic terminal simulator showing how volatile RAM is analyzed. Users run commands to discover injected DLLs, trace parent processes, and extract encryption keys.",
    attacker: "Malware runs entirely in memory (fileless attacks) or uses process hollowing to hide inside system files, avoiding static antivirus scans.",
    defender: "Incident responders take full RAM dumps of infected systems, tracing active connections and extracting cryptographic keys from memory.",
    tags: ["[VOLATILITY]", "[RAM-FORENSICS]", "[INCIDENT]"],
    status: "published",
    created_at: "2026-06-09",
    updated_at: "2026-06-09"
  }
];

function initLocalStorageDbs() {
  if (!localStorage.getItem('cms_categories')) {
    localStorage.setItem('cms_categories', JSON.stringify(DEFAULT_CATEGORIES));
  }
  if (!localStorage.getItem('cms_projects')) {
    localStorage.setItem('cms_projects', JSON.stringify(SEED_PROJECTS));
  }
  if (!localStorage.getItem('cms_blogs')) {
    localStorage.setItem('cms_blogs', JSON.stringify(DEFAULT_BLOGS));
  }
  if (!localStorage.getItem('cms_media')) {
    localStorage.setItem('cms_media', JSON.stringify(DEFAULT_MEDIA));
  }
  if (!localStorage.getItem('cms_logs')) {
    const defaultLogs = [
      `[2026-06-09 13:13:30] CMS Local Database seeding completed.`,
      `[2026-06-09 13:13:32] Loading 15 pre-seeded cybersecurity project nodes.`,
      `[2026-06-09 13:13:35] Sandbox simulator telemetry channels listening.`
    ];
    localStorage.setItem('cms_logs', JSON.stringify(defaultLogs));
  }
}

// Utility Database Getters
function getDbProjects() { return JSON.parse(localStorage.getItem('cms_projects')); }
function saveDbProjects(data) { localStorage.setItem('cms_projects', JSON.stringify(data)); }
function getDbBlogs() { return JSON.parse(localStorage.getItem('cms_blogs')); }
function saveDbBlogs(data) { localStorage.setItem('cms_blogs', JSON.stringify(data)); }
function getDbCategories() { return JSON.parse(localStorage.getItem('cms_categories')); }
function saveDbCategories(data) { localStorage.setItem('cms_categories', JSON.stringify(data)); }
function getDbMedia() { return JSON.parse(localStorage.getItem('cms_media')); }
function saveDbMedia(data) { localStorage.setItem('cms_media', JSON.stringify(data)); }

function logCmsActivity(msg) {
  const logs = JSON.parse(localStorage.getItem('cms_logs')) || [];
  const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
  logs.push(`[${timestamp}] ${msg}`);
  localStorage.setItem('cms_logs', JSON.stringify(logs.slice(-50))); // Cap at 50 logs
  loadDashboardLogs();
}

/* ==========================================================================
   3. Public View Projects Engine & Rendering Logic
   ========================================================================== */
let activeCategory = 'all';
let searchQuery = '';

function initProjectsEngine() {
  renderBlogGrid();
  setupFilterListeners();
  setupSearchListener();
  setupModalListeners();
  setupFeaturedActions();
}

function getFilteredProjects() {
  const projects = getDbProjects();
  return projects.filter(project => {
    // Only display published items on the public interface
    if (project.status !== 'published') return false;
    
    const matchesCategory = activeCategory === 'all' || project.category === activeCategory;
    const matchesSearch = searchQuery === '' || 
      project.title.toLowerCase().includes(searchQuery) ||
      project.excerpt.toLowerCase().includes(searchQuery) ||
      project.category.toLowerCase().includes(searchQuery) ||
      project.tags.some(tag => tag.toLowerCase().includes(searchQuery));
    return matchesCategory && matchesSearch;
  });
}

function renderBlogGrid() {
  const grid = document.getElementById('blog-grid');
  if (!grid) return;

  const filtered = getFilteredProjects();
  const categories = getDbCategories();
  grid.innerHTML = '';

  // Update Stats count dynamically
  const projectsList = getDbProjects();
  const domains = [...new Set(projectsList.map(p => p.category))];
  const publishedCount = projectsList.filter(p => p.status === 'published').length;
  
  const statsProjects = document.getElementById('stats-projects-count');
  if (statsProjects) statsProjects.innerText = `${publishedCount}+`;
  const statsDomains = document.getElementById('stats-domains-count');
  if (statsDomains) statsDomains.innerText = domains.length;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1/-1; text-align: center; padding: 3rem 0; font-family: var(--font-mono);">
        <p style="color: var(--text-dark); font-size: 1.2rem; margin-bottom: 0.5rem;">[!] NO PROJECTS FOUND MATCHING QUERY</p>
        <span style="font-size: 0.8rem; color: var(--text-dark);">Adjust filters or try a different search phrase.</span>
      </div>
    `;
    return;
  }

  filtered.forEach(project => {
    const catData = categories.find(c => c.name === project.category) || { color: "#00FFD1" };
    
    const card = document.createElement('article');
    card.className = 'blog-card';
    card.style.setProperty('--card-accent', catData.color);
    
    // Hex to RGB conversion for box-shadow glow
    const hex = catData.color.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    card.style.setProperty('--card-accent-rgb', `${r}, ${g}, ${b}`);
    
    // Create preview widget markup dynamically based on project slug
    let widgetMarkup = '';
    if (project.slug === 'password-checker') {
      widgetMarkup = `
        <div class="card-widget">
          <div class="widget-label">PASSWORD STRENGTH</div>
          <div class="widget-value-row">
            <span class="widget-value" style="color:var(--accent-pwd);">SECURE</span>
            <span>82%</span>
          </div>
          <div class="widget-bar"><div class="widget-bar-fill" style="width: 82%;"></div></div>
        </div>
      `;
    } else if (project.slug === 'passlist-generator') {
      widgetMarkup = `
        <div class="card-widget">
          <div class="widget-label">MUTATIONS COMPILED</div>
          <div class="widget-value-row">
            <span class="widget-value" style="color:var(--accent-pwd);">125,000</span>
            <span>PASSWORDS</span>
          </div>
        </div>
      `;
    } else if (project.slug === 'hash-decoder') {
      widgetMarkup = `
        <div class="card-widget">
          <div class="widget-label">CRACK PROGRESS</div>
          <div class="widget-value-row">
            <span class="widget-value" style="color:var(--accent-pwd);">SHA-256</span>
            <span>67% RECOVERED</span>
          </div>
          <div class="widget-bar"><div class="widget-bar-fill" style="width: 67%;"></div></div>
        </div>
      `;
    } else if (project.slug === 'symmetric-crypto') {
      widgetMarkup = `
        <div class="card-widget">
          <div class="widget-label">CIPHER INTEGRITY</div>
          <div class="widget-value-row">
            <span class="widget-value" style="color:var(--accent-crypto);">AES-256 (GCM)</span>
            <span>SECURE</span>
          </div>
        </div>
      `;
    } else {
      widgetMarkup = `
        <div class="card-widget">
          <div class="widget-label">STATUS</div>
          <div class="widget-value-row">
            <span class="widget-value" style="color: ${catData.color};">VERIFIED</span>
            <span style="font-size:0.65rem;">READY</span>
          </div>
        </div>
      `;
    }

    card.innerHTML = `
      <div class="card-top">
        <div class="card-icon-wrapper">🛡️</div>
        <div class="card-badges">
          <span class="badge badge-category">${project.category}</span>
          <span class="badge badge-difficulty difficulty-${project.difficulty}">${project.difficulty}</span>
        </div>
      </div>
      <div class="card-main">
        <h3>${project.title}</h3>
        <p>${project.excerpt}</p>
        ${widgetMarkup}
      </div>
      <div class="card-tags">
        ${project.tags.map(tag => `<span>${tag}</span>`).join(' ')}
      </div>
      <div class="card-actions">
        <button class="btn-sm btn-sm-primary" onclick="event.stopPropagation(); openProjectDetail('${project.id}')">Read More</button>
        <button class="btn-sm btn-sm-secondary" onclick="event.stopPropagation(); openProjectDemo('${project.id}')">View Demo</button>
      </div>
    `;

    card.addEventListener('click', () => {
      openProjectDetail(project.id);
    });

    grid.appendChild(card);
  });
}

function setupFilterListeners() {
  const buttons = document.querySelectorAll('.category-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-category');
      
      const activeColor = btn.style.getPropertyValue('--active-accent');
      document.getElementById('category-bar').style.setProperty('--active-accent', activeColor);
      
      renderBlogGrid();
    });
  });
}

function setupSearchListener() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderBlogGrid();
    });
  }
  
  const heroReadBlogs = document.getElementById('hero-read-blogs');
  if (heroReadBlogs) {
    heroReadBlogs.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById('search-input').focus();
    });
  }
}

function setupFeaturedActions() {
  const readBtn = document.getElementById('featured-read-btn');
  const demoBtn = document.getElementById('featured-demo-btn');
  
  // Update Featured project block with dynamic top project data
  const publishedProjects = getDbProjects().filter(p => p.status === 'published');
  if (publishedProjects.length > 0) {
    const topProject = publishedProjects[0];
    const featuredTitle = document.getElementById('featured-title');
    const featuredDesc = document.getElementById('featured-description');
    const featuredTags = document.getElementById('featured-tags-container');
    
    if (featuredTitle) featuredTitle.innerText = topProject.title;
    if (featuredDesc) featuredDesc.innerText = topProject.excerpt;
    if (featuredTags) {
      featuredTags.innerHTML = topProject.tags.map(t => `<span>${t}</span>`).join('');
    }
    
    if (readBtn) {
      readBtn.onclick = () => openProjectDetail(topProject.id);
    }
    if (demoBtn) {
      demoBtn.onclick = () => openProjectDemo(topProject.id);
    }
  }
}

/* ==========================================================================
   4. Blog Detail Modal and Tab Navigation
   ========================================================================== */
let currentProject = null;

function setupModalListeners() {
  const closeBtn = document.getElementById('modal-close-btn');
  const overlay = document.getElementById('modal-overlay');
  
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
  }

  const tabBtns = document.querySelectorAll('.modal-tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const targetTab = btn.getAttribute('data-tab');
      document.querySelectorAll('.modal-tab-panel').forEach(p => p.classList.remove('active'));
      document.getElementById(`tab-${targetTab}`).classList.add('active');
      
      if (targetTab === 'demo' && currentProject) {
        loadDemoSimulator(currentProject);
      }
    });
  });
}

function openProjectDetail(projectId) {
  const project = getDbProjects().find(p => p.id === projectId);
  if (!project) return;

  currentProject = project;
  const categories = getDbCategories();
  const catData = categories.find(c => c.name === project.category) || { color: "#00FFD1" };
  
  // Set modal accent custom property
  const overlay = document.getElementById('modal-overlay');
  overlay.style.setProperty('--modal-accent', catData.color);

  // Hex to RGB
  const hex = catData.color.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  overlay.style.setProperty('--modal-accent-rgb', `${r}, ${g}, ${b}`);

  // Set title and icon
  document.getElementById('modal-icon').innerText = "🛡️";
  document.getElementById('modal-title').innerText = project.title;

  // Build documentation tab
  const docPanel = document.getElementById('tab-documentation');
  
  const attackerText = project.attacker || "Attackers exploit configuration logic to run unauthorized operations.";
  const defenderText = project.defender || "Defenders enforce logging, process isolation, and security signatures.";
  const architectureTools = project.tags ? project.tags.map(t => t.replace(/[\[\]]/g, '')) : ["Security Workbench"];

  docPanel.innerHTML = `
    <div class="detail-banner">
      <div class="detail-banner-row">
        <span><strong>DOMAIN:</strong> ${project.category}</span>
        <span><strong>DIFFICULTY:</strong> <span class="difficulty-${project.difficulty}" style="font-weight:700; text-transform:uppercase;">${project.difficulty}</span></span>
        <span><strong>READING TIME:</strong> ${project.readTime || "5 min read"}</span>
      </div>
    </div>

    <div class="detail-section">
      <h3>Project Overview</h3>
      <p>${project.content}</p>
      
      <div class="cyber-defense-box">
        <div class="defense-panel attacker">
          <h4>How Attackers Exploit It</h4>
          <ul>
            <li>${attackerText}</li>
          </ul>
        </div>
        <div class="defense-panel defender">
          <h4>How Defenders Respond</h4>
          <ul>
            <li>${defenderText}</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="detail-section">
      <h3>Technical Architecture</h3>
      <p>Modular micro-system built with clean Javascript variables and sandboxed virtual models to trace data flows.</p>
      <h4 style="font-family:var(--font-headings); font-size:0.85rem; color:var(--text-main); margin:1.25rem 0 0.5rem;">Core Technologies &amp; Tools Used:</h4>
      <div class="tools-list">
        ${architectureTools.map(t => `<span>${t}</span>`).join('')}
      </div>
    </div>

    <div class="detail-section">
      <h3>Key Learnings</h3>
      <ul class="learnings-list" style="padding-left:1.25rem;">
        <li>Understanding secure input boundaries and algorithmic performance restrictions.</li>
        <li>Analyzing system responses under simulated attacker probes.</li>
      </ul>
    </div>

    <div class="detail-section">
      <h3>Related Domain Labs</h3>
      <div class="related-grid" id="modal-related-grid"></div>
    </div>
  `;

  // Build related projects
  const relatedGrid = document.getElementById('modal-related-grid');
  const relatedProjects = getDbProjects().filter(p => p.category === project.category && p.id !== project.id && p.status === 'published');
  
  if (relatedProjects.length === 0) {
    relatedGrid.innerHTML = `<span style="color:var(--text-dark); font-size:0.8rem;">No related labs in this domain.</span>`;
  } else {
    relatedGrid.innerHTML = '';
    relatedProjects.forEach(rel => {
      const item = document.createElement('div');
      item.className = 'related-card';
      item.innerHTML = `
        <h5>${rel.title}</h5>
        <p>${rel.excerpt}</p>
      `;
      item.addEventListener('click', () => {
        openProjectDetail(rel.id);
      });
      relatedGrid.appendChild(item);
    });
  }

  // Set active tab to documentation
  document.querySelectorAll('.modal-tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.modal-tab-btn[data-tab="documentation"]').classList.add('active');
  document.querySelectorAll('.modal-tab-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('tab-documentation').classList.add('active');

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function openProjectDemo(projectId) {
  openProjectDetail(projectId);
  document.querySelectorAll('.modal-tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.modal-tab-btn[data-tab="demo"]').classList.add('active');
  document.querySelectorAll('.modal-tab-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('tab-demo').classList.add('active');
  
  const project = getDbProjects().find(p => p.id === projectId);
  if (project) loadDemoSimulator(project);
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('remove');
  document.getElementById('modal-overlay').classList.remove('active');
  document.body.style.overflow = '';
  currentProject = null;
}

/* ==========================================================================
   5. Interactive Mini-Demos Implementations
   ========================================================================== */
function loadDemoSimulator(project) {
  const demoPanel = document.getElementById('tab-demo');
  demoPanel.innerHTML = ''; 

  const consoleContainer = document.createElement('div');
  consoleContainer.className = 'demo-console';
  consoleContainer.innerHTML = `
    <div class="demo-console-header">
      <div class="demo-console-dots">
        <span class="console-dot red"></span>
        <span class="console-dot yellow"></span>
        <span class="console-dot green"></span>
      </div>
      <span>SIMULATOR CONSOLE: ${project.title.toUpperCase()}</span>
    </div>
    <div class="demo-console-body" id="demo-console-body"></div>
  `;
  demoPanel.appendChild(consoleContainer);

  const consoleBody = document.getElementById('demo-console-body');
  
  // Route to visual demos based on slug
  if (project.slug === 'password-checker') {
    runPasswordCheckerDemo(consoleBody);
  } else if (project.slug === 'passlist-generator') {
    runPasslistGeneratorDemo(consoleBody);
  } else if (project.slug === 'hash-decoder') {
    runHashDecoderDemo(consoleBody);
  } else if (project.slug === 'symmetric-crypto') {
    runSymmetricCryptoDemo(consoleBody);
  } else if (project.slug === 'asymmetric-crypto') {
    runAsymmetricCryptoDemo(consoleBody);
  } else if (project.slug === 'steganography') {
    runSteganographyDemo(consoleBody);
  } else if (project.slug === 'dos-simulation') {
    runDosSimulationDemo(consoleBody);
  } else if (project.slug === 'ram-forensics') {
    runRamForensicsDemo(consoleBody);
  } else {
    consoleBody.innerHTML = `
      <p style="color:var(--text-muted); font-size:0.9rem;">The simulation dashboard for ${project.title} tracks network anomalies and operational checks.</p>
      <div class="console-log-area" id="fallback-log">
        [+] System initialized.<br>
        [+] Verifying sandbox configs...<br>
        [+] Active telemetry streams connected.<br>
        [+] Heuristics validation: COMPLETED.<br>
        [+] Ready to deploy laboratory scripts.
      </div>
      <button class="demo-btn" onclick="triggerFallbackLog()">Run Diagnostic Audit</button>
    `;
  }
}

// 5a. Password Checker Simulator
function runPasswordCheckerDemo(container) {
  container.innerHTML = `
    <div class="demo-input-group">
      <label for="pwd-input">Test password strength:</label>
      <input type="text" id="pwd-input" class="demo-textbox" placeholder="Type a password..." autocomplete="off">
    </div>
    <div class="entropy-meter-wrapper">
      <div class="widget-value-row" style="font-size:0.8rem; margin-bottom:0.25rem;">
        <span>Calculated Entropy: <strong id="pwd-entropy" style="color:var(--accent-pwd);">0.00 bits</strong></span>
        <span id="pwd-strength-label" style="color:var(--accent-malware); font-weight:700;">VERY WEAK</span>
      </div>
      <div class="entropy-meter">
        <div class="entropy-bar" id="entropy-bar"></div>
      </div>
    </div>
    <div style="font-size:0.75rem; color:var(--text-muted); line-height:1.5; background:rgba(255,255,255,0.02); padding:0.75rem; border-radius:4px; border:1px solid var(--border-color);">
      <strong>CRACK RESISTANCE ESTIMATION:</strong><br>
      Estimated Brute-Force guesses required: <span id="pwd-guesses" style="color:var(--text-main);">0</span><br>
      Time to crack at 10 billion guesses/sec: <span id="pwd-time" style="color:var(--accent-pwd);">Instant</span>
    </div>
  `;

  const pwdInput = document.getElementById('pwd-input');
  pwdInput.addEventListener('input', () => {
    const val = pwdInput.value;
    if (val === '') {
      document.getElementById('pwd-entropy').innerText = '0.00 bits';
      document.getElementById('pwd-strength-label').innerText = 'VERY WEAK';
      document.getElementById('pwd-strength-label').style.color = 'var(--accent-malware)';
      document.getElementById('entropy-bar').style.width = '0%';
      document.getElementById('entropy-bar').style.backgroundColor = 'var(--accent-malware)';
      document.getElementById('pwd-guesses').innerText = '0';
      document.getElementById('pwd-time').innerText = 'Instant';
      return;
    }

    let pool = 0;
    if (/[a-z]/.test(val)) pool += 26;
    if (/[A-Z]/.test(val)) pool += 26;
    if (/[0-9]/.test(val)) pool += 10;
    if (/[^a-zA-Z0-9]/.test(val)) pool += 33;

    const entropy = val.length * Math.log2(pool || 1);
    document.getElementById('pwd-entropy').innerText = `${entropy.toFixed(2)} bits`;

    const guesses = Math.pow(pool || 1, val.length);
    document.getElementById('pwd-guesses').innerText = guesses.toExponential(2);

    const seconds = guesses / 10000000000;
    let timeText = '';
    if (seconds < 1) timeText = 'Instant';
    else if (seconds < 60) timeText = `${seconds.toFixed(2)} seconds`;
    else if (seconds < 3600) timeText = `${(seconds/60).toFixed(1)} minutes`;
    else if (seconds < 86400) timeText = `${(seconds/3600).toFixed(1)} hours`;
    else if (seconds < 31536000) timeText = `${(seconds/86400).toFixed(1)} days`;
    else if (seconds < 3153600000) timeText = `${(seconds/31536000).toFixed(1)} years`;
    else timeText = 'Centuries / Impractical';

    document.getElementById('pwd-time').innerText = timeText;

    let strength = 'WEAK';
    let color = 'var(--accent-malware)';
    let pct = Math.min(100, (entropy / 80) * 100);

    if (entropy > 60) {
      strength = 'VERY SECURE';
      color = 'var(--accent-web)';
    } else if (entropy > 45) {
      strength = 'SECURE';
      color = 'var(--accent-pwd)';
    } else if (entropy > 25) {
      strength = 'MODERATE';
      color = 'var(--accent-ai)';
    }

    document.getElementById('pwd-strength-label').innerText = strength;
    document.getElementById('pwd-strength-label').style.color = color;
    document.getElementById('entropy-bar').style.width = `${pct}%`;
    document.getElementById('entropy-bar').style.backgroundColor = color;
  });
}

// 5b. Passlist Generator Simulator
function runPasslistGeneratorDemo(container) {
  container.innerHTML = `
    <div class="demo-row">
      <div class="demo-col">
        <div class="demo-input-group">
          <label>Target profile keywords:</label>
          <input type="text" id="gen-name" class="demo-textbox" placeholder="First / Surname (e.g. Alex)" style="margin-bottom:0.4rem;">
          <input type="text" id="gen-year" class="demo-textbox" placeholder="Birth Year (e.g. 1994)" style="margin-bottom:0.4rem;">
          <input type="text" id="gen-special" class="demo-textbox" placeholder="Key Domain/Pet (e.g. Boston)">
        </div>
        <div style="margin-top:1rem; font-size:0.75rem; display:flex; flex-direction:column; gap:0.4rem;">
          <label><input type="checkbox" id="chk-leet" checked> Use Leet substitutions (e.g. a -> 4)</label>
          <label><input type="checkbox" id="chk-spec" checked> Append typical symbols (e.g. !, @, 2024)</label>
        </div>
        <button class="demo-btn" id="passlist-gen-btn" style="margin-top:1.25rem; width:100%;">Compile Passlist</button>
      </div>
      <div class="demo-col">
        <label style="font-family:var(--font-headings); font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:0.5rem;">COMPILED BRUTE-FORCE STRINGS:</label>
        <textarea id="gen-results" class="demo-textbox" style="width:100%; height:160px; font-size:0.75rem; resize:none; line-height:1.4; color:var(--accent-pwd);" readonly>[Press Compile to generate records]</textarea>
      </div>
    </div>
  `;

  const compileBtn = document.getElementById('passlist-gen-btn');
  compileBtn.addEventListener('click', () => {
    const name = document.getElementById('gen-name').value.trim();
    const year = document.getElementById('gen-year').value.trim();
    const spec = document.getElementById('gen-special').value.trim();
    
    if (!name && !year && !spec) {
      alert('Please fill out at least one target profiling keyword.');
      return;
    }

    const leet = document.getElementById('chk-leet').checked;
    const appendSpec = document.getElementById('chk-spec').checked;

    const baseWords = [];
    if (name) {
      baseWords.push(name.toLowerCase());
      baseWords.push(name.charAt(0).toUpperCase() + name.slice(1).toLowerCase());
    }
    if (year) baseWords.push(year);
    if (spec) {
      baseWords.push(spec.toLowerCase());
      baseWords.push(spec.charAt(0).toUpperCase() + spec.slice(1).toLowerCase());
    }

    let mutations = [];
    baseWords.forEach(w => {
      mutations.push(w);
      if (year && w !== year) {
        mutations.push(w + year);
        mutations.push(w + "_" + year);
      }
    });

    if (leet) {
      const leetSub = (str) => {
        return str
          .replace(/[aA]/g, '4')
          .replace(/[eE]/g, '3')
          .replace(/[iI]/g, '1')
          .replace(/[oO]/g, '0')
          .replace(/[sS]/g, '5');
      };
      const temp = [...mutations];
      temp.forEach(m => {
        const substituted = leetSub(m);
        if (substituted !== m) mutations.push(substituted);
      });
    }

    if (appendSpec) {
      const symbols = ['!', '@', '#', '123', '!', '2025'];
      const temp = [...mutations];
      temp.forEach(m => {
        symbols.forEach(sym => {
          mutations.push(m + sym);
        });
      });
    }

    mutations = [...new Set(mutations)].slice(0, 15);
    document.getElementById('gen-results').value = mutations.join('\n');
  });
}

// 5c. Credential Hash Decoder Simulator
function runHashDecoderDemo(container) {
  container.innerHTML = `
    <div class="demo-input-group">
      <label>Target cryptographic hash digest:</label>
      <div style="display:flex; gap:0.5rem;">
        <input type="text" id="hash-input" class="demo-textbox" style="flex:1;" placeholder="Paste Hex Hash..." value="5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8">
        <select id="hash-select" class="demo-textbox" style="width:120px; font-size:0.75rem;">
          <option value="5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8">SHA-256 (password)</option>
          <option value="098f6bcd4621d373cade4e832627b4f6">MD5 (test)</option>
          <option value="8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918">SHA-256 (admin123)</option>
        </select>
      </div>
    </div>
    <div class="console-log-area" id="hash-decoder-logs">[i] Ready to scan dictionary lists...</div>
    <button class="demo-btn" id="hash-decode-btn">Run Dictionary Attack</button>
  `;

  document.getElementById('hash-select').addEventListener('change', (e) => {
    document.getElementById('hash-input').value = e.target.value;
  });

  const decodeBtn = document.getElementById('hash-decode-btn');
  decodeBtn.addEventListener('click', () => {
    const hash = document.getElementById('hash-input').value.trim();
    const logBox = document.getElementById('hash-decoder-logs');
    
    logBox.innerHTML = `[+] Initiating reverse scan on hash digest: ${hash.substring(0, 20)}...<br>`;
    
    let dots = 0;
    const interval = setInterval(() => {
      dots++;
      logBox.innerHTML += `[+] Scanning dictionary page ${dots}00 (checking rockyou.txt lists)...<br>`;
      logBox.scrollTop = logBox.scrollHeight;
      
      if (dots >= 3) {
        clearInterval(interval);
        
        let cracked = '';
        if (hash === '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8') cracked = 'password';
        else if (hash === '098f6bcd4621d373cade4e832627b4f6') cracked = 'test';
        else if (hash === '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918') cracked = 'admin123';
        
        if (cracked) {
          logBox.innerHTML += `<br><span style="color:var(--accent-web);">[SUCCESS] Hash matched in dictionary list!</span><br>`;
          logBox.innerHTML += `<span style="color:var(--text-main);">RECOVERED PLAINTEXT: <strong>${cracked}</strong></span> (completed in 0.08 seconds)`;
        } else {
          logBox.innerHTML += `<br><span style="color:var(--accent-malware);">[FAILED] Exhausted dictionary list. Hash not cracked.</span><br>`;
          logBox.innerHTML += `[!] Explanation: Salting or high iteration count (bcrypt) renders precomputed dictionary attacks impractical.`;
        }
        logBox.scrollTop = logBox.scrollHeight;
      }
    }, 350);
  });
}

// 5d. Symmetric Cryptography Simulator
function runSymmetricCryptoDemo(container) {
  container.innerHTML = `
    <div class="demo-row">
      <div class="demo-col">
        <div class="demo-input-group">
          <label>Plaintext Payload:</label>
          <textarea id="sym-plaintext" class="demo-textbox" style="height:80px; resize:none;">CONFIDENTIAL: Root login token is secured.</textarea>
        </div>
        <div class="demo-input-group" style="margin-top:0.75rem;">
          <label>Secret Passphrase Key:</label>
          <input type="text" id="sym-key" class="demo-textbox" value="admin_key_2026">
        </div>
        <div style="margin-top:1rem; display:flex; gap:0.5rem;">
          <button class="demo-btn" id="sym-enc-btn" style="flex:1;">AES-256 Encrypt</button>
          <button class="demo-btn" id="sym-dec-btn" style="flex:1; background:transparent; border-color:var(--border-color); color:var(--text-main);">Decrypt</button>
        </div>
      </div>
      <div class="demo-col">
        <label style="font-family:var(--font-headings); font-size:0.75rem; color:var(--text-muted); display:block; margin-bottom:0.5rem;">CIPHERTEXT OUTPUT (HEX):</label>
        <div id="sym-ciphertext" class="crypto-cipher-result">Press Encrypt to process data.</div>
      </div>
    </div>
  `;

  const xorEncrypt = (txt, key) => {
    let result = '';
    for (let i = 0; i < txt.length; i++) {
      result += String.fromCharCode(txt.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    }
    let hex = '';
    for (let i = 0; i < result.length; i++) {
      hex += result.charCodeAt(i).toString(16).padStart(2, '0');
    }
    return hex.toUpperCase();
  };

  const xorDecrypt = (hex, key) => {
    try {
      let result = '';
      for (let i = 0; i < hex.length; i += 2) {
        result += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
      }
      let dec = '';
      for (let i = 0; i < result.length; i++) {
        dec += String.fromCharCode(result.charCodeAt(i) ^ key.charCodeAt(i % key.length));
      }
      return dec;
    } catch(e) {
      return '[ERROR: INVALID HEXADECIMAL DIGEST]';
    }
  };

  document.getElementById('sym-enc-btn').addEventListener('click', () => {
    const text = document.getElementById('sym-plaintext').value;
    const key = document.getElementById('sym-key').value;
    if (!text || !key) return;
    
    const cipherHex = xorEncrypt(text, key);
    document.getElementById('sym-ciphertext').innerText = cipherHex;
  });

  document.getElementById('sym-dec-btn').addEventListener('click', () => {
    const hex = document.getElementById('sym-ciphertext').innerText.trim();
    const key = document.getElementById('sym-key').value;
    if (!hex || hex.includes('Press Encrypt') || !key) return;

    const plain = xorDecrypt(hex, key);
    document.getElementById('sym-plaintext').value = plain;
  });
}

// 5e. Asymmetric Cryptography Simulator
function runAsymmetricCryptoDemo(container) {
  container.innerHTML = `
    <div style="font-size:0.8rem; line-height:1.5; color:var(--text-muted);">
      <p style="margin-bottom:0.75rem;">Generate RSA keys to create signatures and encrypt secure exchanges.</p>
      
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem; margin-bottom:1rem;">
        <button class="demo-btn" id="asym-gen-btn">Generate Key Pair</button>
        <button class="demo-btn" id="asym-sign-btn" style="background:transparent; border-color:var(--border-color); color:var(--text-main);">Sign Payload</button>
      </div>

      <div class="console-log-area" id="asym-logs" style="height:120px;">[i] Press Generate Key Pair to initiate cryptographic prime calculation...</div>
    </div>
  `;

  document.getElementById('asym-gen-btn').addEventListener('click', () => {
    const logBox = document.getElementById('asym-logs');
    logBox.innerHTML = `[+] Initializing BigInt RSA key pair generation parameters...<br>`;
    setTimeout(() => {
      logBox.innerHTML += `[+] Finding large random prime number p (512-bit index)...<br>`;
      setTimeout(() => {
        logBox.innerHTML += `[+] Finding large random prime number q (512-bit index)...<br>`;
        setTimeout(() => {
          logBox.innerHTML += `[+] Computing modulus n = p * q and Totient phi = (p-1)*(q-1)...<br>`;
          setTimeout(() => {
            logBox.innerHTML += `[+] Selecting public exponent e = 65537 and computing modular inverse d...<br>`;
            setTimeout(() => {
              logBox.innerHTML += `<br><span style="color:var(--accent-web);">[SUCCESS] RSA-1024 KEY PAIR GENERATED!</span><br>`;
              logBox.innerHTML += `PUBLIC KEY: MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQC3...<br>`;
              logBox.innerHTML += `PRIVATE KEY: [ENCRYPTED & STORED SECURELY IN MEMORY]`;
              logBox.scrollTop = logBox.scrollHeight;
            }, 100);
          }, 100);
        }, 100);
      }, 100);
    }, 100);
  });

  document.getElementById('asym-sign-btn').addEventListener('click', () => {
    const logBox = document.getElementById('asym-logs');
    if (!logBox.innerHTML.includes('[SUCCESS]')) {
      alert('Please generate an RSA key pair first.');
      return;
    }

    logBox.innerHTML += `<br><br>[+] Hashing payload: "Secure Exchange Packet" with SHA-256...<br>`;
    setTimeout(() => {
      logBox.innerHTML += `[+] Encrypting hash with Private Key d to create Signature...<br>`;
      setTimeout(() => {
        logBox.innerHTML += `<span style="color:var(--accent-web);">[SUCCESS] DIGITAL SIGNATURE ATTACHED</span><br>`;
        logBox.innerHTML += `SIGNATURE VALUE: 4fbc8e00d234aa0c9e78df78d067c2937e0c...<br>`;
        logBox.innerHTML += `[i] Anyone with your public key can verify this message was sent by you and remains unaltered.`;
        logBox.scrollTop = logBox.scrollHeight;
      }, 200);
    }, 200);
  });
}

// 5f. LSB Image Steganography Simulator
function runSteganographyDemo(container) {
  container.innerHTML = `
    <div class="stego-comparison-container">
      <div class="demo-input-group">
        <label>Secret text payload to hide:</label>
        <input type="text" id="stego-text" class="demo-textbox" value="CLASSIFIED LOGINS" placeholder="Type secret text...">
      </div>
      <div class="stego-images-row">
        <div class="stego-image-box">
          <span>ORIGINAL PNG</span>
          <div class="stego-canvas-preview" style="color:var(--text-dark);">
            <div id="stego-canvas-orig" style="width:100%; height:100%; display:flex; flex-wrap:wrap;"></div>
          </div>
        </div>
        <div class="stego-image-box">
          <span>STEGO PNG (LSB ALTERED)</span>
          <div class="stego-canvas-preview" style="color:var(--accent-stego);">
            <div id="stego-canvas-stego" style="width:100%; height:100%; display:flex; flex-wrap:wrap;"></div>
          </div>
        </div>
      </div>
      <div class="demo-input-group">
        <label style="display:flex; justify-content:space-between;">
          <span>Visual Filter: <strong>Reveal Modified Bits</strong></span>
          <input type="range" id="stego-filter" min="0" max="1" step="1" value="0" style="width:120px;">
        </label>
      </div>
      <div style="display:flex; gap:0.5rem;">
        <button class="demo-btn" id="stego-embed-btn" style="flex:1;">Embed Payload</button>
        <button class="demo-btn" id="stego-extract-btn" style="flex:1; background:transparent; border-color:var(--border-color); color:var(--text-main);">Extract Payload</button>
      </div>
    </div>
  `;

  const drawGrids = (highlight = false) => {
    const origContainer = document.getElementById('stego-canvas-orig');
    const stegoContainer = document.getElementById('stego-canvas-stego');
    
    origContainer.innerHTML = '';
    stegoContainer.innerHTML = '';
    
    for(let i=0; i<64; i++) {
      const pixelO = document.createElement('div');
      pixelO.style.width = '12.5%';
      pixelO.style.height = '12.5%';
      pixelO.style.border = '1px solid rgba(255,255,255,0.02)';
      pixelO.style.backgroundColor = `rgb(${20 + (i%3)*5}, ${26 + (i%2)*4}, ${35 + (i%5)*3})`;
      origContainer.appendChild(pixelO);
      
      const pixelS = document.createElement('div');
      pixelS.style.width = '12.5%';
      pixelS.style.height = '12.5%';
      pixelS.style.border = '1px solid rgba(255,255,255,0.02)';
      
      if (highlight && i < 18) {
        pixelS.style.backgroundColor = '#00FFD1';
        pixelS.style.boxShadow = 'inset 0 0 5px #00FFD1';
      } else {
        pixelS.style.backgroundColor = pixelO.style.backgroundColor;
      }
      stegoContainer.appendChild(pixelS);
    }
  };

  drawGrids(false);

  document.getElementById('stego-embed-btn').addEventListener('click', () => {
    const text = document.getElementById('stego-text').value.trim();
    if (!text) return;
    
    alert(`Success: Payload "${text}" successfully encoded into pixel Least Significant Bits (LSB). The image matches the original visually due to imperceptible delta changes.`);
    
    const filterOn = document.getElementById('stego-filter').value === '1';
    drawGrids(filterOn || true);
    document.getElementById('stego-filter').value = '1';
  });

  document.getElementById('stego-extract-btn').addEventListener('click', () => {
    const text = document.getElementById('stego-text').value.trim();
    alert(`Extracted Hidden Covert Data: "${text || 'CLASSIFIED LOGINS'}"`);
  });

  document.getElementById('stego-filter').addEventListener('input', (e) => {
    drawGrids(e.target.value === '1');
  });
}

// 5g. DoS Flooding & Rate Limiting Simulator
function runDosSimulationDemo(container) {
  container.innerHTML = `
    <div style="font-size:0.8rem; line-height:1.5;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.75rem;">
        <span>Target IP: <strong>192.168.1.100</strong> (Port 80)</span>
        <label><input type="checkbox" id="chk-limit"> Enable Token Rate Limiter</label>
      </div>
      
      <div class="console-log-area" id="dos-logs">[i] Ready. Press Launch Attack to start packet flooding...</div>
      
      <div style="display:flex; gap:0.5rem;">
        <button class="demo-btn" id="dos-start-btn" style="flex:1;">Launch Attack</button>
        <button class="demo-btn" id="dos-stop-btn" style="flex:1; background:transparent; border-color:var(--border-color); color:var(--text-main);">Stop</button>
      </div>
    </div>
  `;

  let floodInterval = null;
  const startBtn = document.getElementById('dos-start-btn');
  const stopBtn = document.getElementById('dos-stop-btn');
  const logBox = document.getElementById('dos-logs');

  const stopAttack = () => {
    if (floodInterval) {
      clearInterval(floodInterval);
      floodInterval = null;
      logBox.innerHTML += `<br>[*] Attack halted. Telemetry monitoring idle.<br>`;
      logBox.scrollTop = logBox.scrollHeight;
    }
  };

  startBtn.addEventListener('click', () => {
    if (floodInterval) return;

    const limited = document.getElementById('chk-limit').checked;
    logBox.innerHTML = `[+] Initiating connection pool flood to 192.168.1.100...<br>`;
    
    let count = 0;
    floodInterval = setInterval(() => {
      count++;
      if (limited) {
        logBox.innerHTML += `<span style="color:var(--accent-stego);">[ALLOW]</span> Packet ${count} from client - rate limiter token consumed (tokens left: ${Math.max(0, 10 - count)})<br>`;
        if (count > 5) {
          logBox.innerHTML += `<span style="color:var(--accent-malware);">[DROP]</span> Packet ${count} rejected - Rate threshold exceeded (Token Bucket Empty). Server ONLINE.<br>`;
        }
      } else {
        logBox.innerHTML += `<span style="color:var(--accent-web);">[OK]</span> SYN Connection ${count} initialized...<br>`;
        if (count > 8) {
          logBox.innerHTML += `<span style="color:var(--accent-malware);">[CRITICAL] Connection Pool Exhausted. CPU at 100%. Server TIMEOUT.</span><br>`;
        }
      }
      logBox.scrollTop = logBox.scrollHeight;
      
      if (count >= 15) {
        stopAttack();
      }
    }, 250);
  });

  stopBtn.addEventListener('click', stopAttack);
}

// 5h. Memory forensics investigator simulator
function runRamForensicsDemo(container) {
  container.innerHTML = `
    <div style="font-size:0.8rem; line-height:1.5;">
      <p style="margin-bottom:0.75rem;">Simulate running Volatility commands against a raw RAM dump index.</p>
      <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:0.5rem; margin-bottom:1rem;">
        <button class="demo-btn" style="font-size:0.65rem;" onclick="runForensicCmd('pslist')">vol pslist</button>
        <button class="demo-btn" style="font-size:0.65rem;" onclick="runForensicCmd('netscan')">vol netscan</button>
        <button class="demo-btn" style="font-size:0.65rem;" onclick="runForensicCmd('malfind')">vol malfind</button>
      </div>
      <div class="console-log-area" id="ram-logs" style="height:140px; color:var(--accent-forensics);">
        [i] Forensic workstation connected. Select a command button to audit the memory image...
      </div>
    </div>
  `;
}

window.runForensicCmd = function(cmd) {
  const logBox = document.getElementById('ram-logs');
  if (!logBox) return;

  logBox.innerHTML = `Running: volatility -f memdump.raw windows.${cmd}<br><br>`;
  
  setTimeout(() => {
    if (cmd === 'pslist') {
      logBox.innerHTML += `PID    PPID   ImageName        Offset      Threads<br>`;
      logBox.innerHTML += `4      0      System           0x811a2030  124<br>`;
      logBox.innerHTML += `520    4      smss.exe         0x822f3010  4<br>`;
      logBox.innerHTML += `880    520    wininit.exe      0x812d3080  6<br>`;
      logBox.innerHTML += `<span style="color:var(--accent-malware);">3240   880    svchost.exe      0x81b240a0  1    &lt;-- Unusually low thread count</span><br>`;
      logBox.innerHTML += `3880   880    lsass.exe        0x81ca1020  12`;
    } else if (cmd === 'netscan') {
      logBox.innerHTML += `Proto  Local Address          Foreign Address        State       PID<br>`;
      logBox.innerHTML += `TCP    192.168.1.15:49152     10.0.0.4:443           ESTABLISHED 1020<br>`;
      logBox.innerHTML += `<span style="color:var(--accent-malware);">TCP    192.168.1.15:4444      185.220.101.4:80       ESTABLISHED 3240 &lt;-- Suspicious C2 Tunnel</span><br>`;
      logBox.innerHTML += `UDP    192.168.1.15:137       *:*                    LISTENING   4`;
    } else if (cmd === 'malfind') {
      logBox.innerHTML += `<span style="color:var(--accent-malware);">Process: svchost.exe Pid: 3240 Address: 0x01a20000</span><br>`;
      logBox.innerHTML += `0x01a20000  4d 5a 90 00 03 00 00 00  MZ..............<br>`;
      logBox.innerHTML += `0x01a20010  04 00 00 00 ff ff 00 00  ................<br>`;
      logBox.innerHTML += `[!] ALERT: PE Header (MZ magic bytes) detected in page marked PAGE_EXECUTE_READWRITE. Indicates Process Hollowing / Inject code!`;
    }
    logBox.scrollTop = logBox.scrollHeight;
  }, 300);
};

// Global handlers for detail modal
window.openProjectDetail = openProjectDetail;
window.openProjectDemo = openProjectDemo;
window.triggerFallbackLog = function() {
  const log = document.getElementById('fallback-log');
  if (log) {
    log.innerHTML += `<br>[+] Executing security telemetry diagnostics...<br>`;
    log.innerHTML += `[+] Checksum verification: OK.<br>`;
    log.innerHTML += `[+] Zero anomalies registered.`;
    log.scrollTop = log.scrollHeight;
  }
};

/* ==========================================================================
   6. Hidden Admin CMS Control Center Implementation
   ========================================================================== */
let deletionTarget = null; // Caches { type: 'project'|'blog'|'category'|'media', id }

function initAdminCmsEngine() {
  setupCmsAuthListeners();
  setupCmsNavigation();
  setupProjectsCrud();
  setupBlogsCrud();
  setupCategoriesCrud();
  setupMediaLibrary();
  setupDeleteModal();
}

// Check session on page load
function checkSessionStatus() {
  const isLogged = localStorage.getItem('cms_logged_in') === 'true';
  if (isLogged) {
    document.getElementById('public-view').classList.add('hidden');
    document.getElementById('admin-workspace').classList.remove('admin-workspace-hidden');
    loadCmsDashboard();
    populateCategorySelectors();
  }
}

// 6a. Authentication (Hidden prompt via SYSTEM ACTIVE)
function setupCmsAuthListeners() {
  const trigger = document.getElementById('system-status-indicator');
  const loginModal = document.getElementById('admin-login-modal');
  const closeBtn = document.getElementById('admin-login-close');
  const loginForm = document.getElementById('admin-login-form');
  const errorBox = document.getElementById('admin-login-error');

  if (trigger) {
    trigger.addEventListener('click', () => {
      errorBox.innerText = '';
      document.getElementById('admin-username').value = '';
      document.getElementById('admin-password').value = '';
      loginModal.classList.add('active');
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      loginModal.classList.remove('active');
    });
  }

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = document.getElementById('admin-username').value.trim();
      const pass = document.getElementById('admin-password').value;

      if (user === 'Master09' && pass === 'ADmin@369@') {
        localStorage.setItem('cms_logged_in', 'true');
        loginModal.classList.remove('active');
        
        // Dynamic full workspace transition
        document.getElementById('public-view').classList.add('hidden');
        document.getElementById('admin-workspace').classList.remove('admin-workspace-hidden');
        
        logCmsActivity('Admin Session opened by Master09.');
        loadCmsDashboard();
        populateCategorySelectors();
      } else {
        errorBox.innerText = '[!] ERROR: ACCESS DENIED. INVALID CREDENTIAL SIGNATURE.';
      }
    });
  }

  const logoutBtn = document.getElementById('admin-logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      logCmsActivity('Admin Session terminated manually.');
      localStorage.removeItem('cms_logged_in');
      document.getElementById('admin-workspace').classList.add('admin-workspace-hidden');
      document.getElementById('public-view').classList.remove('hidden');
      
      // Reload public projects to sync status additions/removals
      renderBlogGrid();
      setupFeaturedActions();
    });
  }
}

// 6b. Sidebar navigation between panels
function setupCmsNavigation() {
  const navButtons = document.querySelectorAll('.admin-side-btn');
  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      navButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetPanel = btn.getAttribute('data-panel');
      document.querySelectorAll('.admin-panel-view').forEach(panel => {
        panel.classList.remove('active');
      });
      document.getElementById(`admin-panel-${targetPanel}`).classList.add('active');

      // Trigger panel-specific loading routines
      if (targetPanel === 'dashboard') loadCmsDashboard();
      if (targetPanel === 'projects') loadCmsProjectsTable();
      if (targetPanel === 'blogs') loadCmsBlogsTable();
      if (targetPanel === 'categories') loadCmsCategoriesTable();
      if (targetPanel === 'media') loadCmsMediaLibrary();
      if (targetPanel === 'analytics') loadCmsAnalytics();
    });
  });
}

// 6c. Dashboard loading
function loadCmsDashboard() {
  const projects = getDbProjects();
  const blogs = getDbBlogs();
  const categories = getDbCategories();

  document.getElementById('cms-total-projects').innerText = projects.length;
  document.getElementById('cms-published-blogs').innerText = blogs.filter(b => b.status === 'published').length;
  document.getElementById('cms-draft-blogs').innerText = blogs.filter(b => b.status === 'draft').length;
  document.getElementById('cms-total-categories').innerText = categories.length;

  loadDashboardLogs();
}

function loadDashboardLogs() {
  const logsArea = document.getElementById('cms-recent-updates');
  if (logsArea) {
    const logs = JSON.parse(localStorage.getItem('cms_logs')) || [];
    logsArea.innerHTML = logs.slice().reverse().map(log => `<div>${log}</div>`).join('');
  }
}

function populateCategorySelectors() {
  const categories = getDbCategories();
  const projSelect = document.getElementById('project-form-category');
  const blogSelect = document.getElementById('blog-form-category');

  if (projSelect) {
    projSelect.innerHTML = categories.map(c => `<option value="${c.name}">${c.name}</option>`).join('');
  }
  if (blogSelect) {
    blogSelect.innerHTML = categories.map(c => `<option value="${c.name}">${c.name}</option>`).join('');
  }
}

/* ==========================================================================
   7. CRUD: Projects Module
   ========================================================================== */
function setupProjectsCrud() {
  const newProjBtn = document.getElementById('btn-new-project');
  const cancelProjBtn = document.getElementById('project-form-cancel');
  const formView = document.getElementById('project-form-view');
  const listView = document.getElementById('project-list-view');
  const projForm = document.getElementById('project-crud-form');
  const searchBox = document.getElementById('project-cms-search');

  newProjBtn.addEventListener('click', () => {
    document.getElementById('project-form-title').innerText = 'Create Project';
    projForm.reset();
    document.getElementById('project-edit-id').value = '';
    listView.style.display = 'none';
    formView.style.display = 'block';
  });

  cancelProjBtn.addEventListener('click', () => {
    formView.style.display = 'none';
    listView.style.display = 'block';
  });

  if (searchBox) {
    searchBox.addEventListener('input', () => {
      loadCmsProjectsTable(searchBox.value.toLowerCase().trim());
    });
  }

  // Autosave simulation on text change
  const autosaveTextfields = [
    'project-form-title-input', 'project-form-slug-input', 
    'project-form-excerpt', 'project-form-content'
  ];
  let autosaveTimer = null;
  autosaveTextfields.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        const statusNode = document.getElementById('project-autosave-indicator');
        if (statusNode) statusNode.innerText = 'Autosaving draft changes...';
        
        clearTimeout(autosaveTimer);
        autosaveTimer = setTimeout(() => {
          if (statusNode) statusNode.innerText = 'Draft changes saved in local cache.';
        }, 1200);
      });
    }
  });

  // Handle Project Form Submission (Create or Update)
  projForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const editId = document.getElementById('project-edit-id').value;
    const title = document.getElementById('project-form-title-input').value.trim();
    const slug = document.getElementById('project-form-slug-input').value.trim();
    const category = document.getElementById('project-form-category').value;
    const image = document.getElementById('project-form-image').value.trim() || 'bg_placeholder.png';
    const difficulty = document.getElementById('project-form-difficulty').value;
    const readtime = document.getElementById('project-form-readtime').value.trim() || '5 min read';
    const excerpt = document.getElementById('project-form-excerpt').value.trim();
    const content = document.getElementById('project-form-content').value.trim();
    const attacker = document.getElementById('project-form-attacker').value.trim();
    const defender = document.getElementById('project-form-defender').value.trim();
    const tagsText = document.getElementById('project-form-tags').value.trim();
    const isPublished = document.getElementById('project-form-status-checkbox').checked;

    const tagsArr = tagsText ? tagsText.split(',').map(t => t.trim().toUpperCase()) : [];

    let projects = getDbProjects();
    const timestamp = new Date().toISOString().substring(0, 10);

    if (editId) {
      // Update Mode
      projects = projects.map(p => {
        if (p.id === editId) {
          return {
            ...p,
            title, slug, category, difficulty, readTime: readtime,
            thumbnail: image, excerpt, content, attacker, defender,
            tags: tagsArr, status: isPublished ? 'published' : 'draft',
            updated_at: timestamp
          };
        }
        return p;
      });
      logCmsActivity(`Project Node "${title}" updated.`);
    } else {
      // Create Mode
      const newProj = {
        id: 'proj-' + Date.now(),
        title, slug, category, difficulty, readTime: readtime,
        thumbnail: image, excerpt, content, attacker, defender,
        tags: tagsArr, status: isPublished ? 'published' : 'draft',
        created_at: timestamp, updated_at: timestamp
      };
      projects.push(newProj);
      logCmsActivity(`New Project Node "${title}" created.`);
    }

    saveDbProjects(projects);
    formView.style.display = 'none';
    listView.style.display = 'block';
    loadCmsProjectsTable();
  });
}

function loadCmsProjectsTable(query = '') {
  const projects = getDbProjects();
  const tbody = document.getElementById('cms-projects-tbody');
  if (!tbody) return;

  tbody.innerHTML = '';
  const filtered = projects.filter(p => query === '' || p.title.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));

  filtered.forEach(p => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${p.title}</strong></td>
      <td>${p.category}</td>
      <td><span class="cms-status-badge ${p.status}">${p.status}</span></td>
      <td>${p.created_at || '2026-06-09'}</td>
      <td>${p.updated_at || '2026-06-09'}</td>
      <td>
        <button class="btn-action-icon" onclick="editProjectNode('${p.id}')">✏️</button>
        <button class="btn-action-icon delete" onclick="confirmDeleteCmsResource('project', '${p.id}')">🗑️</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

window.editProjectNode = function(id) {
  const project = getDbProjects().find(p => p.id === id);
  if (!project) return;

  document.getElementById('project-form-title').innerText = 'Update Project';
  document.getElementById('project-edit-id').value = project.id;
  document.getElementById('project-form-title-input').value = project.title;
  document.getElementById('project-form-slug-input').value = project.slug;
  document.getElementById('project-form-category').value = project.category;
  document.getElementById('project-form-image').value = project.thumbnail;
  document.getElementById('project-form-difficulty').value = project.difficulty;
  document.getElementById('project-form-readtime').value = project.readTime || '5 min read';
  document.getElementById('project-form-excerpt').value = project.excerpt;
  document.getElementById('project-form-content').value = project.content;
  document.getElementById('project-form-attacker').value = project.attacker || '';
  document.getElementById('project-form-defender').value = project.defender || '';
  document.getElementById('project-form-tags').value = project.tags ? project.tags.join(', ') : '';
  document.getElementById('project-form-status-checkbox').checked = project.status === 'published';

  document.getElementById('project-list-view').style.display = 'none';
  document.getElementById('project-form-view').style.display = 'block';
};

/* ==========================================================================
   8. CRUD: Blogs Module
   ========================================================================== */
function setupBlogsCrud() {
  const newBlogBtn = document.getElementById('btn-new-blog');
  const cancelBlogBtn = document.getElementById('blog-form-cancel');
  const formView = document.getElementById('blog-form-view');
  const listView = document.getElementById('blog-list-view');
  const blogForm = document.getElementById('blog-crud-form');

  newBlogBtn.addEventListener('click', () => {
    document.getElementById('blog-form-title').innerText = 'Create Blog';
    blogForm.reset();
    document.getElementById('blog-edit-id').value = '';
    listView.style.display = 'none';
    formView.style.display = 'block';
  });

  cancelBlogBtn.addEventListener('click', () => {
    formView.style.display = 'none';
    listView.style.display = 'block';
  });

  blogForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const editId = document.getElementById('blog-edit-id').value;
    const title = document.getElementById('blog-form-title-input').value.trim();
    const slug = document.getElementById('blog-form-slug-input').value.trim();
    const category = document.getElementById('blog-form-category').value;
    const author = document.getElementById('blog-form-author').value.trim() || 'Master09';
    const image = document.getElementById('blog-form-image').value.trim() || 'bg_placeholder.png';
    const readtime = document.getElementById('blog-form-readtime').value.trim() || '5 min read';
    const summary = document.getElementById('blog-form-summary').value.trim();
    const content = document.getElementById('blog-form-content').value.trim();
    const tagsText = document.getElementById('blog-form-tags').value.trim();
    const isPublished = document.getElementById('blog-form-status-checkbox').checked;

    const tagsArr = tagsText ? tagsText.split(',').map(t => t.trim().toUpperCase()) : [];

    let blogs = getDbBlogs();
    const timestamp = new Date().toISOString().substring(0, 10);

    if (editId) {
      // Update
      blogs = blogs.map(b => {
        if (b.id === editId) {
          return {
            ...b,
            title, slug, category, author, readTime: readtime,
            featured_image: image, summary, content,
            tags: tagsArr, status: isPublished ? 'published' : 'draft',
            updated_at: timestamp
          };
        }
        return b;
      });
      logCmsActivity(`Blog Article "${title}" updated.`);
    } else {
      // Create
      const newBlog = {
        id: 'blog-' + Date.now(),
        title, slug, category, author, readTime: readtime,
        featured_image: image, summary, content,
        tags: tagsArr, status: isPublished ? 'published' : 'draft',
        created_at: timestamp, updated_at: timestamp
      };
      blogs.push(newBlog);
      logCmsActivity(`New Blog Article "${title}" published.`);
    }

    saveDbBlogs(blogs);
    formView.style.display = 'none';
    listView.style.display = 'block';
    loadCmsBlogsTable();
  });
}

function loadCmsBlogsTable() {
  const blogs = getDbBlogs();
  const tbody = document.getElementById('cms-blogs-tbody');
  if (!tbody) return;

  tbody.innerHTML = '';
  blogs.forEach(b => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${b.title}</strong></td>
      <td>${b.category}</td>
      <td><span class="cms-status-badge ${b.status}">${b.status}</span></td>
      <td>${b.created_at || '2026-06-09'}</td>
      <td>${b.updated_at || '2026-06-09'}</td>
      <td>
        <button class="btn-action-icon" onclick="editBlogArticle('${b.id}')">✏️</button>
        <button class="btn-action-icon delete" onclick="confirmDeleteCmsResource('blog', '${b.id}')">🗑️</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

window.editBlogArticle = function(id) {
  const blog = getDbBlogs().find(b => b.id === id);
  if (!blog) return;

  document.getElementById('blog-form-title').innerText = 'Update Blog';
  document.getElementById('blog-edit-id').value = blog.id;
  document.getElementById('blog-form-title-input').value = blog.title;
  document.getElementById('blog-form-slug-input').value = blog.slug;
  document.getElementById('blog-form-category').value = blog.category;
  document.getElementById('blog-form-author').value = blog.author;
  document.getElementById('blog-form-image').value = blog.featured_image;
  document.getElementById('blog-form-readtime').value = blog.readTime || '5 min read';
  document.getElementById('blog-form-summary').value = blog.summary;
  document.getElementById('blog-form-content').value = blog.content;
  document.getElementById('blog-form-tags').value = blog.tags ? blog.tags.join(', ') : '';
  document.getElementById('blog-form-status-checkbox').checked = blog.status === 'published';

  document.getElementById('blog-list-view').style.display = 'none';
  document.getElementById('blog-form-view').style.display = 'block';
};

/* ==========================================================================
   9. CRUD: Categories Management
   ========================================================================== */
function setupCategoriesCrud() {
  const catForm = document.getElementById('cat-crud-form');
  const cancelBtn = document.getElementById('cat-form-cancel');

  catForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const editId = document.getElementById('cat-edit-id').value;
    const name = document.getElementById('cat-form-name').value.trim();
    const slug = document.getElementById('cat-form-slug').value.trim();
    const color = document.getElementById('cat-form-color').value;

    let categories = getDbCategories();

    if (editId) {
      categories = categories.map(c => {
        if (c.id === editId) return { ...c, name, slug, color };
        return c;
      });
      logCmsActivity(`Category "${name}" updated.`);
    } else {
      const newCat = {
        id: 'cat-' + Date.now(),
        name, slug, color
      };
      categories.push(newCat);
      logCmsActivity(`New Category "${name}" created.`);
    }

    saveDbCategories(categories);
    catForm.reset();
    document.getElementById('cat-edit-id').value = '';
    document.getElementById('cat-form-title').innerText = 'Create Category';
    document.getElementById('cat-form-submit').innerText = 'Add Category';
    cancelBtn.style.display = 'none';

    loadCmsCategoriesTable();
    populateCategorySelectors();
  });

  cancelBtn.addEventListener('click', () => {
    catForm.reset();
    document.getElementById('cat-edit-id').value = '';
    document.getElementById('cat-form-title').innerText = 'Create Category';
    document.getElementById('cat-form-submit').innerText = 'Add Category';
    cancelBtn.style.display = 'none';
  });
}

function loadCmsCategoriesTable() {
  const categories = getDbCategories();
  const tbody = document.getElementById('cms-categories-tbody');
  if (!tbody) return;

  tbody.innerHTML = '';
  categories.forEach(c => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${c.name}</strong></td>
      <td><code>${c.slug}</code></td>
      <td>
        <div style="display:flex; align-items:center; gap:0.5rem;">
          <span style="display:inline-block; width:12px; height:12px; border-radius:50%; background-color:${c.color}; box-shadow:0 0 6px ${c.color};"></span>
          <span>${c.color}</span>
        </div>
      </td>
      <td>
        <button class="btn-action-icon" onclick="editCmsCategory('${c.id}')">✏️</button>
        <button class="btn-action-icon delete" onclick="confirmDeleteCmsResource('category', '${c.id}')">🗑️</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

window.editCmsCategory = function(id) {
  const cat = getDbCategories().find(c => c.id === id);
  if (!cat) return;

  document.getElementById('cat-form-title').innerText = 'Update Category';
  document.getElementById('cat-edit-id').value = cat.id;
  document.getElementById('cat-form-name').value = cat.name;
  document.getElementById('cat-form-slug').value = cat.slug;
  document.getElementById('cat-form-color').value = cat.color;

  document.getElementById('cat-form-submit').innerText = 'Update Category';
  document.getElementById('cat-form-cancel').style.display = 'block';
};

/* ==========================================================================
   10. Media Library Module
   ========================================================================== */
function setupMediaLibrary() {
  const dropZone = document.getElementById('media-drop-zone');
  const fileInput = document.getElementById('media-file-input');
  const searchBox = document.getElementById('media-search');
  const typeFilter = document.getElementById('media-filter-type');

  if (dropZone) {
    dropZone.addEventListener('click', () => fileInput.click());
    
    // Drag & drop logic simulation
    dropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropZone.style.borderColor = 'var(--accent-pwd)';
    });
    dropZone.addEventListener('dragleave', () => {
      dropZone.style.borderColor = 'var(--border-color)';
    });
    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.style.borderColor = 'var(--border-color)';
      const files = e.dataTransfer.files;
      if (files.length > 0) simulateMediaUpload(files[0]);
    });

    fileInput.addEventListener('change', () => {
      if (fileInput.files.length > 0) {
        simulateMediaUpload(fileInput.files[0]);
      }
    });
  }

  if (searchBox) {
    searchBox.addEventListener('input', () => filterMediaDeck());
  }
  if (typeFilter) {
    typeFilter.addEventListener('change', () => filterMediaDeck());
  }
}

function simulateMediaUpload(file) {
  const media = getDbMedia();
  const name = file.name;
  const isPdf = name.toLowerCase().endsWith('.pdf');
  
  const newAsset = {
    id: 'media-' + Date.now(),
    name,
    type: isPdf ? 'pdf' : 'image',
    url: isPdf ? '#' : 'bg_placeholder.png',
    size: `${Math.round(file.size / 1024)} KB`,
    date: new Date().toISOString().substring(0, 10)
  };

  media.push(newAsset);
  saveDbMedia(media);
  logCmsActivity(`Uploaded media asset: "${name}".`);
  loadCmsMediaLibrary();
}

function loadCmsMediaLibrary() {
  filterMediaDeck();
}

function filterMediaDeck() {
  const media = getDbMedia();
  const grid = document.getElementById('cms-media-grid');
  if (!grid) return;

  const query = document.getElementById('media-search').value.toLowerCase().trim();
  const type = document.getElementById('media-filter-type').value;

  grid.innerHTML = '';
  const filtered = media.filter(m => {
    const matchesSearch = query === '' || m.name.toLowerCase().includes(query);
    const matchesType = type === 'all' || m.type === type;
    return matchesSearch && matchesType;
  });

  filtered.forEach(m => {
    const card = document.createElement('div');
    card.className = 'media-card';
    
    let visual = '';
    if (m.type === 'pdf') {
      visual = `<div class="media-doc-placeholder" style="color:var(--accent-malware);">📄</div>`;
    } else {
      visual = `<img src="${m.url}" alt="${m.name}">`;
    }

    card.innerHTML = `
      ${visual}
      <div class="media-info">
        <span class="name" title="${m.name}">${m.name}</span>
        <span class="size">${m.size}</span>
      </div>
      <button class="btn-media-delete" onclick="confirmDeleteCmsResource('media', '${m.id}')">&times;</button>
    `;
    grid.appendChild(card);
  });
}

/* ==========================================================================
   11. Analytics & Deletion Confirmation Setup
   ========================================================================== */
function loadCmsAnalytics() {
  const projects = getDbProjects();
  const blogs = getDbBlogs();

  const published = projects.filter(p => p.status === 'published');
  document.getElementById('analytics-top-project').innerText = published.length > 0 ? published[0].title : 'None';
  document.getElementById('analytics-top-blog').innerText = blogs.length > 0 ? blogs[0].title : 'None';
  document.getElementById('analytics-last-update').innerText = projects.length > 0 ? projects[projects.length - 1].title : 'None';
}

function setupDeleteModal() {
  const modal = document.getElementById('cms-delete-modal');
  const confirmBtn = document.getElementById('cms-delete-confirm-btn');
  const cancelBtn = document.getElementById('cms-delete-cancel-btn');

  window.confirmDeleteCmsResource = function(type, id) {
    deletionTarget = { type, id };
    modal.classList.add('active');
  };

  cancelBtn.addEventListener('click', () => {
    modal.classList.remove('active');
    deletionTarget = null;
  });

  confirmBtn.addEventListener('click', () => {
    if (!deletionTarget) return;

    const { type, id } = deletionTarget;
    if (type === 'project') {
      let projects = getDbProjects();
      const target = projects.find(p => p.id === id);
      projects = projects.filter(p => p.id !== id);
      saveDbProjects(projects);
      if (target) logCmsActivity(`Deleted Project Node: "${target.title}".`);
      loadCmsProjectsTable();
    } else if (type === 'blog') {
      let blogs = getDbBlogs();
      const target = blogs.find(b => b.id === id);
      blogs = blogs.filter(b => b.id !== id);
      saveDbBlogs(blogs);
      if (target) logCmsActivity(`Deleted Blog Article: "${target.title}".`);
      loadCmsBlogsTable();
    } else if (type === 'category') {
      let categories = getDbCategories();
      const target = categories.find(c => c.id === id);
      categories = categories.filter(c => c.id !== id);
      saveDbCategories(categories);
      if (target) logCmsActivity(`Deleted Category: "${target.name}".`);
      loadCmsCategoriesTable();
      populateCategorySelectors();
    } else if (type === 'media') {
      let media = getDbMedia();
      const target = media.find(m => m.id === id);
      media = media.filter(m => m.id !== id);
      saveDbMedia(media);
      if (target) logCmsActivity(`Deleted Media Asset: "${target.name}".`);
      loadCmsMediaLibrary();
    }

    modal.classList.remove('active');
    deletionTarget = null;
  });
}
