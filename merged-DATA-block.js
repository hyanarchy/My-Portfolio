const DATA = {
  /* --- Basic info --- */
  name: "Adrian",
  initials: "AC",
  email: "cabalunaadrianm@gmail.com",
  photo: "asset/asset/mypicture.jpg",
  available: "Open for clients",
  tagline: "IT | Freelancer",
  nicknames: ["Ahyan"],
  intro: "I’m a freelancer with a background in IT. I help businesses with social media, admin support, project management and development, so they stay organized and keep their online presence active.",

  socials: [
    { label: "linkedin", url: "https://www.linkedin.com/in/adrian-marie-cabaluna-a42555386/?isSelfProfile=true" },
    { label: "onlinejobs.ph", url: "https://v2.onlinejobs.ph/jobseekers/info/5465586" }
  ],

  stats: [
    { value: "10+", label: "Projects" },
    { value: "24h", label: "Reply time" },
    { value: "4", label: "Areas of support" }
  ],

  services: [
    { title: "Social media support", text: "Content Planning, Social Media Management, Graphics, Caption Writing, Post Scheduling, Content Coordination...", status: "use" },
    { title: "Admin Support", text: "Email Management, Inbox Organization, calendar handling, data entry, research, document formatting...", status: "use" },
    { title: "Project Management", text: "Scrum and sprint planning, task assignment, progress tracking, team coordination, tool setup (Jira, Trello)...", status: "use" },
    { title: "Development", text: "Website/App updates, Spreadsheets, QA testing, Troubleshooting...", status: "use" }
  ],

  skills: [
    { group: "Creative Tools", items: [["Canva", "use"], ["Photoshop", "use"], ["Figma", "use"], ["Capcut", "use"], ["Buffer", "learn"]] },
    { group: "Management Tools", items: [["Google Workspace", "use"], ["Microsoft Office", "use"], ["JIRA", "use"], ["Trello", "use"], ["Scrum & sprint planning", "use"], ["Notion", "learn"], ["Go High Level", "learn"], ["Zapier", "learn"]] },
    { group: "Client Support", items: [["Email management", "use"], ["Schedule management", "use"], ["Inquiry Handling", "use"], ["Promotional Graphics", "use"], ["Online Community Support", "use"], ["Content calendars", "use"], ["Time Zone Coordination", "use"], ["Client communication", "use"]] },
    { group: "Tech Stack", items: [["HTML & CSS", "use"], ["JavaScript", "use"], ["C#", "use"], ["MySQL", "use"], ["Python basics", "use"], ["Cisco Packet Tracer", "use"], ["Git & GitHub", "use"], ["Visual Studio & VS Code", "use"], ["Supabase", "use"], ["Render", "use"], ["Vercel", "use"], ["Bootstrap", "learn"], ["WordPress", "learn"]] }
  ],

  projectsNote: "Academic and client-based projects across media creation, management and development.",
  projects: [
    { title: "VTHK", featured: true, category: "Media Creation", year: "2026", status: "Ongoing", role: "Head Creatives",
      stack: ["Canva", "Photoshop"],
      image: "asset/asset/INTERSECTION1.jpg",
      images: ["asset/asset/vthk.mp4", "asset/asset/1.jpg", "asset/asset/2.jpg", "asset/asset/INTERSECTION1.jpg", "asset/asset/INTERSECTION2.jpg", "asset/asset/INTERSECTION_BANNERS.jpg",
        "asset/asset/BOOTH POSTER.jpg", "asset/asset/EVENT1.jpg", "asset/asset/WELCOME BACK.jpg", "asset/asset/GREETINGS1.jpg", "asset/asset/GREETINGS2.jpg",
        "asset/asset/RECOGNITION.jpg", "asset/asset/GRADUATION.jpg"],
      summary: "The official social media graphics of the Valenzuela Tigers Haud Ka'Bu (VTHK) organization, published on its Facebook page.",
      details: [
        "As Head Creatives Officer, I lead the creative work: planning the posts and designing the graphics.",
        "I design in Canva: event posters and banners, a booth poster, welcome-back posts, greetings, recognition posts and graduation posts (see the gallery).",
        "I publish on the organization's Facebook page and handle its community management."
      ],
      Facebook: "https://www.facebook.com/PLVVTHK", Canva: "https://www.canva.com/design/DAHZR1lHDLI/UJ_PvLLrQIWEJ6SNtEOt3A/edit" },
    { title: "VTHK", featured: true, wide: true, category: "Management", year: "2026", status: "Ongoing", role: "Content and Email Management",
      stack: ["Trello", "Email", "Messenger"],
      image: "asset/asset/vthk.png",
      images: ["asset/asset/email.png", "asset/asset/reply.png", "asset/asset/trelo.png"],
      summary: "Managed VTHK’s event, content, seminar, and workshop emails.",
      details: [
        "I used labels and priority sorting so registrations, invitations, and deadlines were handled on time.",
        "Tracked tasks and follow-ups on a Trello board, with cards moving from To Do to In Progress to Done for each event, seminar, and attendance form."
      ] },
    { title: "Bytecode Studios", wide: true, featured: true, category: "Management", year: "2026", status: "Ongoing", role: "Project manager",
      stack: ["Jira", "Scrum", "Discord"],
      image: "asset/asset/bytecodestudios-logo.jpg",
      images: ["asset/asset/jira2.png", "asset/asset/jira.png"],
      summary: "A tabletop game that the team is developing into a digital hybrid version.",
      details: [
        "I am the project manager and keep the team coordinated.",
        "I run Scrum: I plan each sprint and assign the tasks in Jira.",
        "I track progress in Jira and keep the team in sync on Discord."
      ],
      wiki: "https://mindweaver.fandom.com/wiki/MindWeaver_Wiki" },
    { title: "Link-In", category: "Media Creation", year: "2026", status: "Completed", role: "Director",
      stack: ["Directing", "Script writing"], image: "asset/asset/linkin.png",
      summary: "A film made for the IT Film Fest at our school.",
      details: [
        "I was the director and led the whole film from pre-production to post-production.",
        "That meant planning and preparing the shoot, directing the production, and overseeing the editing and finishing of the film."
      ],
      note: "The full film is not publicly released, since it was made for and shown only at our school.",
      trailer: "https://www.facebook.com/reel/1892957314745360" },
    { title: "NFT Projects", category: "Media Creation", year: "2022", status: "Completed", role: "Content Creator",
      stack: ["Graphic Design", "Canva", "Photoshop"],
      image: "asset/asset/rebels.jpg",
      images: ["asset/asset/rebels.jpg", "asset/asset/losteden1.jpg", "asset/asset/losteden2.jpg",
        "asset/asset/lonelypop1.jpg", "asset/asset/lonelypop2.jpg", "asset/asset/shamanz.jpg"],
      summary: "Content and community work for four NFT projects: Rebels, Lost Eden, Lonely Pop and Shamanz.",
      details: [
        "Rebels: a digital art NFT collection by Night Labs with dynamic NFTs, designed as a form of digital identity and self-expression.",
        "Lost Eden: a Web3 gaming and esports project with the Lost Eden Origins NFT collection, where holder benefits connect to its gaming ecosystem.",
        "Lonely Pop: an art-centered NFT collection inspired by personal experiences with loneliness and mental health.",
        "Shamanz: an NFT project inspired by shamanic imagery and mystical themes.",
        "For all four, I made content and graphics for the project's online presence, and posted and engaged with the community on X and Discord."
      ],
      links: [
        { label: "Rebels", url: "https://x.com/rebelsbynight" },
        { label: "Lonely Pop", url: "https://x.com/LonelyPopNFT" },
        { label: "Shamanz", url: "https://medium.com/@shamanzs" }
      ] },
    { title: "Densco Website", category: "Development", year: "2026", status: "Deployed", role: "Backend programmer",
      stack: ["Website", "Chatbot", "Backend"], image: "asset/asset/densco.png",
      summary: "A website for Densco with a built-in chatbot that answers visitors' questions.",
      details: [
        "I was the backend programmer: I built the server-side parts that make the website work.",
        "I built the chatbot, so visitors can get quick answers and send inquiries without waiting for a reply.",
        "I tested the chatbot and the backend to make sure they worked before going live."
      ],
      demo: "https://densco-prqo.onrender.com/index.php", repo: "https://github.com/rei2802/densco.git" },
    { title: "TAPLY", category: "Development", year: "2026", status: "Ongoing", role: "Backend programmer",
      stack: ["IoT", "Telemetry", "Unity"], image: "asset/asset/taply.png",
      summary: "An aquarium game connected to smart faucets: a household's water usage becomes part of the gameplay, to encourage saving water.",
      details: [
        "Capstone project built by a team; I am the backend programmer.",
        "I build the server-side parts that receive and handle the usage data sent by the smart faucets.",
        "I also do quality assurance: testing features and checking that fixes work before the team moves on."
      ] },
    { title: "Dorm ni Kuya", category: "Development", year: "2026", status: "Not deployed", role: "Frontend programmer",
      stack: ["PHP", "HTML", "CSS", "JavaScript"], image: "asset/asset/dorm.png",
      summary: "A web-based dorm information system where visitors can learn about the dorm and send accommodation inquiries.",
      details: [
        "I was the frontend programmer: I built the pages and the interface visitors use.",
        "Made with PHP, HTML, CSS and JavaScript for a course on event-driven programming, so the pages react to user actions like clicks and form submissions.",
        "The code is on GitHub; it has not been deployed online."
      ],
      repo: "https://github.com/dpcmd/dorm" },
    { title: "2K2J", category: "Development", year: "2026", status: "Not deployed", role: "Frontend programmer",
      stack: ["PHP", "HTML", "CSS", "JavaScript"], image: "asset/asset/2k2j.jpg",
      summary: "A web-based system built for a Web Development course.",
      details: [
        "I was the frontend programmer: I built the pages and the interactive parts users see.",
        "Made with PHP, HTML, CSS and JavaScript, working as a team and sharing the code through GitHub.",
        "It has not been deployed online; the full code is on GitHub."
      ],
      repo: "https://github.com/hyanarchy/2k2j-system" }
  ],

  background: [
    { group: "Experience", items: [
      { title: "Head Creatives Officer", text: "Valenzuela Tigers Haud Ka'Bu", meta: "2026" },
      { title: "Social Media and Content Creation", text: "Insightblitz Solutions, @Xis_NFT", meta: "2025" },
      { title: "Digital Marketing", text: "NFT Communities", meta: "2022" }
    ] },
    { group: "Competition", items: [
      { title: "C# Programming · Participant", text: "PLV ITlympics, Problem solving", meta: "2025" },
      { title: "Networking · Finalist", text: "PLV ITlympics, Hardware and Cisco Packet Tracer", meta: "2026" }
    ] },
    { group: "Certificates", items: [
      { title: "Introduction to Digital Marketing", text: "TESDA, Digital Marketing III", meta: "2026", file: "asset/asset/digital_marketing_cert.pdf" },
      { title: "Propagating Content", text: "TESDA, Content Creation III", meta: "2026", file: "asset/asset/contentcreation.pdf" },
      { title: "Fundamentals of Artificial Intelligence", text: "TESDA, Amazon Web Services", meta: "2026", file: "asset/asset/ai_cert.pdf" },
      { title: "Web Development Fundamentals", text: "IBM", meta: "2026", file: "asset/asset/IBM_cert.pdf" }
    ] },
    { group: "Seminars", items: [
      { title: "Unlocking Security: The Power of Identity & Access Management", text: "Seminars and Colloquia", meta: "2025", file: "asset/asset/seminars-and-colloquia.jpg" }
    ] }
  ],

  process: [
    { title: "You send a message", text: "Tell me the task, the deadline and the tools you use." },
    { title: "I confirm the plan", text: "I reply within 24 hours with scope, timeline and rate." },
    { title: "I start with a small task", text: "A short trial so we both know it is a good fit." },
    { title: "Regular updates", text: "You get progress notes and a clear handoff of finished work." }
  ]
};
