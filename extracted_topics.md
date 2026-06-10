

## 1. Password Checker

**What it is**  
A password checker is a tool that evaluates the strength of a password by testing it against common dictionaries, brute‑force algorithms, and leaked credential databases. It estimates how long it would take an attacker to crack it.

**How attackers use it**  
Attackers don’t use a password checker to “check” – they use password cracking tools (like Hashcat or John the Ripper) with the same logic. They feed leaked password hashes into these tools, which run through billions of guesses per second, targeting weak, reused, or common passwords.

**How defenders respond**  
Defenders integrate password checkers into login systems to reject weak or breached passwords in real time. They also deploy tools that periodically scan internal Active Directory for compromised credentials, forcing users to change them immediately.

**What the project demonstrates**  
Building a password checker teaches you how to implement password entropy calculation, dictionary lookup, and integration with breach APIs (e.g., HaveIBeenPwned using k‑anonymity).

**Key learning outcomes**  
- Password hashing algorithms (SHA‑256, bcrypt)  
- Brute‑force vs. dictionary attack mechanics  
- Using APIs to check breaches without sending plaintext passwords  

**Real‑World Incidents & Financial Impact**  
- **RockYou2021 breach:** 8.4 billion passwords leaked. Weak passwords allowed account takeover, costing companies millions in fraud.  
- **Colonial Pipeline (2021):** A single compromised password (found in previous breaches) led to a $4.4 million ransom payment and fuel shortages across the US East Coast.

---

## 2. Passlist Generator

**What it is**  
A passlist generator creates custom wordlists using personal information (names, birthdays, pet names), common keyboard patterns (“qwerty”), and words from previous breaches. These lists feed password cracking tools.

**How attackers use it**  
Attackers gather intel from social media, LinkedIn, or company websites. They generate targeted wordlists for a specific person or organisation, dramatically speeding up credential stuffing and brute‑force attacks. Generic lists (like rockyou.txt) are combined with custom mutations.

**How defenders respond**  
Defenders run passlist generators against their own user databases to find weak passwords before attackers do. They enforce password blocklists and monitor for accounts using passwords from generated lists.

**What the project demonstrates**  
You’ll build a tool that takes input keywords (e.g., “John”, “2024”, “Boston”) and produces mutated lists (John1984, J0hn2024, john_Boston). You’ll implement leet‑speak substitution and appending common symbols.

**Key learning outcomes**  
- How simple human patterns (capitalisation, years, special chars) are predictable  
- The power of hybrid attacks (wordlist + rules)  
- Why password managers and random strings defeat wordlist attacks  

**Real‑World Incidents & Financial Impact**  
- **Dropbox (2012):** Attackers used a passlist based on leaked credentials from other sites. 68 million user hashes were cracked, leading to widespread account theft.  
- **Coinbase (2021):** 6,000 customer accounts were drained after attackers used a passlist built from previous breaches – total loss estimated at over $30 million.

---

## 3. Password Decoder

**What it is**  
A password decoder attempts to reverse hashed or encrypted passwords back to plaintext. Since hashing is one‑way, it actually uses rainbow tables, brute‑force, or lookup databases. It’s often called “cracking” rather than decoding.

**How attackers use it**  
After stealing a database of hashed passwords (e.g., via SQL injection), attackers run them through rainbow tables or GPU‑powered brute‑force. Weak hashes like MD5 or unsalted SHA‑1 are reversed in minutes. They then use those plaintext passwords to pivot to other systems.

**How defenders respond**  
Defenders use strong, salted hashing algorithms (bcrypt, Argon2) that are slow and resistant to rainbow tables. They also run their own internal password audits using the same decoder tools to find weak hashes before attackers do.

**What the project demonstrates**  
You’ll build a simple hash lookup tool that checks input hashes (MD5, SHA‑1) against a precomputed rainbow table or a local wordlist. You’ll also implement salting to understand why it defeats precomputed tables.

**Key learning outcomes**  
- Difference between encoding, encryption, and hashing  
- How rainbow tables work (time‑memory trade‑off)  
- Why salts and slow hash functions are critical  

**Real‑World Incidents & Financial Impact**  
- **LinkedIn (2012):** 6.5 million unsalted SHA‑1 hashes leaked. 90% were cracked within days, leading to account takeovers and subsequent breaches.  
- **Facebook (2019):** Hundreds of millions of plaintext passwords stored in readable logs (not even hashed). No direct financial fine but faced €1.2 billion GDPR potential exposure.

---

## 4. Symmetric Cryptography

