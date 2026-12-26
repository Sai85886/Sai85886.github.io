window.SITE = {
  email: "bogasaiteja43@gmail.com",
  phone: "+1 4138002910",
  phoneHref: "tel:+14138002910",
  github: "https://github.com/Sai85886",
  linkedin: "https://www.linkedin.com/in/saitejaboga/",
  projects: [
    {
      id: "roommatch",
      num: "01",
      year: "2026",
      title: "RoomMatch",
      subtitle: "Roommate matching, groups, chat, and housing assignment",
      summary:
        "A full-stack app that helps students find compatible roommates, form private groups, and coordinate housing.",
      stack: ["React 19", "Express.js", "MySQL", "Redis", "Google OAuth", "Playwright"],
      github: "https://github.com/Sai85886/roommatch",
      stat: "Full stack",
      points: [
        "Engineered a full-stack web app with React 19 and Tailwind CSS on the frontend and an Express.js REST API on the backend, helping students find compatible roommates, form private groups, and coordinate housing assignments.",
        "Designed a weighted compatibility scoring algorithm over lifestyle profiles and roommate preferences to produce ranked matches, alongside group invitations, in-app chat, and an automated housing unit assignment flow.",
        "Modeled persistence with Sequelize on MySQL and a Redis match cache, secured sign-in via Google OAuth ID-token verification with JWT, and covered the app with Jest, Supertest, and Playwright tests.",
      ],
    },
    {
      id: "market",
      num: "02",
      year: "2026",
      title: "Distributed trading marketplace",
      subtitle: "Peer-to-peer trading over custom TCP overlays",
      summary:
        "A distributed marketplace with overlay routing, leader election, clocks, replication, and failover.",
      stack: ["Python", "TCP sockets", "Multiprocessing", "Lamport clocks"],
      github: "https://github.com/Sai85886/distributed-trading-marketplace",
      stat: "∼5.8× less DB load",
      points: [
        "Built a distributed P2P marketplace in Python where buyers discover sellers through controlled-flood lookup messages over custom TCP/JSON links. Peers form degree-capped ring and chord overlay topologies, deduplicate forwarded requests, and route seller replies back along the discovery path before buyers complete direct peer-to-peer purchases.",
        "Added a central trading service with bully leader election, vector-clock fair scheduling under contention, and snapshot persistence so inventory, seller credits, and balances survive coordinator failure and re-election.",
        "Implemented multi-process warehouse–trader replication with Lamport clocks, cache invalidation, idempotent RPCs, and heartbeat failover. Benchmarks showed about 5.8× lower database load with stable throughput after failover.",
      ],
    },
    {
      id: "stocks",
      num: "03",
      year: "2026",
      title: "Multi-agent stock research",
      subtitle: "Supervisor-pattern research over reports, news, and live data",
      summary:
        "A LangGraph system with specialized ReAct agents for document retrieval, web search, and live financial metrics.",
      stack: ["Python", "LangGraph", "LangChain", "ChromaDB", "Groq", "LangSmith", "yfinance", "Tavily"],
      github: "https://github.com/Sai85886/us-stock-research",
      stat: "LangGraph",
      points: [
        "Designed a multi-agent stock research system using a LangGraph supervisor pattern with specialized ReAct agents for document retrieval, web search, and live financial data fetching across US-listed companies.",
        "Implemented a RAG pipeline with LangChain and ChromaDB to ingest and semantically search annual reports, integrating Tavily and yfinance as agent tools for real-time news and live stock metrics.",
        "Used Groq’s LPU inference API with openai/gpt-oss-20b for low-latency agent reasoning, and instrumented execution with LangSmith to trace per-step latency, token usage, and tool call sequences.",
      ],
    },
    {
      id: "detect",
      num: "04",
      year: "2026",
      title: "AI-generated image detection",
      subtitle: "Which detectors generalize to unseen generators",
      summary:
        "A CS 682 study comparing fine-tuned vision models with a frozen CLIP probe on the GenImage benchmark.",
      stack: ["PyTorch", "timm", "OpenCLIP", "scikit-learn", "Grad-CAM"],
      github: "https://github.com/Sai85886/generalizable-ai-image-detection",
      stat: "0.65–0.92 AUROC",
      points: [
        "Benchmarked fine-tuned ResNet-18 and ViT-Tiny against a frozen CLIP ViT-L/14 linear probe on 34K GenImage images, achieving 0.65–0.92 AUROC across 3 unseen generators, compared with 0.46–0.72 for the fine-tuned models.",
        "Identified dataset shortcuts with metadata-only classifiers that reached 1.00 AUROC, then built a preprocessing pipeline that reduced in-domain metadata AUROC to 0.565 and uncovered residual compressibility bias.",
        "Evaluated robustness across 9 corruption settings and ran multi-seed augmentation ablations, improving CLIP’s BigGAN AUROC from 0.648 to 0.743. Failure modes were analyzed with Grad-CAM and attention rollout.",
      ],
    },
    {
      id: "accessmap",
      num: "05",
      year: "2026",
      title: "AccessMap",
      subtitle: "Library access planner for Western Massachusetts",
      summary:
        "Geospatial measurement and outreach optimization for public library access, built on Census and IMLS data.",
      stack: ["Python", "GeoPandas", "OR-Tools", "Streamlit"],
      github: "https://github.com/Sai85886/accessmap",
      stat: "93.6 → 98.3%",
      points: [
        "Built a reproducible pipeline and interactive dashboard on Census and IMLS data to analyze library access for 818K residents across 198 census tracts in Western Massachusetts.",
        "Modeled outreach stop placement as a maximum coverage problem using CP-SAT. Five simulated stops raised straight-line 5 km coverage from 93.6% to 98.3%, reaching 38K more residents.",
        "Validated distance assumptions against OpenStreetMap road routing on a 40-tract sample and found 6 tracts wrongly counted as covered by straight-line distance.",
      ],
    },
    {
      id: "ml",
      num: "06",
      year: "2026",
      title: "ML classifiers from scratch",
      subtitle: "k-NN, trees, forests, and neural nets without ML libraries",
      summary:
        "A comparative classification study across five datasets, with cross-validation and bias-variance analysis.",
      stack: ["Python", "NumPy", "Pandas", "Matplotlib"],
      github: "https://github.com/Sai85886/ml-classifiers-from-scratch",
      stat: "98.1% digits",
      points: [
        "Built k-NN, Decision Tree, Random Forest, and Neural Network classifiers from scratch and benchmarked them across 5 datasets, including handwritten digits, Parkinson’s detection, and credit approval.",
        "Tuned 50+ configurations per dataset with stratified 10-fold cross-validation, reaching 98.1% accuracy on digits with k-NN, 96.5% F1 on Parkinson’s, and 87.4% accuracy on mixed-type credit data.",
        "Analyzed bias-variance tradeoffs via learning curves, finding overfitting on small samples (n=195), Random Forest saturation at 50–75 trees, and a 4–5% k-NN accuracy gap on one-hot encoded features.",
      ],
    },
    {
      id: "vm",
      num: "07",
      year: "2026",
      title: "VM and container performance",
      subtitle: "Startup, isolation, and storage on ARM64",
      summary:
        "A systems study comparing virtual machines and Docker containers, plus a multi-container Redis deployment.",
      stack: ["Docker", "Docker Compose", "Redis", "Linux", "UTM"],
      github: null,
      stat: "∼40× boot gap",
      points: [
        "Benchmarked VBox/UTM virtual machines against Docker containers on ARM64, quantifying startup latency: about 40× slower VM boot versus near-instant container start, explained by process isolation versus a full OS boot.",
        "Deployed a multi-container Redis and web application with Docker Compose, configuring container networking with NAT.",
        "Analyzed OverlayFS copy-on-write layered storage architecture.",
      ],
    },
  ],
  path: [
    {
      when: "2026–27",
      role: "MS in Computer Science",
      org: "University of Massachusetts Amherst",
      detail: "GPA 4.0/4.0. Coursework in distributed systems and OS, software engineering, machine learning, neural networks, and cryptography.",
    },
    {
      when: "2023–25",
      role: "Software Development Engineer II",
      org: "Jaguar Land Rover",
      detail:
        "Co-owned CloudCar SDK, a Node.js middleware for authentication and routing between PIVI in-car apps and backend services. Raised Jest coverage from 10% to 70%, cut regression bugs by 30%, and supported 200K+ monthly active vehicles. Led a team of 5 on a voice-enabled ADAS assistant with Alexa Skills, AWS Lambda, and vehicle data APIs.",
    },
    {
      when: "2022",
      role: "Software Developer Intern",
      org: "Honeywell",
      detail:
        "Automated 300+ regression cases with Selenium WebDriver, expanded coverage by 40%, and restored 95%+ suite reliability. Built a Windows Forms + WMI diagnostics app for 200+ machines, cutting manual monitoring time by 60%.",
    },
    {
      when: "2019–23",
      role: "B.Tech",
      org: "Indian Institute of Technology Madras",
      detail: "GPA 8.0/10. Chennai, India.",
    },
  ],
  skills: [
    { label: "Languages", items: ["Python", "C++", "C", "JavaScript", "C#", "SQL"] },
    { label: "Full stack", items: ["React", "Node.js", "Express.js", "Tailwind CSS", "Jest", "Playwright", "Supertest"] },
    { label: "ML and data", items: ["PyTorch", "timm", "OpenCLIP", "scikit-learn", "Pandas", "NumPy", "GeoPandas", "OR-Tools"] },
    { label: "LLM systems", items: ["LangGraph", "LangChain", "ChromaDB", "LangSmith", "Tavily", "Groq"] },
    { label: "Data stores", items: ["MySQL", "PostgreSQL", "MongoDB", "Redis"] },
    { label: "Tools", items: ["Docker", "AWS Lambda", "CI/CD", "Git", "Linux", "Postman"] },
  ],
};
