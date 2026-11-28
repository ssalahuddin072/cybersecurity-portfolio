// Content shown before Supabase is configured, or while data is loading.
// Admin editing is available only after Supabase setup and authorized sign-in.
window.DEFAULT_PORTFOLIO = {
  name: "Salahuddin Sarkar",
  role: "Cybersecurity & Web Security Learner | Penetration Testing Labs | Python Developer",
  headline: "Web Security, Penetration Testing & Python Projects",
  intro: "I learn cybersecurity by building controlled labs, investigating vulnerabilities, verifying findings, and documenting secure fixes.",
  about: "I'm based in Saudi Arabia and working toward a career in cybersecurity and authorized web application security testing. My practical learning focuses on reconnaissance, SQL injection, reflected XSS, vulnerability reporting, remediation, and Python automation. I aim to make security findings understandable, reproducible, and actionable.",
  location: "Saudi Arabia",
  availability: "Open to collaboration and entry-level opportunities",
  photoUrl: "",
  email: "ssalahuddin072@gmail.com",
  githubUrl: "https://github.com/ssalahuddin072",
  linkedinUrl: "",
  resumeUrl: "",
  skills: [
    { title: "Web Reconnaissance", detail: "DNS enumeration, subdomain validation, HTTP fingerprinting, content and URL discovery." },
    { title: "Web Security Testing", detail: "SQL injection and XSS practice in controlled lab environments using SQLMap, Ghauri and Dalfox." },
    { title: "Vulnerability Reporting", detail: "Manual verification, before-and-after evidence, remediation steps and retesting." },
    { title: "Security Tools", detail: "Nmap, Burp Suite, Nuclei, Katana, ffuf, httpx, WhatWeb and related utilities." },
    { title: "Python Automation", detail: "Python applications, file handling, Tkinter GUIs and SHA-256 duplicate detection." },
    { title: "Linux & Bash", detail: "Kali Linux environments, command-line workflows, scripting and isolated testing." }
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
      url: ""
    },
    {
      title: "SQL Injection · MariaDB",
      description: "Ghauri detection, least-privilege database access, query parameterization and validation.",
      tag: "Ghauri · MariaDB",
      scope: "Controlled Local Lab",
      url: ""
    },
    {
      title: "Reflected XSS",
      description: "Dalfox proof-of-concept detection followed by HTML context encoding and before/after testing.",
      tag: "Dalfox · XSS",
      scope: "Controlled Local Lab",
      url: ""
    }
  ]
};