**What it is**  
Symmetric cryptography uses the same secret key for both encryption and decryption. Examples: AES, ChaCha20, DES. It’s fast and used for bulk data encryption (files, disks, TLS session data).

**How attackers use it**  
Attackers don’t break the math (AES is secure); they steal the key via memory scraping, phishing, or exploiting weak key exchange (e.g., hardcoded keys in source code). They also attack poor implementations – ECB mode reveals patterns, and short keys (56‑bit DES) are brute‑forced.

**How defenders respond**  
Defenders use authenticated encryption (AES‑GCM) to prevent tampering, store keys in hardware security modules (HSMs) or secure enclaves, and rotate keys regularly. They also enforce minimum key lengths (256‑bit).

**What the project demonstrates**  
You’ll build a file encryption tool using AES‑256 in CBC or GCM mode. You’ll implement key derivation from a password (PBKDF2) and show how changing one bit in the ciphertext corrupts the plaintext (or not, in older modes).

**Key learning outcomes**  
- Understanding block vs. stream ciphers  
- Importance of IV/nonce uniqueness  
- Difference between encryption and integrity (MAC)  

**Real‑World Incidents & Financial Impact**  
- **Xbox 360 (2007):** Attackers extracted a symmetric AES key from the boot ROM, allowing them to sign unauthorised code. Microsoft lost billions in game sales.  
- **WhatsApp (2021):** A vulnerability in symmetric key exchange (CVE‑2021‑24027) could allow attackers to decrypt messages. Fixed quickly, but highlighted implementation risks.

---

## 5. Asymmetric Cryptography

**What it is**  
Asymmetric crypto uses a key pair: public (shared) and private (kept secret). Data encrypted with the public key can only be decrypted with the private key. Examples: RSA, ECC, ECDSA. It’s slower than symmetric but solves key distribution.

**How attackers use it**  
Attackers cannot break properly implemented RSA‑2048 or ECC‑256 with current computers. Instead, they exploit weak random number generation (e.g., repeated primes in RSA keys), side‑channel timing attacks, or steal private keys from poorly secured servers.

**How defenders respond**  
Defenders use hardware security modules to generate and store private keys, implement constant‑time algorithms to prevent timing leaks, and move to post‑quantum algorithms like Kyber. They also validate certificates and use certificate transparency logs.

**What the project demonstrates**  
You’ll generate an RSA key pair, encrypt a message with the public key, and decrypt it with the private key. You’ll also implement digital signing and verification to understand non‑repudiation.

**Key learning outcomes**  
- How prime factorisation (RSA) and elliptic curves work at a high level  
- The role of PKI and digital certificates  
- Why key length matters (1024‑bit RSA is dead)  

**Real‑World Incidents & Financial Impact**  
- **Debian OpenSSL bug (2008):** Weak random number generation reduced RSA key entropy to 32,768 possibilities. Thousands of servers had crackable keys. Estimated cleanup cost: millions of dollars.  
- **ROCK (Return of Coppersmith’s Attack) – 2018:** 1 in 172 RSA keys on the internet shared a prime factor due to flawed randomness. Attackers could factor them trivially. Financial impact: compromised TLS for e‑commerce sites.

---

## 6. Steganography

**What it is**  
Steganography hides secret data inside ordinary files – images, audio, video, or network packets. Unlike encryption, it conceals that communication is happening at all. Common methods: least significant bit (LSB) embedding, metadata tricks.

**How attackers use it**  
Attackers embed malware configuration, exfiltration data, or even entire backdoors inside meme images shared on social media or sent via email. They also hide command‑and‑control (C2) traffic inside innocent‑looking HTTP requests or DNS queries.

**How defenders respond**  
Defenders use statistical analysis tools (e.g., StegExpose) to detect LSB anomalies, monitor for unusual file sizes or entropy, and employ deep learning models to flag steganography. They also block unexpected file type conversions.

**What the project demonstrates**  
You’ll build a tool that hides a text message inside a PNG image using LSB substitution, then extracts it. You’ll also implement a simple detector that compares pixel histograms to find abnormalities.

**Key learning outcomes**  
- How digital files store data (bits, bytes, headers)  
- The trade‑off between hidden capacity and detectability  
- Why steganalysis is a cat‑and‑mouse game  

**Real‑World Incidents & Financial Impact**  
- **OceanLotus APT (2015‑2020):** Used PNG steganography to hide backdoor payloads. Targeted governments and companies in Southeast Asia. Damage: intellectual property theft, estimated $100M+ losses.  
- **Russian Turla group:** Hid C2 traffic inside legitimate Instagram images. Remained undetected for years. Financial impact on victims unknown but likely massive.

