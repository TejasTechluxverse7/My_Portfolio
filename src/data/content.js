/**
 * Single Source of Truth for Tejas Vilas Kondhalkar's Portfolio
 * Edit values in this file to update copy, links, projects, publications, and credentials
 * without touching React components.
 *
 * All verified resume metrics and URLs are sourced directly from TejasResume_cs.pdf.
 * Unknown items use explicit placeholders like "[Add link]" or "[Add image]".
 */

export const content = {
  name: 'Tejas Vilas Kondhalkar',
  shortName: 'Tejas',
  monogram: 'TVK',
  tagline: 'ECE Engineer | AI/ML Enthusiast | Builder',
  typingRoles: [
    'ECE Engineer | AI/ML Enthusiast | Builder',
    'Wireless & Hybrid RF-VLC Researcher',
    'Semiconductor TCAD & Embedded Systems Explorer',
    'PyTorch, XGBoost & Signal Processing Builder',
  ],
  headline: 'B.Tech ECE | Machine Learning | Wireless & Vehicular Systems | Semiconductors',
  availabilityBadge: 'Open to 2027 Grad Roles, Research & Internships',
  location: 'Delhi, India',
  timezone: 'Asia/Kolkata',
  university: 'Faculty of Technology, University of Delhi',
  degree: 'B.Tech in Electronics & Communication Engineering',
  minor: 'Minor in Artificial Intelligence & Machine Learning (AIML)',
  graduationYear: 2027,
  cgpa: '7.62 / 10',
  profileImage: '', // Set to e.g. './tejas-photo.webp' when ready; blank shows interactive schematic placeholder
  resumeUrl: './TejasResume_cs.pdf',
  contactEmail: 'tejasvilas04@gmail.com',
  phone: '+91-8310396163',
  bookingUrl: '[Add link]', // Replace with Calendly / Cal.com URL
  chatApiEndpoint: '', // Optional LLM backend endpoint for "Ask Tejas" widget

  bio: {
    short:
      'Final-year Electronics & Communication Engineering undergraduate (AI/ML Minor) at the Faculty of Technology, University of Delhi, bridging physical hardware, wireless vehicular links, semiconductor simulation, and applied machine learning.',
    story: [
      'Growing up across Army Public School PRTC Bengaluru and moving into Electronics & Communication Engineering at the Faculty of Technology, University of Delhi, I learned to think across both silicon physics and intelligent software.',
      'Across 2026, I interned with the Warship Design Bureau (Indian Navy) studying fault-tolerant naval IPMS architectures (PRP/HSR, TSN, VLC), conducted post-quantum hybrid RF–VLC vehicular network research at IIIT-Delhi, and trained as a Samsung Fellow (Grade II) in Synopsys Sentaurus TCAD at IISc Bengaluru.',
      'Whether modeling wireless V2V links, running mixed-mode semiconductor device simulations, or building ML pipelines that cut hospital billing errors and maritime fuel burn, I like engineering systems where theory survives contact with real constraints.',
    ],
    whyEceAndAi:
      'Modern hardware does not operate in isolation—from weather-aware RF/VLC vehicular links to shipboard edge diagnostics and gas-sensor olfactory arrays, combining ECE fundamentals (signals, devices, redundancy) with AI/ML turns static hardware into adaptive, resilient systems.',
    bento: [
      { label: 'University', value: 'Faculty of Technology, DU', sub: 'University of Delhi' },
      { label: 'Degree + Minor', value: 'B.Tech ECE + AI/ML', sub: 'CGPA 7.62 / 10' },
      { label: 'Graduation', value: 'Class of 2027', sub: 'Final-Year Undergraduate' },
      { label: 'Location', value: 'Delhi, India', sub: 'Originally schooled in Bengaluru' },
      { label: 'Focus Areas', value: 'RF–VLC · TCAD · Edge AI', sub: 'Hardware meets ML' },
      { label: 'Beyond Code', value: 'Football Captain · 200+ DSA', sub: 'Olympiad Medalist' },
    ],
    currently: [
      { label: 'Currently Learning', value: 'Post-Quantum Cryptography in V2X, TSN, and Deep Learning Optimization' },
      { label: 'Currently Building', value: 'Weather-aware Hybrid VLC–RF link selection models & interactive hardware sims' },
      { label: 'Currently Reading', value: 'Elsevier Vehicular Communications manuscripts & CMOS device physics notes' },
    ],
  },

  stats: [
    { label: 'Graduation Year', value: 2027, decimals: 0, suffix: '', detail: 'B.Tech ECE (AI/ML Minor)' },
    { label: 'Academic CGPA', value: 7.62, decimals: 2, suffix: '/10', detail: 'Faculty of Technology, DU' },
    { label: 'DSA Problems Solved', value: 200, decimals: 0, suffix: '+', detail: 'Algorithms & Data Structures' },
    { label: 'Research Papers', value: 2, decimals: 0, suffix: '', detail: 'IEEE Published + Elsevier' },
  ],

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@TejasTechluxverse7',
      url: 'https://github.com/TejasTechluxverse7',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'tejas-vilas-kondhalkar',
      url: 'https://www.linkedin.com/in/tejas-vilas-kondhalkar-98a9b41b1',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      handle: 'IfggM8K0hl',
      url: 'https://leetcode.com/u/IfggM8K0hl/',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'tejasvilas04@gmail.com',
      url: 'mailto:tejasvilas04@gmail.com',
    },
  ],

  services: [
    {
      id: 'embedded',
      title: 'Embedded & Control Systems',
      tag: 'HW // RTOS & NETWORKS',
      description:
        'Exploring Remote Terminal Units (RTUs), distributed automation hierarchies, PRP/HSR redundancy, Time-Sensitive Networking (TSN), and edge compute integration.',
      highlights: ['C / C++ Firmware', 'PRP & HSR Redundancy', 'Sensor Interfaces'],
      relatedFilter: 'Embedded',
    },
    {
      id: 'aiml',
      title: 'AI / ML Engineering',
      tag: 'ML // PREDICTIVE & NLP',
      description:
        'Designing ensemble models, neural networks, PCA pipelines, and NLP extractors with PyTorch, Scikit-learn, and XGBoost backed by measurable validation metrics.',
      highlights: ['PyTorch & XGBoost', 'NLP Extraction', 'PCA & Forecasting'],
      relatedFilter: 'AI-ML',
    },
    {
      id: 'semiconductor',
      title: 'Semiconductor, Circuit & Wireless Design',
      tag: 'ECE // TCAD & RF-VLC',
      description:
        '2D/3D CMOS process & device simulation in Synopsys Sentaurus TCAD alongside MATLAB channel modeling for hybrid RF–Visible Light Communication systems.',
      highlights: ['Sentaurus TCAD', 'Mixed-Mode / AC / RF', 'Hybrid RF–VLC Channels'],
      relatedFilter: 'Electronics',
    },
    {
      id: 'web',
      title: 'Web & Telemetry Dashboards',
      tag: 'WEB // FLASK & INTERACTIVE UI',
      description:
        'Building clean engineering interfaces, Flask backends, and real-time browser visualization tools that surface telemetry, diagnostics, and model decisions clearly.',
      highlights: ['Python & Flask', 'JavaScript & React', 'Interactive Visualizations'],
      relatedFilter: 'Web',
    },
  ],

  skills: [
    // Languages
    { name: 'Python', category: 'Languages', level: 92, filter: 'AI-ML', summary: 'Primary language for PyTorch, ML pipelines, NLP, and Flask backends.' },
    { name: 'C++', category: 'Languages', level: 86, filter: 'Embedded', summary: 'Data structures, algorithms (200+ DSA), and embedded logic.' },
    { name: 'C', category: 'Languages', level: 84, filter: 'Embedded', summary: 'Low-level systems programming and microcontroller logic.' },
    { name: 'MATLAB', category: 'Languages', level: 88, filter: 'Electronics', summary: 'RF/VLC channel modeling, signal processing, and numerical simulation.' },
    { name: 'SQL', category: 'Languages', level: 80, filter: 'Web', summary: 'Relational querying, DBMS design, and structured analytics.' },

    // Machine Learning
    { name: 'PyTorch', category: 'Machine Learning', level: 88, filter: 'AI-ML', summary: 'Deep learning architectures and Meta OpenEnv Hackathon finalist stack.' },
    { name: 'Scikit-learn', category: 'Machine Learning', level: 90, filter: 'AI-ML', summary: 'Ensemble models, classification, PCA, and feature pipelines.' },
    { name: 'XGBoost', category: 'Machine Learning', level: 88, filter: 'AI-ML', summary: 'Gradient boosted trees powering Smart V2V Link Selection.' },
    { name: 'Neural Networks', category: 'Machine Learning', level: 85, filter: 'AI-ML', summary: 'Deep representations for sensor digitization and prediction.' },
    { name: 'Ensemble Learning', category: 'Machine Learning', level: 88, filter: 'AI-ML', summary: 'Random Forest & boosted ensembles improving fuel prediction by 15%.' },
    { name: 'NLP', category: 'Machine Learning', level: 82, filter: 'AI-ML', summary: 'Medical code extraction and billing anomaly analysis in BillSentinel AI.' },
    { name: 'PCA', category: 'Machine Learning', level: 84, filter: 'AI-ML', summary: 'Dimensionality reduction for multi-channel gas sensor signatures.' },

    // Semiconductor & EDA
    { name: 'Synopsys Sentaurus TCAD', category: 'Semiconductor & EDA', level: 84, filter: 'Electronics', summary: '2D/3D NMOS/PMOS/CMOS process & mixed-mode AC/thermal/RF simulation.' },
    { name: 'TCAD Calibration', category: 'Semiconductor & EDA', level: 80, filter: 'Electronics', summary: 'Parameter extraction and compact device model calibration (ISWDP).' },

    // Web & Tools
    { name: 'HTML', category: 'Web & Tools', level: 86, filter: 'Web', summary: 'Semantic markup and accessible UI foundations.' },
    { name: 'CSS', category: 'Web & Tools', level: 84, filter: 'Web', summary: 'Responsive layouts, design systems, and modern styling.' },
    { name: 'JavaScript', category: 'Web & Tools', level: 82, filter: 'Web', summary: 'Interactive browser logic, Canvas/WebGL visuals, and DOM tools.' },
    { name: 'Flask', category: 'Web & Tools', level: 82, filter: 'Web', summary: 'Lightweight Python web APIs serving ML inference.' },
    { name: 'Git', category: 'Web & Tools', level: 86, filter: 'Web', summary: 'Version control across collaborative research and ML repos.' },
    { name: 'VS Code', category: 'Web & Tools', level: 90, filter: 'Web', summary: 'Primary engineering IDE.' },
    { name: 'Jupyter', category: 'Web & Tools', level: 90, filter: 'AI-ML', summary: 'Interactive experimentation, EDA, and model evaluation.' },
    { name: 'Google Colab', category: 'Web & Tools', level: 86, filter: 'AI-ML', summary: 'Cloud GPU prototyping for neural networks.' },

    // Core Areas
    { name: 'Wireless Communication', category: 'Core Areas', level: 90, filter: 'Electronics', summary: 'Hybrid RF–VLC vehicular platooning, V2V link adaptation, post-quantum security.' },
    { name: 'Signal Processing', category: 'Core Areas', level: 85, filter: 'Electronics', summary: 'DSP fundamentals, channel SNR analysis, and multi-sensor filtering.' },
    { name: 'Embedded Systems', category: 'Core Areas', level: 84, filter: 'Embedded', summary: 'RTU architecture, TSN, PRP/HSR, and gas-sensor hardware integration.' },
    { name: 'Predictive Analytics', category: 'Core Areas', level: 87, filter: 'AI-ML', summary: 'Infrastructure disruption forecasting and maritime emissions modeling.' },
  ],

  projects: [
    {
      id: 'smart-v2v-link-selection',
      title: 'Smart V2V Link Selection',
      year: '2026',
      subtitle: 'RF / VLC Hybrid Vehicular Communication & Utility Optimization',
      categories: ['Electronics', 'AI-ML', 'Embedded'],
      featured: true,
      tags: ['Random Forest', 'XGBoost', 'MATLAB', 'Hybrid RF-VLC', 'V2V'],
      githubUrl: 'https://github.com/TejasTechluxverse7/Smart-v2v-Link-Selection',
      liveUrl: '[Add link]',
      image: '[Add image]',
      metrics: [
        { label: 'Selection Accuracy', value: '89.46%' },
        { label: 'Utility Improvement', value: '+112.1%' },
        { label: 'Link Modes', value: 'RF / VLC / Aggregated' },
      ],
      beforeAfter: {
        title: 'Channel Switching Strategy Comparison',
        beforeLabel: 'Static Single-Band Baseline',
        beforeSummary: 'Fixed RF or unadapted link choice degrades under weather attenuation & congestion.',
        beforeStat: 'Baseline Utility (1.0x)',
        afterLabel: 'ML Utility-Driven RF/VLC/Aggregated',
        afterSummary: 'Dynamic Random Forest & XGBoost selector adapts in real time across weather states.',
        afterStat: '89.46% Accuracy · +112.1% Utility',
      },
      problem:
        'Vehicle-to-Vehicle (V2V) platooning links face rapid weather-induced optical attenuation on Visible Light Communication (VLC) channels and interference congestion on RF bands. Static single-link policies drop reliability or waste throughput.',
      approach:
        'Modeled realistic hybrid RF–VLC vehicular channel conditions in MATLAB and formulated a utility optimization objective balancing throughput, reliability, and switching overhead across RF-only, VLC-only, and Link-Aggregated operating modes.',
      architecture: {
        nodes: ['Vehicular Channel State (MATLAB)', 'SNR / Weather Feature Extractor', 'Random Forest & XGBoost Selector', 'Utility Optimizer (RF / VLC / Aggregated)'],
      },
      stack: ['MATLAB', 'Python', 'XGBoost', 'Random Forest', 'Scikit-learn'],
      results:
        'Achieved 89.46% link-selection accuracy and delivered a 112.1% improvement in overall network utility compared to baseline policies; directly aligned with IEEE DELCON 2026 published research.',
      learnings:
        'Formulating utility functions that penalize unnecessary handoffs alongside physical channel modeling prevents brittle classifier oscillation in noisy vehicular environments.',
    },
    {
      id: 'digital-scent-reproduction',
      title: 'Digital Scent Reproduction System',
      year: '2024',
      subtitle: 'Hardware Gas-Sensor Array + Deep Learning Olfactory Digitization',
      categories: ['Electronics', 'AI-ML', 'Embedded'],
      featured: true,
      tags: ['Gas Sensors', 'PCA', 'Deep Learning', 'Python', 'Hardware+AI'],
      githubUrl: '[Add link]',
      liveUrl: '[Add link]',
      image: '[Add image]',
      metrics: [
        { label: 'Domain', value: 'Hardware + AI' },
        { label: 'Feature Compression', value: 'PCA Manifold' },
        { label: 'Year', value: '2024' },
      ],
      problem:
        'Unlike audio and vision, olfactory signatures lack standardized digital capture and reconstruction pipelines because multi-gas sensor outputs are noisy, correlated, and high-dimensional.',
      approach:
        'Paired an array of analog gas sensors with Principal Component Analysis (PCA) to extract orthogonal scent fingerprints, then trained a deep learning decoder to map digital scent embeddings back to reproduction actuator ratios.',
      architecture: {
        nodes: ['Multi-Gas Sensor Array', 'Signal Conditioning & Sampling', 'PCA Dimensionality Reduction', 'Deep Learning Scent Mapper & Output'],
      },
      stack: ['Gas Sensors', 'Python', 'PCA', 'Deep Learning', 'Signal Processing'],
      results:
        'Built an end-to-end hardware-to-ML pipeline capable of capturing real-world chemical sensor profiles, compressing overlapping responses, and driving scent reproduction synthesis.',
      learnings:
        'Sensor drift compensation and PCA whitening before neural network training dramatically improve separability across similar volatile compounds.',
    },
    {
      id: 'billsentinel-ai',
      title: 'BillSentinel AI',
      year: '2025',
      subtitle: 'Medical Bill Error Detection & NLP Code Verification',
      categories: ['AI-ML', 'Web'],
      featured: true,
      tags: ['NLP', 'Python', 'Medical Coding', 'Anomaly Detection', 'Flask'],
      githubUrl: 'https://github.com/TejasTechluxverse7/billsentinel-ai',
      liveUrl: '[Add link]',
      image: '[Add image]',
      metrics: [
        { label: 'Core Engine', value: 'NLP Medical Extraction' },
        { label: 'Detections', value: 'Duplicates & Mismatches' },
        { label: 'Year', value: '2025' },
      ],
      problem:
        'Patients and auditors frequently face opaque itemized hospital invoices containing duplicate line items, unbundled procedures, or billing code inconsistencies that are difficult to catch manually.',
      approach:
        'Implemented an NLP-based medical code extraction pipeline that parses itemized bill entries, detects duplicate charges and code-description mismatches, and surfaces human-readable correction recommendations.',
      architecture: {
        nodes: ['Itemized Hospital Bill Input', 'NLP Medical Code Extractor', 'Duplicate & Consistency Rule Engine', 'Audit Report & Correction Insights'],
      },
      stack: ['Python', 'NLP', 'Scikit-learn', 'Flask', 'HTML/CSS/JS'],
      results:
        'Delivered an automated auditing workflow that flags duplicate line items and coding discrepancies with actionable correction guidance.',
      learnings:
        'Combining deterministic billing consistency rules with fuzzy NLP code normalization avoids false positives on legitimate multi-day inpatient charges.',
    },
    {
      id: 'aadhaarguardian',
      title: 'AadhaarGuardian',
      year: '2026',
      subtitle: 'Predictive Digital Identity Infrastructure Disruption Detection',
      categories: ['AI-ML', 'Web'],
      featured: false,
      tags: ['Predictive Analytics', 'Python', 'Scikit-learn', 'Anomaly Detection'],
      githubUrl: '[Add link]',
      liveUrl: '[Add link]',
      image: '[Add image]',
      metrics: [
        { label: 'Disruption Accuracy', value: '85%' },
        { label: 'Domain', value: 'Digital Identity' },
        { label: 'Year', value: '2026' },
      ],
      problem:
        'Large-scale digital identity authentication infrastructure requires proactive early-warning detection before localized degradation cascades into service disruption.',
      approach:
        'Built a predictive analytics pipeline analyzing operational telemetry signals to forecast impending infrastructure anomalies and alert operators ahead of critical failures.',
      architecture: {
        nodes: ['Identity Service Telemetry', 'Feature Engineering Pipeline', 'Predictive Failure Classifier', 'Early-Warning Risk Dashboard'],
      },
      stack: ['Python', 'Scikit-learn', 'Predictive Analytics', 'SQL'],
      results:
        'Achieved 85% accuracy in disruption detection across evaluated identity infrastructure telemetry scenarios.',
      learnings:
        'Windowed variance features and imbalanced-class evaluation matter far more than raw aggregate accuracy when forecasting rare system disruptions.',
    },
    {
      id: 'ship-fuel-consumption',
      title: 'Ship Fuel Consumption Prediction',
      year: '2024',
      subtitle: 'Maritime Ensemble ML for Fuel Burn & CO₂ Emissions Forecasting',
      categories: ['AI-ML'],
      featured: false,
      tags: ['Ensemble ML', 'Python', 'Scikit-learn', 'Predictive Analytics'],
      githubUrl: 'https://github.com/TejasTechluxverse7/ship-fuel-consumption-prediction',
      liveUrl: '[Add link]',
      image: '[Add image]',
      metrics: [
        { label: 'Accuracy Gain', value: '+15%' },
        { label: 'Targets', value: 'Fuel & CO₂' },
        { label: 'Year', value: '2024' },
      ],
      problem:
        'Accurate forecasting of maritime vessel fuel burn and carbon emissions under variable operational conditions is key to voyage planning and decarbonization compliance.',
      approach:
        'Evaluated and combined ensemble machine learning regressors over vessel propulsion, speed, and operational parameters to predict both fuel consumption and CO₂ output.',
      architecture: {
        nodes: ['Vessel Operational Logs', 'Feature Scaling & Selection', 'Ensemble ML Regressors', 'Fuel & CO₂ Forecast Output'],
      },
      stack: ['Python', 'Scikit-learn', 'Ensemble Learning', 'Jupyter'],
      results:
        'Improved predictive accuracy by 15% over single-estimator baselines for ship fuel consumption and CO₂ emissions.',
      learnings:
        'Blending diverse tree-based ensembles captures non-linear hydrodynamic drag relationships across operating speeds.',
    },
  ],

  education: [
    {
      id: 'fot-du',
      degree: 'B.Tech, Electronics & Communication Engineering (Minor in AIML)',
      institution: 'Faculty of Technology, University of Delhi',
      year: '2023 – 2027',
      score: 'CGPA: 7.62 / 10',
      location: 'Delhi, India',
      highlights: [
        'Specializing in Electronics & Communication Engineering with an academic Minor in Artificial Intelligence & Machine Learning.',
        'Research focus spanning hybrid RF–VLC vehicular systems, embedded automation architectures, and semiconductor TCAD.',
      ],
    },
    {
      id: 'aps-12',
      degree: 'Class XII (CBSE)',
      institution: 'Army Public School, PRTC Bengaluru',
      year: '2022',
      score: '75%',
      location: 'Bengaluru, India',
      highlights: [
        'SOF National Science Olympiad 2021–22: International Rank 121, Zonal Rank 17, School Rank 1 (Medal of Distinction).',
        'Captain of the inter-school football team.',
      ],
    },
    {
      id: 'aps-10',
      degree: 'Class X (CBSE)',
      institution: 'Army Public School, PRTC Bengaluru',
      year: '2020',
      score: '82%',
      location: 'Bengaluru, India',
      highlights: [
        'Built strong mathematics and science foundations leading into national/international Olympiad participation.',
      ],
    },
  ],

  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming (OOP)',
    'Database Management Systems (DBMS)',
    'Wireless Communication',
    'Embedded Systems',
    'Digital Signal Processing',
    'Artificial Intelligence',
    'Data Analytics',
  ],

  experience: [
    {
      id: 'indian-navy-wdb',
      role: 'Summer Intern, Integrated Platform Management Systems',
      organization: 'Warship Design Bureau, Indian Navy (Naval Headquarters, MoD)',
      period: 'Jun – Jul 2026',
      type: 'Defence / Embedded Architecture',
      bullets: [
        'Analyzed Integrated Platform Management System (IPMS) and mission-critical shipboard automation architectures used aboard Indian Naval warships, including Remote Terminal Unit (RTU) design, propulsion control, and distributed control hierarchies.',
        'Studied network redundancy with Parallel Redundancy Protocol (PRP) and High-availability Seamless Redundancy (HSR) for highly reliable naval operations.',
        'Evaluated Time-Sensitive Networking (TSN), Visible Light Communication (VLC), AI edge computing, and environmental compensation as upgrades for future IPMS platforms.',
      ],
    },
    {
      id: 'iiit-delhi-research',
      role: 'Research Intern, Dept. of ECE',
      organization: 'Indraprastha Institute of Information Technology Delhi (IIIT-Delhi)',
      period: 'Jun – Jul 2026',
      type: 'Academic Research',
      bullets: [
        'Conducted research on joint communication–security optimization for post-quantum-secure hybrid RF–VLC vehicular networks under Prof. Vivek Ashok Bohara.',
        'Authored a journal manuscript, submitted to Vehicular Communications (Elsevier).',
      ],
    },
    {
      id: 'samsung-iswdp',
      role: 'Samsung Fellow (Grade II), ISWDP',
      organization: 'India Semiconductor Workforce Development Program | IISc Bengaluru & Samsung',
      period: 'Jun – Aug 2026',
      type: 'Semiconductor Fellowship',
      bullets: [
        'Trained in semiconductor device physics, TCAD, and 2D/3D process and device simulation across NMOS, PMOS and CMOS design flows.',
        'Performed mixed-mode, AC, thermal and RF device simulations; executed parameter extraction and model calibration in Synopsys Sentaurus TCAD.',
      ],
    },
  ],

  publications: [
    {
      id: 'ieee-delcon-2026',
      title: 'Utility-Driven ML-Based Adaptive Link Selection for Weather-Aware Hybrid VLC-RF Vehicular Platooning',
      authors: 'G. Singh, T. V. Kondhalkar, A. S. Yadav, A. Yadav, L. Anand',
      venue: 'IEEE DELCON 2026, BITS Pilani',
      date: 'Nov 2026',
      status: 'Published',
      url: '[Add link]',
    },
    {
      id: 'elsevier-pq-rf-vlc',
      title: 'Joint Communication–Security Optimization for Post-Quantum-Secure Hybrid RF–VLC Vehicular Networks',
      authors: 'T. V. Kondhalkar et al. (IIIT-Delhi)',
      venue: 'Vehicular Communications (Elsevier)',
      date: '2026',
      status: 'Under Review',
      url: '[Add link]',
    },
  ],

  certifications: [
    {
      id: 'cert-iswdp',
      title: 'Samsung Fellowship (Grade II), ISWDP',
      issuer: 'IISc Bengaluru & Samsung Semiconductor',
      year: '2026',
      category: 'Semiconductors',
      credentialUrl: '[Add link]',
    },
    {
      id: 'cert-ieee',
      title: 'Certificate of Authorship, IEEE DELCON 2026',
      issuer: 'IEEE / BITS Pilani',
      year: '2026',
      category: 'Research Publication',
      credentialUrl: '[Add link]',
    },
    {
      id: 'cert-wdb',
      title: 'Internship Certificate — IPMS & Shipboard Automation',
      issuer: 'Warship Design Bureau, Indian Navy (MoD)',
      year: '2026',
      category: 'Defence Systems',
      credentialUrl: '[Add link]',
    },
    {
      id: 'cert-iiitd',
      title: 'Research Internship Certificate — Dept. of ECE',
      issuer: 'IIIT-Delhi',
      year: '2026',
      category: 'Wireless Security',
      credentialUrl: '[Add link]',
    },
  ],

  achievements: [
    {
      title: 'Finalist, Meta PyTorch OpenEnv Hackathon',
      detail: 'Scaler School of Technology · Selected among 31,000+ participants',
      badge: 'Top Finalist / 31k+',
    },
    {
      title: 'SOF National Science Olympiad (2021–22)',
      detail: 'International Rank 121 · Zonal Rank 17 · School Rank 1 · Medal of Distinction',
      badge: 'AIR/Intl 121',
    },
    {
      title: 'SOF International Mathematics Olympiad',
      detail: 'International Rank 1748',
      badge: 'Intl Rank 1748',
    },
    {
      title: '200+ DSA Problems Solved',
      detail: 'Consistent algorithmic problem solving on LeetCode & competitive CS tracks',
      badge: '200+ Solved',
    },
    {
      title: 'Captain, Inter-School Football Team',
      detail: 'Led squad coordination, tactics, and match discipline at APS PRTC Bengaluru',
      badge: 'Leadership',
    },
  ],

  githubActivity: {
    username: 'TejasTechluxverse7',
    profileUrl: 'https://github.com/TejasTechluxverse7',
    note: 'Live profile stats fetched via GitHub public API when available, with pinned resume repositories and representative skill-distribution snapshot.',
    pinnedRepos: [
      {
        name: 'Smart-v2v-Link-Selection',
        description: 'ML-driven dynamic RF/VLC/Link-Aggregated selection in vehicular networks (89.46% accuracy, +112.1% utility).',
        language: 'Python / MATLAB',
        url: 'https://github.com/TejasTechluxverse7/Smart-v2v-Link-Selection',
      },
      {
        name: 'billsentinel-ai',
        description: 'AI & NLP medical billing audit tool flagging duplicate charges and code inconsistencies with fix suggestions.',
        language: 'Python / NLP',
        url: 'https://github.com/TejasTechluxverse7/billsentinel-ai',
      },
      {
        name: 'ship-fuel-consumption-prediction',
        description: 'Ensemble ML models predicting ship fuel burn and CO₂ emissions (+15% accuracy improvement).',
        language: 'Python / Scikit-learn',
        url: 'https://github.com/TejasTechluxverse7/ship-fuel-consumption-prediction',
      },
    ],
    // Representative stack share grounded in resume languages (labeled as stack breakdown unless live GitHub repos override)
    languageBreakdown: [
      { name: 'Python', pct: 46, color: '#22d3ee' },
      { name: 'MATLAB', pct: 20, color: '#a855f7' },
      { name: 'C / C++', pct: 18, color: '#84cc16' },
      { name: 'JavaScript / Web', pct: 10, color: '#f59e0b' },
      { name: 'SQL', pct: 6, color: '#38bdf8' },
    ],
  },

  blog: [
    {
      id: 'note-hybrid-vlc-rf',
      title: '[Placeholder] Designing Weather-Aware Utility Functions for Hybrid RF–VLC V2V Links',
      readingTime: '6 min read',
      date: '2026 · Draft Note',
      tags: ['Wireless', 'VLC-RF', 'XGBoost'],
      summary:
        '[Add summary] Technical breakdown planned around channel modeling trade-offs between optical line-of-sight throughput and RF reliability during fog/rain.',
      body: '[Add full article in src/data/content.js] This slot is reserved for a deep-dive engineering write-up on the IEEE DELCON 2026 adaptive V2V link selection architecture.',
      url: '[Add link]',
    },
    {
      id: 'note-tcad-cmos',
      title: '[Placeholder] Notes from Synopsys Sentaurus TCAD: Calibrating Mixed-Mode CMOS Device Decks',
      readingTime: '5 min read',
      date: '2026 · Lab Log',
      tags: ['Semiconductors', 'TCAD', 'CMOS'],
      summary:
        '[Add summary] Practical workflow observations from 2D/3D NMOS, PMOS, and CMOS thermal/AC/RF simulation during the Samsung ISWDP fellowship.',
      body: '[Add full article in src/data/content.js] This slot is reserved for step-by-step TCAD meshing, parameter extraction, and physical calibration insights.',
      url: '[Add link]',
    },
    {
      id: 'note-naval-redundancy',
      title: '[Placeholder] Zero-Recovery Time Networking: PRP, HSR & TSN in Shipboard Automation',
      readingTime: '7 min read',
      date: '2026 · Architecture Log',
      tags: ['Embedded', 'PRP/HSR', 'TSN'],
      summary:
        '[Add summary] Exploring how deterministic packet replication and time-sensitive scheduling protect mission-critical Remote Terminal Units.',
      body: '[Add full article in src/data/content.js] This slot is reserved for architectural takeaways comparing industrial redundancy protocols studied at Warship Design Bureau.',
      url: '[Add link]',
    },
  ],

  testimonials: [
    {
      id: 't1',
      name: '[Professor / Research Mentor Name]',
      role: '[Designation, Dept. of ECE, IIIT-Delhi / FoT DU]',
      quote:
        '[Add verified mentor or professor endorsement here in src/data/content.js — placeholder retained intentionally to avoid inventing quotes.]',
      context: 'Research & Academic Supervision',
    },
    {
      id: 't2',
      name: '[Internship Supervisor Name]',
      role: '[Mentor, Warship Design Bureau / ISWDP]',
      quote:
        '[Add verified internship supervisor feedback here in src/data/content.js — placeholder retained intentionally.]',
      context: 'Engineering Internship',
    },
    {
      id: 't3',
      name: '[Project / Hackathon Teammate Name]',
      role: '[Co-Author / Collaborator]',
      quote:
        '[Add verified collaborator or hackathon teammate recommendation here in src/data/content.js — placeholder retained intentionally.]',
      context: 'Team Collaboration',
    },
  ],
};

export default content;
