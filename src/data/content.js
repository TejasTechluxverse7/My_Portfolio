/**
 * Single Source of Truth for Tejas Vilas Kondhalkar's Portfolio.
 * Includes all verified GitHub engineering projects, certificates, publications,
 * and Three-Pillar positioning (AI/ML, Wireless & Vehicular, Semiconductors).
 * Note: Phone number and CGPA are intentionally omitted from public web display.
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
    'Wireless & Vehicular Systems · Hybrid RF-VLC, LiFi/WiFi & Post-Quantum V2X',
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
  profileImage: '', // Set e.g. './tejas-photo.webp' when ready; empty shows interactive 3D tilt frame placeholder
  resumeUrl: './TejasResume_cs.pdf',
  contactEmail: 'tejasvilas04@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/tejas-vilas-kondhalkar-98a9b41b1',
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
        'Designing predictive ML, computer vision, counterfactual signal disentanglement, NLP auditing, and ensemble decision systems with PyTorch, Scikit-learn, XGBoost, and Random Forest.',
      skills: ['PyTorch', 'Scikit-learn', 'XGBoost', 'Random Forest', 'Ensemble Learning', 'NLP', 'PCA'],
      projectIds: [
        'smart-v2v-link-selection',
        'post-quantum-rf-vlc-v2x',
        'qliwi',
        'syntra-stress',
        'aegisroad-ai',
        'digital-scent-reproduction',
        'billsentinel-ai',
        'aadhaarguardian',
        'ship-fuel-consumption',
      ],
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
        'Researching weather-aware hybrid RF–VLC vehicular platooning, post-quantum-secure V2X optimization, indoor LiFi/WiFi association, and deterministic PRP/HSR/TSN networks.',
      skills: ['Wireless Communication', 'Signal Processing', 'MATLAB', 'Hybrid VLC-RF', 'PRP / HSR / TSN'],
      projectIds: ['smart-v2v-link-selection', 'post-quantum-rf-vlc-v2x', 'qliwi'],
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
      skills: ['Synopsys Sentaurus TCAD', 'MATLAB', 'NMOS / PMOS / CMOS Flows', 'Mixed-Mode / AC / RF', 'Device Calibration'],
      projectIds: ['digital-scent-reproduction', 'smart-v2v-link-selection'],
      experienceIds: ['samsung-iswdp'],
    },
  ],

  bio: {
    story: [
      'As a final-year B.Tech Electronics & Communication Engineering undergraduate (AI/ML Minor) at the Faculty of Technology, University of Delhi, my engineering work bridges Wireless Systems, Semiconductor Physics, and Machine Learning.',
      'In Summer 2026, I worked across all three domains: analyzing fault-tolerant shipboard IPMS architectures (PRP, HSR, TSN, VLC, and AI edge upgrades) at the Warship Design Bureau (Indian Navy), researching post-quantum-secure hybrid RF–VLC vehicular networks at IIIT-Delhi, and executing 2D/3D NMOS/PMOS/CMOS mixed-mode simulations as a Samsung Fellow (Grade II) at IISc Bengaluru.',
      'From IEEE DELCON 2026 adaptive link selection and hybrid classical-quantum LiFi/WiFi optimization (QLIWI) to counterfactual wearable stress disentanglement (SYNTRA) and YOLOv8 road-safety vision (AegisRoad AI), I build systems tested against real-world constraints.',
    ],
    bento: [
      { label: 'University', value: 'Faculty of Technology, DU', sub: 'University of Delhi' },
      { label: 'Degree + Minor', value: 'B.Tech ECE (AI/ML Minor)', sub: 'Expected 2027' },
      { label: 'Academic Track', value: '4th Year Undergraduate', sub: 'ECE + AIML Minor' },
      { label: 'Location', value: 'Delhi, India', sub: 'Schooling: APS PRTC Bengaluru' },
      { label: 'Core Focus', value: 'VLC-RF · TCAD · Edge ML', sub: 'Three Equal-Weight Pillars' },
    ],
    currentlyExploring: [
      { slot: 'Wireless', text: '[fill in — e.g. Post-quantum key exchange overhead in hybrid RF–VLC V2X links]' },
      { slot: 'Semiconductors', text: '[fill in — e.g. FinFET / GAAFET Sentaurus TCAD mixed-mode thermal modeling]' },
      { slot: 'AI / ML', text: '[fill in — e.g. Counterfactual physiological signal disentanglement & edge inference]' },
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
      subtitle: 'AI-powered V2V hybrid RF/VLC link selector using utility optimization and weather-aware channel modeling.',
      categories: ['Wireless', 'AI-ML'],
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
      id: 'post-quantum-rf-vlc-v2x',
      title: 'Post-Quantum Secure RF–VLC V2X',
      year: '2026',
      subtitle: 'Joint communication–security optimization framework with Kyber768 (ML-KEM) and Dilithium3 (ML-DSA) for V2X networks.',
      categories: ['Wireless', 'AI-ML'],
      tags: ['Kyber768', 'Dilithium3', 'NIST PQC', 'RF-VLC', 'V2X'],
      githubUrl: 'https://github.com/TejasTechluxverse7/post-quantum-secure-rf-vlc-v2x',
      liveUrl: '[Add link]',
      image: '[Add image]',
      metrics: [
        { label: 'PQC Primitives', value: 'ML-KEM-768 & ML-DSA-65' },
        { label: 'Dataset', value: '10,252 Snapshots' },
        { label: 'Research', value: 'IIIT-Delhi / Elsevier' },
      ],
      problem:
        'Post-quantum cryptographic primitives introduce larger keys, signatures, and latency overheads that impact ultra-reliable vehicular V2X links.',
      approach:
        'Built an end-to-end simulation and benchmarking framework integrating ML-KEM-768 (Kyber) and ML-DSA-65 (Dilithium) across hybrid RF–VLC vehicular platooning with ML link selection.',
      stack: ['Python', 'NIST PQC', 'Hybrid RF-VLC', 'Machine Learning'],
      results:
        'Generated a 10,252-snapshot evaluation dataset and benchmarked five cryptographic suites under joint communication–security optimization.',
      learnings:
        'Co-designing physical channel link switching alongside post-quantum payload overhead keeps V2X latency bounded.',
    },
    {
      id: 'qliwi',
      title: 'QLIWI: LiFi / WiFi Optimization',
      year: '2026',
      subtitle: 'Hybrid classical–quantum optimization for mobility-aware, blockage-predictive indoor Li-Fi (VLC) + Wi-Fi networks.',
      categories: ['Wireless', 'AI-ML'],
      tags: ['PyTorch LSTM', 'QUBO / QAOA', 'CVXPY', 'LiFi-WiFi', 'RL'],
      githubUrl: 'https://github.com/TejasTechluxverse7/QLIWI',
      liveUrl: '[Add link]',
      image: '[Add image]',
      metrics: [
        { label: 'Forecasting', value: 'Causal PyTorch LSTM' },
        { label: 'Solvers', value: 'ILP / SA / QAOA / RL' },
        { label: 'Refinement', value: 'CVXPY Convex Opt' },
      ],
      problem:
        'Indoor hybrid Li-Fi (VLC) + Wi-Fi networks experience frequent optical line-of-sight blockages and ping-pong handovers under user mobility.',
      approach:
        'Designed a modular Python benchmark combining 3D optical/RF channel modeling, causal PyTorch LSTM blockage prediction, constrained QUBO/QAOA user-AP association, and CVXPY proportional-fair refinement.',
      stack: ['Python', 'PyTorch', 'Qiskit Aer', 'OR-Tools', 'CVXPY'],
      results:
        'Delivered a reproducible benchmark comparing ILP, Simulated Annealing, GA, PSO, RL (PPO/DQN), and noisy QAOA against RSS/SINR baselines.',
      learnings:
        'Predictive blockage forecasting combined with convex airtime refinement eliminates reactive handover spikes.',
    },
    {
      id: 'syntra-stress',
      title: 'SYNTRA (Stress Disentanglement)',
      year: '2026',
      subtitle: 'Counterfactual biomedical signal disentanglement separating psychological stress from physical exertion in wearables.',
      categories: ['AI-ML'],
      tags: ['Biomedical Signals', 'Counterfactual ML', 'PyTorch', 'LOSO Validation'],
      githubUrl: 'https://github.com/TejasTechluxverse7/STRESS',
      liveUrl: '[Add link]',
      image: '[Add image]',
      metrics: [
        { label: 'Modalities', value: 'BVP, EDA, TEMP, ACC' },
        { label: 'Audit Protocol', value: '26-Subject LOSO' },
        { label: 'Focus', value: 'Wearable Physiology' },
      ],
      problem:
        'Consumer wearables often confuse physical exertion with psychological stress because both trigger sympathetic arousal in heart rate and electrodermal activity.',
      approach:
        'Built an identifiability-aware counterfactual representation learning pipeline over Empatica E4 wearable signals (BVP, EDA, TEMP, ACC) audited under 26-subject Leave-One-Subject-Out (LOSO) cross-validation.',
      stack: ['Python', 'PyTorch', 'Signal Processing', 'Representation Learning'],
      results:
        'Separated stress-specific physiological signatures from exertion artifacts under strict cross-subject evaluation.',
      learnings:
        'Leave-One-Subject-Out evaluation exposes subject-leakage shortcuts that standard random splits overlook.',
    },
    {
      id: 'aegisroad-ai',
      title: 'AegisRoad AI (SafeRoad)',
      year: '2026',
      subtitle: 'Edge-based YOLOv8 + ByteTrack smart city CCTV accident detection and temporal alerting pipeline.',
      categories: ['AI-ML'],
      tags: ['YOLOv8', 'ByteTrack', 'Computer Vision', 'Edge AI'],
      githubUrl: 'https://github.com/TejasTechluxverse7/Saferoad_Ai',
      liveUrl: '[Add link]',
      image: '[Add image]',
      metrics: [
        { label: 'Detector', value: 'Custom YOLOv8' },
        { label: 'Tracker', value: 'ByteTrack Multi-Object' },
        { label: 'Filter', value: 'Temporal Verification' },
      ],
      problem:
        'Real-time CCTV traffic monitoring suffers from single-frame false alarms and tracking loss during dense traffic occlusions.',
      approach:
        'Integrated custom YOLOv8 detection with ByteTrack vehicle tracking and a rule-based multi-frame temporal verification module to trigger verified incident alerts.',
      stack: ['Python', 'YOLOv8', 'ByteTrack', 'Computer Vision'],
      results:
        'Built a modular edge-ready road safety and accident alerting pipeline minimizing flickering false positives.',
      learnings:
        'Temporal consistency windows over persistent track IDs dramatically reduce spurious collision alerts.',
    },
    {
      id: 'digital-scent-reproduction',
      title: 'Digital Scent Reproduction System',
      year: '2024',
      subtitle: 'Tele-olfaction system combining VOC gas sensing, PCA, PyTorch regression, and 25-cartridge serial control.',
      categories: ['AI-ML', 'Semiconductors'],
      tags: ['VOC Gas Sensors', 'PCA', 'PyTorch', 'CRC-16 Serial'],
      githubUrl: 'https://github.com/TejasTechluxverse7/PERFUME_Digital-Scent-Reproduction-System',
      liveUrl: '[Add link]',
      image: '[Add image]',
      metrics: [
        { label: 'Pipeline', value: 'VOC + PCA + PyTorch' },
        { label: 'Actuator', value: '25-Cartridge Gantry' },
        { label: 'Protocol', value: 'CRC-16 Serial' },
      ],
      problem:
        'Multi-gas sensor arrays produce noisy, correlated analog signatures without a standardized digital encoding and actuation pipeline for scent synthesis.',
      approach:
        'Combined electronic-nose VOC sensing with PCA compression, PyTorch deep regression models, synthetic olfactory data generation, and a CRC-16 framed serial controller for a 3-axis motorized syringe gantry.',
      stack: ['Gas Sensors', 'Python', 'PyTorch', 'PCA', 'Signal Processing'],
      results:
        'Delivered an end-to-end tele-olfaction pipeline bridging hardware VOC sensing, deep learning decoding, and gantry actuation.',
      learnings:
        'PCA whitening before neural regression improves stability across correlated chemical sensor responses.',
    },
    {
      id: 'billsentinel-ai',
      title: 'BillSentinel AI',
      year: '2025',
      subtitle: 'Medical billing error detection using OCR, rule engine, IsolationForest, and RandomForestClassifier.',
      categories: ['AI-ML'],
      tags: ['NLP', 'Random Forest', 'IsolationForest', 'OCR', 'Python'],
      githubUrl: 'https://github.com/TejasTechluxverse7/billsentinel-ai',
      liveUrl: '[Add link]',
      image: '[Add image]',
      metrics: [
        { label: 'Models', value: 'IsolationForest + RF' },
        { label: 'Parser', value: 'Tesseract OCR + NLP' },
        { label: 'Output', value: 'Bill Health Score' },
      ],
      problem:
        'Hospital invoices frequently hide duplicate charges, post-discharge billing, and category overpricing in dense itemized line entries.',
      approach:
        'Paired pytesseract PDF/image OCR parsing with a deterministic billing rule engine, IsolationForest anomaly scoring, and RandomForestClassifier classification.',
      stack: ['Python', 'NLP', 'Random Forest', 'Scikit-learn', 'Flask'],
      results:
        'Automated duplicate and inconsistency flagging with Bill Health risk scores and correction recommendations.',
      learnings:
        'Combining domain billing rules with unsupervised anomaly scores catches both known code errors and novel outliers.',
    },
    {
      id: 'aadhaarguardian',
      title: 'AadhaarGuardian',
      year: '2026',
      subtitle: 'Predictive analytics system forecasting digital identity infrastructure disruptions with 85% accuracy.',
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
        'Large-scale digital identity authentication infrastructure requires early anomaly prediction before service degradation cascades.',
      approach:
        'Built a predictive analytics pipeline engineered around failure-precursor telemetry to flag disruptions proactively.',
      stack: ['Python', 'Scikit-learn', 'Predictive Analytics', 'SQL'],
      results: 'Achieved 85% accuracy in disruption detection across evaluated identity infrastructure scenarios.',
      learnings:
        'Windowed variance features and calibrated thresholds improve precision on rare infrastructure disruptions.',
    },
    {
      id: 'ship-fuel-consumption',
      title: 'Ship Fuel Consumption Prediction',
      year: '2024',
      subtitle: 'Ensemble ML and mathematical models predicting maritime fuel consumption and CO₂ emissions (+15% accuracy).',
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
        'Maritime voyage planning and emissions reduction depend on accurate fuel-burn and CO₂ forecasting across operational speeds.',
      approach:
        'Trained ensemble ML regressors alongside mathematical hydrodynamic models over vessel propulsion and voyage parameters.',
      stack: ['Python', 'Ensemble Learning', 'Scikit-learn', 'Jupyter'],
      results: 'Improved prediction accuracy by 15% for ship fuel consumption and CO₂ emissions.',
      learnings:
        'Combining tree ensembles with domain propulsion features captures non-linear drag effects.',
    },
    {
      id: 'damage-claim-orchestrate',
      title: 'Damage Claim Verification Pipeline',
      year: '2026',
      subtitle: 'HackerRank Orchestrate pipeline verifying noisy multilingual damage claims via deterministic Evidence Graphs.',
      categories: ['AI-ML'],
      tags: ['NLP', 'Multimodal', 'Evidence Graph', 'Python'],
      githubUrl: 'https://github.com/TejasTechluxverse7/hackerrank-orchestrate-june26',
      liveUrl: '[Add link]',
      image: '[Add image]',
      metrics: [
        { label: 'Challenge', value: 'HackerRank Orchestrate' },
        { label: 'Architecture', value: 'Evidence Graph' },
        { label: 'Decisions', value: 'Accept / Reject / Review' },
      ],
      problem:
        'Insurance claim operations must parse noisy multilingual (e.g. Hinglish) customer narratives and verify them against visual evidence requirements.',
      approach:
        'Built an automated multi-modal pipeline extracting canonical evidence intents from transcripts and adjudicating against user history via a deterministic Evidence Graph.',
      stack: ['Python', 'NLP', 'Evidence Graph', 'Multi-modal AI'],
      results:
        'Produced structured, auditable claim adjudication (Accept, Reject, Manual Review) from noisy claim inputs.',
      learnings:
        'Canonical intent schemas keep downstream deterministic adjudication transparent and testable.',
    },
    {
      id: 'support-triage-agent',
      title: 'Support Triage Agent',
      year: '2026',
      subtitle: 'Deterministic multi-domain ticket triage agent strictly grounded in local document retrieval.',
      categories: ['AI-ML'],
      tags: ['Local RAG', 'NLP', 'Deterministic Triage', 'Python'],
      githubUrl: 'https://github.com/TejasTechluxverse7/support-triage-agent',
      liveUrl: '[Add link]',
      image: '[Add image]',
      metrics: [
        { label: 'Retrieval', value: 'Local Corpus Only' },
        { label: 'Safety', value: 'Zero-Hallucination Policy' },
        { label: 'Routing', value: 'High-Risk Escalation' },
      ],
      problem:
        'Customer triage agents risk hallucinated advice or missed escalations on sensitive issues like fraud, billing, or account compromise.',
      approach:
        'Implemented multi-layered keyword/intent classification paired with strictly local document retrieval and deterministic high-risk escalation rules.',
      stack: ['Python', 'Local Retrieval', 'Classification', 'NLP'],
      results:
        'Delivered compliant, deterministic ticket classification and safe escalation across support domains.',
      learnings:
        'Constraining generation strictly to verified local corpus snippets eliminates policy drift.',
    },
    {
      id: 'society-hub',
      title: 'SocietyHub',
      year: '2026',
      subtitle: 'AI-powered smart residential society management platform automating complaints and digital workflows.',
      categories: ['AI-ML'],
      tags: ['JavaScript', 'Full-Stack', 'Automation'],
      githubUrl: 'https://github.com/TejasTechluxverse7/SocietyHub',
      liveUrl: '[Add link]',
      image: '[Add image]',
      metrics: [
        { label: 'Domain', value: 'Smart Society SaaS' },
        { label: 'Stack', value: 'JavaScript Full-Stack' },
        { label: 'Focus', value: 'Workflow Digitization' },
      ],
      problem:
        'Residential communities often rely on fragmented manual registers and unstructured messaging threads for complaints and operations.',
      approach:
        'Built a centralized digital management platform automating resident requests, complaint routing, and society administration.',
      stack: ['JavaScript', 'HTML', 'CSS', 'Web Platform'],
      results: 'Replaced manual register workflows with a unified digital management portal.',
      learnings:
        'Clear status workflows and role separation simplify daily administration across large residential groups.',
    },
  ],

  skillGroups: [
    {
      id: 'ml',
      title: 'Machine Learning',
      pillar: 'AI-ML',
      color: 'violet',
      items: [
        { name: 'PyTorch', level: 88, filter: 'AI-ML', note: 'Deep learning, LSTM & OpenEnv Hackathon' },
        { name: 'Scikit-learn', level: 90, filter: 'AI-ML', note: 'Classification, regression & anomaly pipelines' },
        { name: 'XGBoost', level: 88, filter: 'AI-ML', note: 'V2V adaptive link selection' },
        { name: 'Random Forest', level: 89, filter: 'AI-ML', note: '89.46% accuracy hybrid link selector' },
        { name: 'Ensemble Learning', level: 88, filter: 'AI-ML', note: '+15% ship fuel prediction accuracy' },
        { name: 'NLP', level: 82, filter: 'AI-ML', note: 'Medical code extraction & triage pipelines' },
        { name: 'PCA', level: 84, filter: 'AI-ML', note: 'VOC gas-sensor dimensionality reduction' },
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
        { name: 'Wireless Communication', level: 90, filter: 'Wireless', note: 'Hybrid VLC-RF, LiFi/WiFi & post-quantum V2X' },
        { name: 'Signal Processing', level: 85, filter: 'Wireless', note: 'SNR analysis, modulation & biomedical BVP/EDA' },
        { name: 'Predictive Analytics', level: 87, filter: 'AI-ML', note: 'Disruption, safety & emissions forecasting' },
      ],
    },
    {
      id: 'languages',
      title: 'Languages',
      pillar: 'AI-ML',
      color: 'violet',
      items: [
        { name: 'Python', level: 92, filter: 'AI-ML', note: 'ML, NLP, computer vision & simulation' },
        { name: 'C++', level: 86, filter: 'AI-ML', note: '200+ DSA problems & core algorithms' },
        { name: 'C', level: 84, filter: 'Wireless', note: 'Systems programming & algorithmic fundamentals' },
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
        { name: 'HTML / CSS / JS', level: 85, filter: 'All', note: 'Interactive web UIs, Three.js & Canvas' },
        { name: 'Flask', level: 82, filter: 'AI-ML', note: 'Lightweight ML inference backends' },
        { name: 'Git', level: 86, filter: 'All', note: 'Version control across 15+ GitHub repos' },
        { name: 'VS Code / Jupyter / Colab', level: 90, filter: 'AI-ML', note: 'IDE & GPU experimentation stack' },
      ],
    },
  ],

  coursework: [
    'Data Structures & Algorithms (DSA)',
    'Object-Oriented Programming (OOP)',
    'Database Management Systems (DBMS)',
    'Wireless Communication',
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
      url: 'https://www.linkedin.com/in/tejas-vilas-kondhalkar-98a9b41b1',
    },
    {
      title: 'Samsung Fellowship (Grade II), ISWDP',
      subtitle: 'India Semiconductor Workforce Development Program · IISc Bengaluru & Samsung Semiconductor',
      badge: 'Fellowship',
      pillar: 'Semiconductors',
      kind: 'Certification',
      url: 'https://www.linkedin.com/in/tejas-vilas-kondhalkar-98a9b41b1',
    },
    {
      title: 'Certificate of Authorship, IEEE DELCON 2026',
      subtitle: 'BITS Pilani · Nov 2026 Published Paper (Hybrid VLC-RF Vehicular Platooning)',
      badge: 'IEEE Author',
      pillar: 'Wireless',
      kind: 'Certification',
      url: 'https://www.linkedin.com/in/tejas-vilas-kondhalkar-98a9b41b1',
    },
    {
      title: 'Internship Certificate — Warship Design Bureau (Indian Navy)',
      subtitle: 'Integrated Platform Management Systems (IPMS), Naval Headquarters, MoD',
      badge: 'Defence Intern',
      pillar: 'Wireless',
      kind: 'Certification',
      url: 'https://www.linkedin.com/in/tejas-vilas-kondhalkar-98a9b41b1',
    },
    {
      title: 'Research Internship Certificate — Dept. of ECE, IIIT-Delhi',
      subtitle: 'Post-Quantum-Secure Hybrid RF–VLC Vehicular Networks under Prof. Vivek Ashok Bohara',
      badge: 'Research Intern',
      pillar: 'Wireless',
      kind: 'Certification',
      url: 'https://www.linkedin.com/in/tejas-vilas-kondhalkar-98a9b41b1',
    },
    {
      title: 'SkillCraft Technology Web Development Internship',
      subtitle: 'Completed Web Development Projects (SCT_WD_1–4: Navigation, Stopwatch, Calculator, Tic-Tac-Toe, To-Do)',
      badge: 'Web Internship',
      pillar: 'AI-ML',
      kind: 'Certification',
      url: 'https://github.com/TejasTechluxverse7/SCT_WD_3',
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
      title: '200+ DSA Problems Solved (LeetCode C++)',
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
    note: 'Live profile metadata fetched from GitHub public API when available, paired with verified repositories and a representative stack chart.',
    pinnedRepos: [
      {
        name: 'Smart-v2v-Link-Selection',
        description: 'ML-driven RF/VLC/Link-Aggregated selection with utility optimization (89.46% accuracy, +112.1% utility).',
        language: 'Python / MATLAB',
        url: 'https://github.com/TejasTechluxverse7/Smart-v2v-Link-Selection',
      },
      {
        name: 'post-quantum-secure-rf-vlc-v2x',
        description: 'Post-quantum-secure hybrid RF–VLC V2X framework (Kyber768, Dilithium3, ML link selection, 10,252 snapshots).',
        language: 'Python',
        url: 'https://github.com/TejasTechluxverse7/post-quantum-secure-rf-vlc-v2x',
      },
      {
        name: 'QLIWI',
        description: 'Hybrid classical-quantum optimization for indoor Li-Fi (VLC) + Wi-Fi networks using LSTM, QAOA & CVXPY.',
        language: 'Python',
        url: 'https://github.com/TejasTechluxverse7/QLIWI',
      },
      {
        name: 'STRESS (SYNTRA)',
        description: 'Counterfactual biomedical signal disentanglement of stress vs physical exertion under 26-subject LOSO.',
        language: 'Python / PyTorch',
        url: 'https://github.com/TejasTechluxverse7/STRESS',
      },
      {
        name: 'Saferoad_Ai (AegisRoad AI)',
        description: 'Edge YOLOv8 + ByteTrack + temporal verification accident detection for smart city CCTV.',
        language: 'Python / CV',
        url: 'https://github.com/TejasTechluxverse7/Saferoad_Ai',
      },
      {
        name: 'PERFUME_Digital-Scent-Reproduction-System',
        description: 'VOC gas sensing + PCA + PyTorch regression + CRC-16 gantry control for digital scent reproduction.',
        language: 'Python / PyTorch',
        url: 'https://github.com/TejasTechluxverse7/PERFUME_Digital-Scent-Reproduction-System',
      },
      {
        name: 'billsentinel-ai',
        description: 'Medical bill audit flagging duplicate charges & code errors with OCR, IsolationForest & RandomForest.',
        language: 'Python / NLP',
        url: 'https://github.com/TejasTechluxverse7/billsentinel-ai',
      },
      {
        name: 'ship-fuel-consumption-prediction',
        description: 'Ensemble ML models predicting maritime fuel consumption and CO₂ emissions (+15% accuracy).',
        language: 'Python / Scikit-learn',
        url: 'https://github.com/TejasTechluxverse7/ship-fuel-consumption-prediction',
      },
      {
        name: 'Leetcode',
        description: 'C++ Data Structures & Algorithms solutions accompanying 200+ solved problems.',
        language: 'C++',
        url: 'https://github.com/TejasTechluxverse7/Leetcode',
      },
    ],
    languageBreakdown: [
      { name: 'Python', pct: 48, color: '#a855f7' },
      { name: 'MATLAB', pct: 18, color: '#22d3ee' },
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
      score: '4th Year Undergraduate',
      location: 'Delhi, India',
      highlights: [
        'Specializing in Wireless & Vehicular Systems, Semiconductor TCAD Simulation, and AI/ML.',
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