---

## 7. PDF Locker

**What it is**  
A PDF locker can be legitimate (password‑protecting a PDF) or malicious. Malicious versions embed ransomware, JavaScript, or launch actions that “lock” the file or encrypt the user’s system upon opening.

**How attackers use it**  
Attackers send PDF locker attachments via phishing emails. When the victim opens it, JavaScript runs automatically (if enabled), downloading ransomware or displaying a fake login page that steals credentials. Some PDF lockers exploit old Adobe Reader vulnerabilities (CVE‑2018‑4993, etc.).

**How defenders respond**  
Defenders disable JavaScript in PDF readers, use sandboxed viewers, and employ email gateways that strip executable content. They also monitor for suspicious PDF metadata or embedded objects using tools like peepdf or Didier Stevens’ PDF tools.

**What the project demonstrates**  
You’ll build a safe PDF locker that adds AES‑256 password protection using a library like PyPDF2 or QPDF. Then you’ll simulate a malicious locker by embedding a harmless alert box (in a lab) to show how JavaScript injection works.

**Key learning outcomes**  
- PDF internal structure (objects, streams, cross‑reference tables)  
- How to embed and detect executable content  
- Why “disable JavaScript in PDF readers” is a best practice  

**Real‑World Incidents & Financial Impact**  
- **Locky ransomware (2016):** Spread via malicious PDF lockers that downloaded the payload. Caused over $1 billion in damages globally within a year.  
- **2020 Fake invoice campaign:** PDF lockers posing as DocuSign documents. One US city lost $750,000 after an employee opened a PDF locker that installed credential grabber.

---

## 8. DoS Attack (Denial of Service)

**What it is**  
A DoS attack floods a target (server, website, API) with more requests than it can handle, making it unavailable to legitimate users. A single machine can launch it using tools like Hping3, LOIC, or custom scripts.

**How attackers use it**  
Attackers exploit protocol weaknesses – SYN flood (exhausting connection queues), Ping of Death (oversized packets), or application‑layer attacks (Slowloris, HTTP flood). They target high‑value services like gaming servers, banks, or stock exchanges.

**How defenders respond**  
Defenders use rate limiting, firewalls with SYN cookies, and load balancers. Application‑layer attacks are mitigated by web application firewalls (WAF) and challenge‑response (CAPTCHA). They also monitor for traffic spikes and have auto‑scaling.

**What the project demonstrates**  
You’ll build a simple DoS script in Python that sends thousands of HTTP GET requests to a test server (in a lab only). Then you’ll implement a rate limiter using token bucket algorithm to see how it stops the attack.

**Key learning outcomes**  
- How TCP three‑way handshake works and how SYN flood abuses it  
- Difference between network‑layer and application‑layer DoS  
- Limitations of a single machine (transition to DDoS)  

**Real‑World Incidents & Financial Impact**  
- **Dyn DNS (2016):** Actually a DDoS, but the DoS component was visible. Knocked out Twitter, Netflix, PayPal for hours. Dyn lost ~$100M in reputation and remediation.  
- **Small business case (2022):** A disgruntled ex‑employee launched a DoS on a dental clinic’s booking system. Clinic lost $50,000 in cancelled appointments and IT emergency fees.

---

## 9. DDoS Attack (Distributed)

**What it is**  
A DDoS attack uses thousands or millions of compromised devices (botnet) to flood a target from many different IP addresses simultaneously. Traffic can exceed 1 Tbps. Examples: Mirai botnet (IoT cameras), UDP amplification (DNS, NTP).

**How attackers use it**  
Attackers recruit devices with default passwords (e.g., “admin/admin”) into botnets. They then launch volumetric floods (UDP, ICMP) or protocol attacks (SYN floods from many sources). Modern DDoS also uses carpet bombing – attacking many IPs in a range.

**How defenders respond**  
Defenders use scrubbing centers, anycast networks (Cloudflare, AWS Shield), and behavioural detection to filter malicious traffic. They also work with ISPs to blackhole routing during extreme attacks. Rate limiting is less effective because sources are distributed.

**What the project demonstrates**  
You’ll simulate a DDoS using multiple virtual machines (or containers) each running a simple UDP flood script against a test server. You’ll then configure a basic iptables rate limiter and observe its failure, then learn about cloud mitigation.

