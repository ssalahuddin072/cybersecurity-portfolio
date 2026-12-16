// Content shown before Supabase is configured, or while data is loading.
// Admin editing is available only after Supabase setup and authorized sign-in.
window.DEFAULT_PORTFOLIO = {
  name: "Salahuddin Sarkar",
  role: "Cybersecurity & WordPress Security Specialist | Penetration Testing | Python Developer",
  headline: "Web Security, Penetration Testing & WordPress Hardening",
  intro: "I identify vulnerabilities, secure WordPress environments, and deliver evidence-based remediation to protect businesses online.",
  about: "Proactive Defense. Verified Remediation. I specialize in penetration testing, vulnerability analysis, and securing WordPress websites. Using Kali Linux and industry-standard frameworks, I help clients find security gaps, clean infected sites, and implement lasting fixes before attackers exploit them.",
  location: "Saudi Arabia",
  availability: "Available for Security Audits & WordPress Hardening",
  photoUrl: "https://github.com/ssalahuddin072.png",
  email: "ssalahuddin072@gmail.com",
  githubUrl: "https://github.com/ssalahuddin072",
  linkedinUrl: "",
  resumeUrl: "https://ssalahuddin072.github.io/cybersecurity-portfolio/Salahuddin_Sarkar_Cybersecurity_CV.pdf",
  skills: [
    { title: "Web Reconnaissance", detail: "DNS enumeration, subdomain validation, HTTP fingerprinting, content and URL discovery." },
    { title: "Web Security Testing", detail: "SQL injection and XSS practice in controlled lab environments using SQLMap, Ghauri and Dalfox." },
    { title: "Vulnerability Reporting", detail: "Manual verification, before-and-after evidence, remediation steps and retesting." },
    { title: "Security Tools", detail: "Nmap, Burp Suite, Nuclei, Katana, ffuf, httpx, WhatWeb and related utilities." },
    { title: "Python Automation", detail: "Python applications, file handling, Tkinter GUIs and SHA-256 duplicate detection." },
    { title: "Linux & Bash", detail: "Kali Linux environments, command-line workflows, scripting and isolated testing." },
    { title: "WordPress Malware Removal & Hardening", detail: "WPScan enumeration, malicious PHP backdoor isolation, core file integrity restoration, and .htaccess / firewall hardening." }
  ],
  projects: [
    { title: "Web Reconnaissance Learning Lab", description: "A documented learning lab covering DNS and endpoint reconnaissance, SQL injection and XSS detection, remediation, and retesting.", tags: ["Python", "Web Recon", "SQLi", "XSS"], url: "https://github.com/ssalahuddin072/web-reconnaissance-learning-lab" },
    { title: "Deep Duplicate File Finder & Manager", description: "Python Tkinter application for recursive duplicate scanning, SHA-256 verification, filename search and file management.", tags: ["Python", "Tkinter", "SHA-256"], url: "https://github.com/ssalahuddin072/deep-duplicate-file-finder" }
  ],
  caseStudies: [
    {
      title: "SQL Injection · SQLite",
      description: "Manual Boolean-based verification, SQLMap detection, parameterized query remediation and retest.",
      tag: "SQLMap · SQLite",
      scope: "Controlled Local Lab",
      url: "https://github.com/ssalahuddin072/web-reconnaissance-learning-lab/blob/main/report/sqli-remediation-report.md"
    },
    {
      title: "SQL Injection · MariaDB",
      description: "Ghauri detection, least-privilege database access, query parameterization and validation.",
      tag: "Ghauri · MariaDB",
      scope: "Controlled Local Lab",
      url: "https://github.com/ssalahuddin072/web-reconnaissance-learning-lab/blob/main/report/ghauri-remediation-report.md"
    },
    {
      title: "Reflected XSS",
      description: "Dalfox proof-of-concept detection followed by HTML context encoding and before/after testing.",
      tag: "Dalfox · XSS",
      scope: "Controlled Local Lab",
      url: "https://github.com/ssalahuddin072/web-reconnaissance-learning-lab/blob/main/report/xss-remediation-report.md"
    }
  ]
};
