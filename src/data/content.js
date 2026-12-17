/**
 * Single Source of Truth for Tejas Vilas Kondhalkar's Portfolio.
 * Updated to match TejasResume_cs.pdf (CGPA 7.83 / 10, Random Forest, Digital Scent GitHub)
 * and the Three-Pillar positioning (AI/ML, Wireless & Vehicular, Semiconductors).
 * Note: Phone number is intentionally omitted from public web data per user request.
 */

export const content = {
  name: 'Tejas Vilas Kondhalkar',
  shortName: 'Tejas',
  monogram: 'TVK',
  tagline: 'Where Wireless, Silicon and Intelligence Meet.',
  typingLine:
    'B.Tech ECE (AI/ML Minor) · Wireless & VLC-RF Researcher · Semiconductor Device Simulation · ML Engineer',
  typingRoles: [
    'B.Tech ECE (AI/ML Minor) · Wireless & VLC-RF Researcher · Semiconductor Device Simulation · ML Engineer',
    'AI / Machine Learning · PyTorch, XGBoost & Random Forest',
    'Wireless & Vehicular Systems · Hybrid RF-VLC & Post-Quantum V2X',
    'Semiconductors & Device Simulation · Synopsys Sentaurus TCAD',
  ],
  headline: 'AI / Machine Learning · Wireless & Vehicular Communication · Semiconductors & Device Simulation',
  availabilityBadge: 'Open to research & internship opportunities',
  location: 'Delhi, India',
  timezone: 'Asia/Kolkata',
  university: 'Faculty of Technology, University of Delhi',
  degree: 'B.Tech in Electronics & Communication Engineering',
  minor: 'Minor in AI / Machine Learning (AIML)',
  graduationYear: 2027,
  cgpa: '7.83 / 10',
  profileImage: '', // Set e.g. './tejas-photo.webp' when ready; empty shows interactive 3D tilt frame placeholder
  resumeUrl: './TejasResume_cs.pdf',
  contactEmail: 'tejasvilas04@gmail.com',
  bookingUrl: '[Add link]',
  chatApiEndpoint: '',

  highlights: [
    {
      id: 'hl-ieee',
      label: 'IEEE DELCON 2026',
      value: 'Published',
      detail: 'Hybrid VLC-RF Vehicular Platooning Paper',
      pillar: 'Wireless',
      color: 'cyan',
    },
    {
      id: 'hl-meta',
      label: 'Meta PyTorch OpenEnv',
      value: 'Finalist',
      detail: 'Among 31,000+ participants (Scaler)',
      pillar: 'AI-ML',
      color: 'violet',
    },
    {
      id: 'hl-samsung',
      label: 'Samsung Fellow (Grade II)',
      value: 'ISWDP',
      detail: 'IISc Bengaluru & Samsung Semiconductor',
      pillar: 'Semiconductors',
      color: 'amber',
    },
    {
      id: 'hl-navy',
      label: 'Indian Navy WDB',
      value: 'Intern',
      detail: 'Warship Design Bureau (IPMS / PRP / HSR)',
      pillar: 'Wireless',
      color: 'cyan',
    },
    {
      id: 'hl-dsa',
      label: 'Problem Solving',
      value: '200+',
      detail: 'DSA problems solved (LeetCode)',
      pillar: 'AI-ML',
      color: 'violet',
    },
  ],

  pillars: [
    {
      id: 'AI-ML',
      title: 'AI / Machine Learning',
      shortTitle: 'AI / ML',
      accentName: 'violet',
      hex: '#a855f7',
      eyebrow: 'PILLAR 01 // INTELLIGENCE',
      summary:
        'Designing predictive ML, ensemble link-selection, NLP auditing, and deep sensor-encoding pipelines with PyTorch, Scikit-learn, XGBoost, and Random Forest.',
      skills: ['PyTorch', 'Scikit-learn', 'XGBoost', 'Random Forest', 'Ensemble Learning', 'NLP', 'PCA'],
      projectIds: ['smart-v2v-link-selection', 'aadhaarguardian', 'billsentinel-ai', 'ship-fuel-consumption', 'digital-scent-reproduction'],
      experienceIds: ['indian-navy-wdb', 'iiit-delhi-research'],
    },
    {
      id: 'Wireless',
      title: 'Wireless & Vehicular Communication',
      shortTitle: 'Wireless & V2X',
      accentName: 'cyan',
      hex: '#22d3ee',
      eyebrow: 'PILLAR 02 // CONNECTIVITY',
      summary:
        'Researching weather-aware hybrid RF–VLC vehicular platooning, post-quantum-secure V2X optimization, and deterministic PRP/HSR/TSN shipboard communication networks.',
      skills: ['Wireless Communication', 'Signal Processing', 'MATLAB', 'Hybrid VLC-RF', 'PRP / HSR / TSN'],
      projectIds: ['smart-v2v-link-selection'],
      experienceIds: ['indian-navy-wdb', 'iiit-delhi-research'],
    },
    {
      id: 'Semiconductors',
      title: 'Semiconductors & Device Simulation',
      shortTitle: 'Semiconductors',
      accentName: 'amber',
      hex: '#f59e0b',
      eyebrow: 'PILLAR 03 // SILICON PHYSICS',
      summary:
        'Trained in NMOS, PMOS, and CMOS device physics, 2D/3D TCAD process & mixed-mode AC/thermal/RF simulations, and compact model calibration in Synopsys Sentaurus TCAD.',
      skills: ['Synopsys Sentaurus TCAD', 'MATLAB', 'Embedded Systems', 'MOSFET / CMOS Flows', 'Device Calibration'],
      projectIds: ['digital-scent-reproduction', 'smart-v2v-link-selection'],
      experienceIds: ['samsung-iswdp'],
    },
  ],

  bio: {
    story: [
      'As a final-year B.Tech Electronics & Communication Engineering undergraduate (AI/ML Minor) at the Faculty of Technology, University of Delhi, my engineering journey sits squarely at the intersection of Wireless Systems, Silicon Physics, and Machine Learning.',
      'In Summer 2026, I spanned all three domains hands-on: analyzing fault-tolerant shipboard IPMS architectures (PRP, HSR, TSN, VLC, and AI edge upgrades) at the Warship Design Bureau (Indian Navy), researching post-quantum-secure hybrid RF–VLC vehicular networks at IIIT-Delhi, and executing 2D/3D NMOS/PMOS/CMOS mixed-mode simulations as a Samsung Fellow (Grade II) at IISc Bengaluru.',
      'Whether training utility-driven XGBoost/Random Forest link selectors for IEEE DELCON 2026, calibrating TCAD MOSFET models, or building NLP and sensor-ML tools, I focus on rigorous engineering where theory holds up under real physical constraints.',
    ],
    bento: [
      { label: 'University', value: 'Faculty of Technology, DU', sub: 'University of Delhi' },
      { label: 'Degree + Minor', value: 'B.Tech ECE (AI/ML Minor)', sub: 'Expected 2027' },
      { label: 'CGPA', value: '7.83 / 10', sub: '4th Year Undergraduate' },
      { label: 'Location', value: 'Delhi, India', sub: 'Schooling: APS PRTC Bengaluru' },
      { label: 'Interests', value: 'VLC-RF · TCAD · Edge ML', sub: 'Three Equal-Weight Pillars' },
    ],
    currentlyExploring: [
      { slot: 'Wireless', text: '[fill in — e.g. Post-quantum key exchange overhead in hybrid RF–VLC V2X links]' },
      { slot: 'Semiconductors', text: '[fill in — e.g. FinFET / GAAFET Sentaurus TCAD mixed-mode thermal modeling]' },
      { slot: 'AI / ML', text: '[fill in — e.g. Lightweight edge inference & RL policies for dynamic link selection]' },
    ],
  },

  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'tejas-vilas-kondhalkar',
      url: 'https://www.linkedin.com/in/tejas-vilas-kondhalkar-98a9b41b1',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: '@TejasTechluxverse7',
      url: 'https://github.com/TejasTechluxverse7',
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

  publications: [
    {
      id: 'ieee-delcon-2026',
      title: 'Utility-Driven ML-Based Adaptive Link Selection for Weather-Aware Hybrid VLC-RF Vehicular Platooning',
      authors: 'G. Singh, T. V. Kondhalkar, A. S. Yadav, A. Yadav, L. Anand',
      venue: 'IEEE DELCON 2026, BITS Pilani',
      date: 'Nov 2026',
      status: 'Published',
      pillar: 'Wireless',
      abstract:
        '[Add abstract] Dynamic RF, VLC, and link-aggregated switching framework for vehicular platooning under varying weather attenuation, balancing throughput and reliability.',
      doiUrl: '[Add DOI / PDF link]',
      codeUrl: 'https://github.com/TejasTechluxverse7/Smart-v2v-Link-Selection',
    },
    {
      id: 'elsevier-pq-rf-vlc',
      title: 'Joint Communication–Security Optimization for Post-Quantum-Secure Hybrid RF–VLC Vehicular Networks',
      authors: 'IIIT-Delhi, under Prof. Vivek Ashok Bohara (incl. T. V. Kondhalkar)',
      venue: 'Submitted to Vehicular Communications (Elsevier)',
      date: '2026',
      status: 'Under review',
      pillar: 'Wireless',
      abstract:
        '[Add abstract] Joint optimization of post-quantum cryptographic security overhead and hybrid RF–VLC physical communication reliability in vehicular networks.',
      doiUrl: '[Add DOI / PDF link]',
      codeUrl: 'https://github.com/TejasTechluxverse7/post-quantum-secure-rf-vlc-v2x',
    },
  ],

  experience: [
    {
      id: 'indian-navy-wdb',
      role: 'Summer Intern, Integrated Platform Management Systems (IPMS)',
      organization: 'Warship Design Bureau, Indian Navy (Naval Headquarters, MoD)',
      period: 'Jun – Jul 2026',
      pillars: ['Wireless', 'AI-ML'],
      bullets: [
        'Studied IPMS and shipboard automation architectures aboard Indian Naval warships, including Remote Terminal Unit (RTU) design, propulsion control, and distributed control hierarchies.',
        'Analyzed network redundancy with Parallel Redundancy Protocol (PRP) and High-availability Seamless Redundancy (HSR) for mission-critical reliability.',
        'Evaluated Time-Sensitive Networking (TSN), Visible Light Communication (VLC), AI edge computing, and environmental compensation as upgrades for future IPMS platforms.',
      ],
    },
    {
      id: 'iiit-delhi-research',
      role: 'Research Intern, Dept. of ECE',
      organization: 'Indraprastha Institute of Information Technology Delhi (IIIT-Delhi)',
      period: 'Jun – Jul 2026',
      pillars: ['Wireless', 'AI-ML'],
      bullets: [
        'Conducted research on joint communication–security optimization for post-quantum-secure hybrid RF–VLC vehicular networks under Prof. Vivek Ashok Bohara.',
        'Authored a journal manuscript submitted to Vehicular Communications (Elsevier).',
      ],
    },
    {
      id: 'samsung-iswdp',
      role: 'Samsung Fellow (Grade II), ISWDP',
      organization: 'India Semiconductor Workforce Development Program | IISc Bengaluru & Samsung',
      period: 'Jun – Aug 2026',
      pillars: ['Semiconductors'],
      bullets: [
        'Trained in semiconductor device physics, TCAD, and 2D/3D process and device simulation across NMOS, PMOS, and CMOS design flows.',
        'Performed mixed-mode, AC, thermal, and RF device simulations; executed parameter extraction and model calibration in Synopsys Sentaurus TCAD.',
      ],
    },
  ],

  projects: [
    {
      id: 'smart-v2v-link-selection',
      title: 'Smart V2V Link Selection',
      year: '2026',
      subtitle: 'RF / VLC Hybrid Vehicular Communication & Utility Optimization',
      categories: ['Wireless', 'AI-ML', 'Embedded'],
      tags: ['Random Forest', 'XGBoost', 'MATLAB', 'Hybrid RF-VLC', 'Utility Optimization'],
      githubUrl: 'https://github.com/TejasTechluxverse7/Smart-v2v-Link-Selection',
      liveUrl: '[Add link]',
      image: '[Add image]',
      metrics: [
        { label: 'Selection Accuracy', value: '89.46%' },
        { label: 'Utility Improvement', value: '112.1%' },
        { label: 'Modes', value: 'RF / VLC / Aggregated' },
      ],
      beforeAfter: {
        title: 'Link Selection Strategy Comparison',
        beforeLabel: 'Baseline Single-Band Policy',
        beforeSummary: 'Static RF or unadapted selection degrades under weather attenuation or interference.',
        beforeStat: '1.0x Baseline Utility',
        afterLabel: 'ML Utility-Driven RF/VLC/Aggregated',
        afterSummary: 'Random Forest & XGBoost selector adapts dynamically across distance & weather.',
        afterStat: '89.46% Accuracy · +112.1% Utility',
      },
      problem:
        'Vehicular platooning links suffer optical attenuation in rain/fog on VLC bands and congestion on RF channels; static selection reduces utility and reliability.',
      approach:
        'Modeled hybrid RF–VLC vehicular channels in MATLAB and trained Random Forest and XGBoost classifiers driven by utility optimization across RF, VLC, and Link-Aggregated states.',
      stack: ['MATLAB', 'Python', 'Random Forest', 'XGBoost', 'Scikit-learn'],
      results:
        'Reached 89.46% link-selection accuracy and a 112.1% utility improvement over baselines, forming the technical core of the IEEE DELCON 2026 publication.',
      learnings:
        'Jointly encoding weather attenuation penalties and handoff utility avoids rapid link oscillation in dynamic platoon geometries.',
    },
    {
      id: 'aadhaarguardian',
      title: 'AadhaarGuardian',
      year: '2026',
      subtitle: 'Predictive Digital Identity Infrastructure Disruption Detection',
      categories: ['AI-ML'],
      tags: ['Predictive Analytics', 'Python', 'Scikit-learn', 'Anomaly Detection'],
      githubUrl: '[Add link]',
      liveUrl: '[Add link]',
      image: '[Add image]',
      metrics: [
        { label: 'Disruption Detection', value: '85% Accuracy' },
        { label: 'Focus', value: 'Identity Infrastructure' },
        { label: 'Year', value: '2026' },
      ],
      problem:
        'Digital identity authentication ecosystems require early anomaly prediction before localized telemetry degradation escalates into wider service disruption.',
      approach:
        'Built a predictive analytics pipeline engineered around failure-precursor patterns to forecast digital identity infrastructure disruptions ahead of outages.',
      stack: ['Python', 'Scikit-learn', 'Predictive Analytics', 'SQL'],
      results: 'Achieved 85% accuracy in forecasting digital identity infrastructure disruptions.',
      learnings:
        'Temporal rolling features and calibrated thresholds reduce false alarms while maintaining high disruption recall.',
    },
    {
      id: 'billsentinel-ai',
      title: 'BillSentinel AI',
      year: '2025',
      subtitle: 'Medical Bill Error Detection & NLP Code Extraction',
      categories: ['AI-ML'],
      tags: ['NLP', 'Python', 'Medical Coding', 'Flask', 'Anomaly Detection'],
      githubUrl: 'https://github.com/TejasTechluxverse7/billsentinel-ai',
      liveUrl: '[Add link]',
      image: '[Add image]',
      metrics: [
        { label: 'Engine', value: 'NLP Medical Extraction' },
        { label: 'Flags', value: 'Duplicates & Mismatches' },
        { label: 'Year', value: '2025' },
      ],
      problem:
        'Itemized hospital invoices often contain duplicate charges and inconsistent medical billing codes that are opaque to patients and auditors.',
      approach:
        'Implemented NLP-based medical code extraction paired with consistency checks to flag duplicate line items and surface structured correction recommendations.',
      stack: ['Python', 'NLP', 'Scikit-learn', 'Flask', 'HTML/CSS/JS'],
      results:
        'Delivered automated flagging of duplicate hospital charges and billing discrepancies with explainable correction guidance.',
      learnings:
        'Pairing deterministic billing rules with NLP entity normalization improves precision across messy clinical descriptions.',
    },
    {
      id: 'ship-fuel-consumption',
      title: 'Ship Fuel Consumption Prediction',
      year: '2024',
      subtitle: 'Maritime Ensemble ML for Fuel Burn & CO₂ Emissions',
      categories: ['AI-ML'],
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
        'Maritime routing and decarbonization depend on accurately predicting vessel fuel burn and CO₂ emissions across operating conditions.',
      approach:
        'Developed and evaluated ensemble ML regression models combining propulsion, speed, and operational parameters.',
      stack: ['Python', 'Ensemble Learning', 'Scikit-learn', 'Jupyter'],
      results: 'Improved prediction accuracy by 15% for both ship fuel consumption and CO₂ emissions.',
      learnings:
        'Tree-based ensemble modeling captures non-linear hydrodynamic propulsion curves better than single linear baselines.',
    },
    {
      id: 'digital-scent-reproduction',
      title: 'Digital Scent Reproduction System',
      year: '2024',
      subtitle: 'Gas Sensor Array + PCA + Deep Learning Olfactory Digitization',
      categories: ['AI-ML', 'Semiconductors', 'Embedded'],
      tags: ['Gas Sensors', 'PCA', 'Deep Learning', 'Python', 'Hardware+ML'],
      githubUrl: 'https://github.com/TejasTechluxverse7/PERFUME_Digital-Scent-Reproduction-System',
      liveUrl: '[Add link]',
      image: '[Add image]',
      metrics: [
        { label: 'Architecture', value: 'Sensors + PCA + DL' },
        { label: 'Domain', value: 'Embedded + ML' },
        { label: 'Year', value: '2024' },
      ],
      problem:
        'Real-world chemical scent signatures from multi-gas sensor arrays are noisy, overlapping, and lack straightforward digital reproduction pipelines.',
      approach:
        'Captured analog sensor responses, applied Principal Component Analysis (PCA) for orthogonal feature compression, and trained a deep learning model to map digital scent representations for reproduction.',
      stack: ['Gas Sensors', 'Python', 'PCA', 'Deep Learning', 'Signal Processing'],
      results:
        'Built an end-to-end hardware-assisted ML workflow digitizing real-world scent signatures for controlled reproduction.',
      learnings:
        'PCA dimensionality reduction stabilizes downstream neural training on correlated multi-sensor drift patterns.',
    },
  ],

  skillGroups: [
    {
      id: 'ml',
      title: 'Machine Learning',
      pillar: 'AI-ML',
      color: 'violet',
      items: [
        { name: 'PyTorch', level: 88, filter: 'AI-ML', note: 'Deep learning & OpenEnv Hackathon' },
        { name: 'Scikit-learn', level: 90, filter: 'AI-ML', note: 'Classification, regression & pipelines' },
        { name: 'XGBoost', level: 88, filter: 'AI-ML', note: 'V2V adaptive link selection' },
        { name: 'Random Forest', level: 89, filter: 'AI-ML', note: '89.46% accuracy hybrid link selector' },
        { name: 'Ensemble Learning', level: 88, filter: 'AI-ML', note: '+15% ship fuel prediction accuracy' },
        { name: 'NLP', level: 82, filter: 'AI-ML', note: 'Medical code extraction (BillSentinel)' },
        { name: 'PCA', level: 84, filter: 'AI-ML', note: 'Gas-sensor scent dimensionality reduction' },
      ],
    },
    {
      id: 'semiconductors',
      title: 'Semiconductor & EDA',
      pillar: 'Semiconductors',
      color: 'amber',
      items: [
        { name: 'Synopsys Sentaurus TCAD', level: 85, filter: 'Semiconductors', note: '2D/3D NMOS/PMOS/CMOS & mixed-mode AC/RF/thermal' },
        { name: 'MATLAB', level: 88, filter: 'Semiconductors', note: 'Device modeling, DSP & channel simulation' },
      ],
    },
    {
      id: 'wireless',
      title: 'Wireless & Core Areas',
      pillar: 'Wireless',
      color: 'cyan',
      items: [
        { name: 'Wireless Communication', level: 90, filter: 'Wireless', note: 'Hybrid VLC-RF, V2X & post-quantum links' },
        { name: 'Signal Processing', level: 85, filter: 'Wireless', note: 'SNR analysis, modulation & filtering' },
        { name: 'Embedded Systems', level: 84, filter: 'Embedded', note: 'IPMS RTU, PRP/HSR, TSN & sensors' },
        { name: 'Predictive Analytics', level: 87, filter: 'AI-ML', note: 'Disruption & emissions forecasting' },
      ],
    },
    {
      id: 'languages',
      title: 'Languages',
      pillar: 'AI-ML',
      color: 'violet',
      items: [
        { name: 'Python', level: 92, filter: 'AI-ML', note: 'ML, NLP, Flask & simulation pipelines' },
        { name: 'C++', level: 86, filter: 'AI-ML', note: '200+ DSA problems & core algorithms' },
        { name: 'C', level: 84, filter: 'Embedded', note: 'Embedded & low-level systems' },
        { name: 'MATLAB', level: 88, filter: 'Wireless', note: 'RF/VLC channel & signal modeling' },
        { name: 'SQL', level: 80, filter: 'AI-ML', note: 'Relational DBMS & structured analytics' },
      ],
    },
    {
      id: 'web',
      title: 'Web & Tools',
      pillar: 'AI-ML',
      color: 'cyan',
      items: [
        { name: 'HTML / CSS / JS', level: 85, filter: 'All', note: 'Interactive web interfaces & Canvas/WebGL' },
        { name: 'Flask', level: 82, filter: 'AI-ML', note: 'Lightweight ML inference backends' },
        { name: 'Git', level: 86, filter: 'All', note: 'Version control & collaborative workflows' },
        { name: 'VS Code / Jupyter / Colab', level: 90, filter: 'AI-ML', note: 'IDE & GPU experimentation stack' },
      ],
    },
  ],

  coursework: [
    'Data Structures & Algorithms (DSA)',
    'Object-Oriented Programming (OOP)',
    'Database Management Systems (DBMS)',
    'Wireless Communication',
    'Embedded Systems',
    'Digital Signal Processing (DSP)',
    'Artificial Intelligence',
    'Data Analytics',
  ],

  achievementsAndCerts: [
    {
      title: 'Finalist, Meta PyTorch OpenEnv Hackathon',
      subtitle: 'Scaler School of Technology · Selected among 31,000+ participants',
      badge: 'Finalist / 31k+',
      pillar: 'AI-ML',
      kind: 'Achievement',
      url: '[Add link]',
    },
    {
      title: 'SOF National Science Olympiad 2021–22',
      subtitle: 'International Rank 121 · Zonal Rank 17 · School Rank 1 · Medal of Distinction',
      badge: 'Intl Rank 121',
      pillar: 'Semiconductors',
      kind: 'Achievement',
      url: '[Add link]',
    },
    {
      title: 'SOF International Mathematics Olympiad',
      subtitle: 'International Rank 1748',
      badge: 'Intl Rank 1748',
      pillar: 'AI-ML',
      kind: 'Achievement',
      url: '[Add link]',
    },
    {
      title: 'Samsung Fellowship (Grade II), ISWDP',
      subtitle: 'IISc Bengaluru & Samsung Semiconductor',
      badge: 'Fellowship',
      pillar: 'Semiconductors',
      kind: 'Certification',
      url: '[Add link]',
    },
    {
      title: 'Certificate of Authorship, IEEE DELCON 2026',
      subtitle: 'BITS Pilani · Nov 2026 Published Paper',
      badge: 'IEEE Author',
      pillar: 'Wireless',
      kind: 'Certification',
      url: '[Add link]',
    },
    {
      title: 'Internship Certificates — WDB Indian Navy & IIIT-Delhi',
      subtitle: 'Warship Design Bureau (MoD) & Dept. of ECE, IIIT-Delhi',
      badge: 'Internships',
      pillar: 'Wireless',
      kind: 'Certification',
      url: '[Add link]',
    },
    {
      title: '200+ DSA Problems Solved',
      subtitle: 'Consistent algorithmic problem solving across data structures & graphs',
      badge: 'LeetCode 200+',
      pillar: 'AI-ML',
      kind: 'Coding',
      url: 'https://leetcode.com/u/IfggM8K0hl/',
    },
  ],

  githubActivity: {
    username: 'TejasTechluxverse7',
    profileUrl: 'https://github.com/TejasTechluxverse7',
    note: 'Live profile metadata fetched from GitHub public API when available, paired with pinned repositories and a representative stack chart.',
    pinnedRepos: [
      {
        name: 'Smart-v2v-Link-Selection',
        description: 'ML-driven RF/VLC/Link-Aggregated selection with utility optimization (89.46% accuracy, +112.1% utility).',
        language: 'Python / MATLAB',
        url: 'https://github.com/TejasTechluxverse7/Smart-v2v-Link-Selection',
      },
      {
        name: 'post-quantum-secure-rf-vlc-v2x',
        description: 'Post-quantum-secure hybrid RF–VLC V2X framework (Kyber768, Dilithium3, ML link selection, platooning).',
        language: 'Python',
        url: 'https://github.com/TejasTechluxverse7/post-quantum-secure-rf-vlc-v2x',
      },
      {
        name: 'billsentinel-ai',
        description: 'AI medical bill audit flagging duplicate charges & code mismatches via NLP extraction.',
        language: 'Python / NLP',
        url: 'https://github.com/TejasTechluxverse7/billsentinel-ai',
      },
      {
        name: 'PERFUME_Digital-Scent-Reproduction-System',
        description: 'Gas sensor + PCA + deep learning pipeline digitizing and reproducing real-world scents.',
        language: 'Python / Hardware+ML',
        url: 'https://github.com/TejasTechluxverse7/PERFUME_Digital-Scent-Reproduction-System',
      },
      {
        name: 'ship-fuel-consumption-prediction',
        description: 'Ensemble ML models predicting maritime fuel burn and CO₂ emissions (+15% accuracy).',
        language: 'Python / Scikit-learn',
        url: 'https://github.com/TejasTechluxverse7/ship-fuel-consumption-prediction',
      },
    ],
    languageBreakdown: [
      { name: 'Python', pct: 46, color: '#a855f7' },
      { name: 'MATLAB', pct: 20, color: '#22d3ee' },
      { name: 'C / C++', pct: 18, color: '#f59e0b' },
      { name: 'JavaScript / Web', pct: 10, color: '#38bdf8' },
      { name: 'SQL', pct: 6, color: '#84cc16' },
    ],
  },

  education: [
    {
      id: 'fot-du',
      degree: 'B.Tech, Electronics & Communication Engineering (Minor in AIML)',
      institution: 'Faculty of Technology, University of Delhi',
      year: 'Expected 2027',
      score: 'CGPA: 7.83 / 10',
      location: 'Delhi, India',
      highlights: [
        '4th Year Undergraduate bridging Wireless Systems, Semiconductor TCAD, and AI/ML.',
        'Co-authored IEEE DELCON 2026 paper and submitted journal manuscript to Vehicular Communications (Elsevier).',
      ],
    },
    {
      id: 'aps-12',
      degree: 'Class XII (CBSE)',
      institution: 'Army Public School, PRTC Bengaluru',
      year: '2022',
      score: 'CBSE Board',
      location: 'Bengaluru, India',
      highlights: [
        'SOF National Science Olympiad 2021–22: International Rank 121, Zonal Rank 17, School Rank 1 (Medal of Distinction).',
      ],
    },
    {
      id: 'aps-10',
      degree: 'Class X (CBSE)',
      institution: 'Army Public School, PRTC Bengaluru',
      year: '2020',
      score: 'CBSE Board',
      location: 'Bengaluru, India',
      highlights: [
        'Strong foundational mathematics and science track leading into SOF Olympiad distinctions.',
      ],
    },
  ],
};

export default content;