**Key learning outcomes**  
- How botnets are built (Mirai source code analysis)  
- Amplification attacks: small query, huge response  
- Why on‑premise defences fail against Tbps‑scale attacks  

**Real‑World Incidents & Financial Impact**  
- **Mirai botnet (2016):** 1.2 Tbps attack on KrebsOnSecurity. Cost of cleanup: unknown, but the botnet was later used to take down Liberia’s entire internet.  
- **AWS Shield (2020):** Mitigated a 2.3 Tbps DDoS, the largest recorded. The target was a gaming company; downtime cost estimated at $200,000 per hour.  
- **UK National Lottery (2023):** DDoS made tickets unavailable for 4 hours. Lost revenue: £1.5 million (~$1.9M).

---

## 10. WebRat (Remote Access Trojan)

**What it is**  
A WebRat (or RAT) gives attackers remote control over a victim’s PC – file upload/download, keylogging, screen capture, webcam access. It’s delivered via phishing emails, fake software cracks, or drive‑by downloads. “WebRat” often refers to a web‑based RAT panel.

**How attackers use it**  
Attackers embed the RAT into a trojan (e.g., pirated software, invoice document). Once executed, it calls home to a command‑and‑control (C2) server. Attackers then browse the victim’s files, record keystrokes to steal passwords, or use the machine as a pivot point.

**How defenders respond**  
Defenders use endpoint detection and response (EDR) to monitor unusual outbound connections, registry persistence, and process injection. They block known C2 IPs via threat intelligence and enforce application whitelisting.

**What the project demonstrates**  
You’ll build a simple educational RAT (in an isolated lab) with a reverse shell and basic file transfer. The server (attacker) listens, and the client (victim) connects back. You’ll also implement a basic detection script that flags such behaviour.

**Key learning outcomes**  
- How reverse shells bypass firewalls (outbound traffic is often allowed)  
- Common persistence mechanisms (Run keys, scheduled tasks)  
- The importance of network segmentation and log monitoring  

**Real‑World Incidents & Financial Impact**  
- **DarkComet RAT (2010‑2015):** Used by Syrian regime to spy on activists. Financial impact not applicable, but human rights violations documented.  
- **Emotet (2018‑2021):** Delivered various RATs, causing $2.5 billion in global damages before takedown.  
- **School district case (2022):** A WebRat on a teacher’s laptop gave attackers access to student records – ransom demanded $1 million, district paid $300,000.

---

## 11. Virus

**What it is**  
A virus is self‑replicating malware that attaches to executable files, scripts, or boot sectors. It spreads when the infected file is run. Classic viruses overwrote code; modern viruses often include worm or ransomware features.

**How attackers use it**  
Attackers distribute viruses via infected USB drives, email attachments, or drive‑by downloads. Once executed, the virus infects other executables on the system and network shares. Some viruses are polymorphic – they change their code to evade signature detection.

**How defenders respond**  
Defenders use real‑time scanning (antivirus), behaviour blocking, and strict execution policies (e.g., allow only signed executables). They also maintain updated signatures, but modern defences rely on heuristics and machine learning.

**What the project demonstrates**  
You’ll build a harmless “vaccine” virus (in a VM) that appends itself to a test executable and adds a print message. Then you’ll implement a simple signature‑based detector (YARA rule) to find it. No damage, only education.

**Key learning outcomes**  
- How infection chains work (dropper → installer → replicator)  
- Polymorphic vs. metamorphic techniques  
- Why “don’t run unknown executables” is fundamental  

**Real‑World Incidents & Financial Impact**  
- **ILOVEYOU virus (2000):** Infected 50 million computers, caused $10 billion in damages. Deleted files and stole passwords.  
- **CryptoLocker (2013‑2014):** Although a worm, it used virus‑like replication via email attachments. Made $3 million in ransom before takedown.  
- **Melissa virus (1999):** Caused $1.1 billion in cleanup costs across corporations.

---

## 12. Phishing

**What it is**  
Phishing is the art of impersonating a trusted entity (bank, IT support, CEO) to steal login credentials, install malware, or wire money. Spear phishing targets specific individuals using personal intel. It’s the #1 initial attack vector.

**How attackers use it**  
Attackers clone legitimate websites (e.g., Office 365 login page) and send emails with urgency (“Your account will be closed”). Modern phishing uses evilginx2 to bypass multi‑factor authentication by proxying the real login session. They also use QR codes to bypass email filters.

**How defenders respond**  
Defenders deploy email authentication (SPF, DKIM, DMARC), user awareness training with simulated phishing, and web filters. They implement MFA resistant to proxy attacks (WebAuthn, hardware tokens). They also monitor for lookalike domains.

**What the project demonstrates**  
You’ll build a safe phishing simulation: a fake login page (in a lab) that captures hashed credentials. You’ll also create a “report phishing” button and analyse email headers for spoofing indicators.

**Key learning outcomes**  
- How SMTP can be spoofed (lack of authentication in the past)  
- Indicators of phishing: mismatched URLs, urgency, grammar oddities  
- Why user training is as important as technical controls  

**Real‑World Incidents & Financial Impact**  
- **Google & Facebook (2013‑2015):** A single phishing scam impersonating a vendor sent fake invoices. Both companies paid a total of $100 million before the fraudster was caught.  
- **Ukraine power grid (2015):** Spear phishing emails delivered BlackEnergy malware, causing a 6‑hour outage for 225,000 people. Financial impact: tens of millions.  
- **Colonial Pipeline (2021):** Initial access via a compromised password from a phishing attack (not the VPN password reuse as previously thought). $4.4 million ransom.

---

## 13. Malware Game

**What it is**  
An interactive, browser‑based or downloadable game where players assemble harmless malware modules (keylogger, reverse shell, file encryptor) inside an isolated virtual machine. The game scores players based on how well they evade a simulated antivirus and complete objectives.

**How attackers use it**  
The game simulates attacker techniques without real harm. Real attackers use the same building blocks: modular design, obfuscation, anti‑debugging, and evasion. The game teaches these methods so defenders can recognise them.

**How defenders respond**  
Defenders play the game to learn attacker tradecraft in a safe environment. They then apply that knowledge to configure EDR rules, write YARA signatures, and improve sandbox detection. The game also helps security teams perform red‑team exercises.

**What the project demonstrates**  
The game includes levels: Level 1 – build a keylogger that saves to a file. Level 2 – add persistence via registry. Level 3 – encrypt a test file (with a fixed key, no real ransom). Level 4 – evade a simple YARA rule by encoding strings. Each level is scored.

**Key learning outcomes**  
- How malware achieves persistence, defense evasion, and impact  
- The limitations of signature‑based detection  
- Why sandboxes can be detected and bypassed  
- Safe, legal way to learn offensive techniques  

**Real‑World Incidents & Financial Impact**  
While no direct “game” incident, the techniques taught are those used in:  
- **Ryuk ransomware (2019‑2021):** Modular malware that evaded defences using similar tricks. Caused $150 million in losses.  
- **NotPetya (2017):** Used multiple evasion techniques. Global damages: $10 billion.  
The game helps defenders prevent such losses.

---

## 14. AI‑Based Hacking

**What it is**  
AI‑based hacking uses machine learning and generative models to automate or enhance attacks. Examples: ChatGPT writes believable phishing emails, GANs generate passwords that evade common wordlists, reinforcement learning finds zero‑day exploits through fuzzing, and deepfakes impersonate executives.

**How attackers use it**  
Attackers use large language models to craft perfect phishing emails with no grammar errors, targeting specific victims at scale. They train password‑cracking models (PassGAN) that generate new password guesses from breached datasets. AI also automates vulnerability scanning and social engineering calls (voice cloning).

**How defenders respond**  
Defenders use AI for anomaly detection (user behaviour analytics), automated incident response, and adversarial training. They deploy AI‑powered email filters that recognise subtle phishing patterns, and use deepfake detection algorithms. Blue teams also use generative AI to create realistic decoy files (canary tokens).

**What the project demonstrates**  
You’ll build a simple AI phishing generator using a pre‑trained language model (e.g., GPT‑2) that takes a target’s name and company and outputs a believable email. Then you’ll build a basic detector using a classifier (Naive Bayes or logistic regression) to distinguish real vs. AI‑generated emails.

**Key learning outcomes**  
- How generative models can be abused for social engineering  
- The arms race between AI attackers and AI defenders  
- Limitations: AI can hallucinate; still needs human oversight  
- Why data poisoning and model theft are emerging threats  

**Real‑World Incidents & Financial Impact**  
- **CEO voice deepfake (2019):** Attackers used AI to mimic a CEO’s voice, calling a subordinate and demanding $243,000 transfer. The money was wired and lost.  
- **PassGAN (2017):** Generated 51% of passwords from a leaked database in minutes, outperforming traditional rules.  
- **2023 spear‑phishing campaign:** AI‑generated emails bypassed Microsoft Defender’s safe links. No public financial figure, but multiple enterprises compromised.

as per the title name make the seperate blog card