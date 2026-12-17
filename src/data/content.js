/**
 * Single Source of Truth for Tejas Vilas Kondhalkar's Portfolio.
 * Research-notebook copy grounded in verified facts, resume, publications, and GitHub repos.
 * Note: Phone number and CGPA are omitted from public web display.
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
  profileImage: '', // Optional portrait URL (e.g. './tejas-photo.webp'); blank displays schematic placeholder frame
  resumeUrl: './TejasResume_cs.pdf',
  contactEmail: 'tejasvilas04@gmail.com',
  contactFormEndpoint: '', // Optional Formspree (https://formspree.io/f/...) or Web3Forms endpoint
  contactFormAccessKey: '', // Optional Web3Forms access_key if using Web3Forms
  linkedinUrl: 'https://www.linkedin.com/in/tejas-vilas-kondhalkar-98a9b41b1',
  bookingUrl: '',
  chatApiEndpoint: '',

  highlights: [
    {
      id: 'hl-ieee',
      index: '01',
      label: 'IEEE DELCON 2026',
      value: 'Published',
      detail: 'Hybrid VLC-RF vehicular platooning paper',
      pillar: 'Wireless',
    },
    {
      id: 'hl-meta',
      index: '02',
      label: 'Meta PyTorch OpenEnv',
      value: 'Finalist',
      detail: 'Selected among 31,000+ participants (Scaler)',
      pillar: 'AI-ML',
    },
    {
      id: 'hl-samsung',
      index: '03',
      label: 'Samsung Fellow (Grade II)',
      value: 'ISWDP',
      detail: 'IISc Bengaluru & Samsung Semiconductor',
      pillar: 'Semiconductors',
    },
    {
      id: 'hl-navy',
      index: '04',
      label: 'Indian Navy WDB',
      value: 'Intern',
      detail: 'Warship Design Bureau (IPMS / PRP / HSR)',
      pillar: 'Wireless',
    },
    {
      id: 'hl-dsa',
      index: '05',
      label: 'Algorithms & DSA',
      value: '200+',
      detail: 'Problems solved (LeetCode / C++)',
      pillar: 'AI-ML',
    },
  ],

  pillars: [
    {
      id: 'AI-ML',
      code: 'P-01',
      title: 'AI / Machine Learning',
      shortTitle: 'AI / ML',
      lineStyle: 'solid',
      summary:
        'Predictive models, counterfactual wearable signal disentanglement, computer vision safety pipelines, NLP auditing, and utility-driven link selection in PyTorch, Scikit-learn, XGBoost, and Random Forest.',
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
      code: 'P-02',
      title: 'Wireless & Vehicular Communication',
      shortTitle: 'Wireless & V2X',
      lineStyle: 'dashed',
      summary:
        'Weather-aware hybrid RF–VLC vehicular platooning, post-quantum-secure V2X optimization (Kyber768/Dilithium3), indoor Li-Fi/Wi-Fi association, and deterministic shipboard PRP/HSR/TSN networks.',
      skills: ['Wireless Communication', 'Signal Processing', 'MATLAB', 'Hybrid VLC-RF', 'PRP / HSR / TSN'],
      projectIds: ['smart-v2v-link-selection', 'post-quantum-rf-vlc-v2x', 'qliwi'],
      experienceIds: ['indian-navy-wdb', 'iiit-delhi-research'],
    },
    {
      id: 'Semiconductors',
      code: 'P-03',
      title: 'Semiconductors & Device Simulation',
      shortTitle: 'Semiconductors',
      lineStyle: 'dotted',
      summary:
        'Semiconductor device physics, 2D/3D TCAD process and device flows across NMOS, PMOS, and CMOS, mixed-mode AC/thermal/RF simulations, parameter extraction, and calibration in Synopsys Sentaurus TCAD.',
      skills: ['Synopsys Sentaurus TCAD', 'MATLAB', 'NMOS / PMOS / CMOS Flows', 'Mixed-Mode / AC / RF', 'Device Calibration'],
      projectIds: ['samsung-iswdp-cmos-tcad', 'samsung-iswdp-mixed-mode-tcad', 'digital-scent-reproduction'],
      experienceIds: ['samsung-iswdp'],
    },
  ],

  bio: {
    story: [
      'I am a final-year B.Tech Electronics & Communication Engineering student (AI/ML Minor) at the Faculty of Technology, University of Delhi. My work sits across wireless vehicular communication, semiconductor TCAD device simulation, and applied machine learning.',
      'During Summer 2026, I studied shipboard Integrated Platform Management Systems (RTUs, PRP/HSR redundancy, TSN, VLC, and edge AI upgrades) at the Indian Navy Warship Design Bureau, researched post-quantum-secure hybrid RF–VLC vehicular networks at IIIT-Delhi, and trained in 2D/3D CMOS process and mixed-mode simulation as a Samsung Fellow (Grade II) at IISc Bengaluru.',
      'Across projects and publications—from IEEE DELCON 2026 weather-aware link selection and QLIWI Li-Fi/Wi-Fi optimization to counterfactual biomedical signal disentanglement and Sentaurus TCAD model calibration—I work on systems grounded in measurable physical and statistical constraints.',
    ],
    bento: [
      { label: 'Institution', value: 'Faculty of Technology, DU', sub: 'University of Delhi' },
      { label: 'Program', value: 'B.Tech ECE (AI/ML Minor)', sub: 'Expected 2027' },
      { label: 'Standing', value: '4th Year Undergraduate', sub: 'Research & Engineering' },
      { label: 'Location', value: 'Delhi, India', sub: 'Schooling: APS PRTC Bengaluru' },
      { label: 'Research Scope', value: 'VLC-RF · TCAD · Edge ML', sub: 'Three Core Disciplines' },
    ],
    currentlyExploring: [
      { slot: 'Wireless', text: '[fill in — e.g. Post-quantum key exchange latency in hybrid RF–VLC V2X]' },
      { slot: 'Semiconductors', text: '[fill in — e.g. Sentaurus TCAD mixed-mode thermal calibration]' },
      { slot: 'AI / ML', text: '[fill in — e.g. Counterfactual physiological signal disentanglement]' },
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
      ref: '[1]',
      title: 'Utility-Driven ML-Based Adaptive Link Selection for Weather-Aware Hybrid VLC-RF Vehicular Platooning',
      authors: 'G. Singh, T. V. Kondhalkar, A. S. Yadav, A. Yadav, L. Anand',
      venue: 'IEEE DELCON 2026, BITS Pilani',
      date: 'Nov 2026',
      status: 'Published',
      pillar: 'Wireless',
      abstract:
        '[Add abstract] Utility-optimization and ML framework switching dynamically between RF, VLC, and link-aggregated modes in vehicular platooning under weather attenuation.',
      doiUrl: '[Add DOI / PDF link]',
      codeUrl: 'https://github.com/TejasTechluxverse7/Smart-v2v-Link-Selection',
    },
    {
      id: 'elsevier-pq-rf-vlc',
      ref: '[2]',
      title: 'Joint Communication–Security Optimization for Post-Quantum-Secure Hybrid RF–VLC Vehicular Networks',
      authors: 'IIIT-Delhi, under Prof. Vivek Ashok Bohara (incl. T. V. Kondhalkar)',
      venue: 'Submitted to Vehicular Communications (Elsevier)',
      date: '2026',
      status: 'Under review',
      pillar: 'Wireless',
      abstract:
        '[Add abstract] Joint optimization of post-quantum cryptographic key/signature overhead and hybrid RF–VLC physical channel reliability in vehicular networks.',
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
        'Analyzed network redundancy with Parallel Redundancy Protocol (PRP) and High-availability Seamless Redundancy (HSR) for high-reliability naval operations.',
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
      featured: true,
      subtitle: 'ML-driven RF, VLC, and link-aggregated selection for vehicular platooning using utility optimization.',
      categories: ['Wireless', 'AI-ML'],
      tags: ['Random Forest', 'XGBoost', 'MATLAB', 'Hybrid RF-VLC'],
      githubUrl: 'https://github.com/TejasTechluxverse7/Smart-v2v-Link-Selection',
      liveUrl: '',
      metrics: [
        { label: 'Selection Accuracy', value: '89.46%' },
        { label: 'Utility Improvement', value: '112.1%' },
        { label: 'Modes', value: 'RF / VLC / Aggregated' },
      ],
      beforeAfter: {
        title: 'Channel Switching Utility Comparison',
        beforeLabel: 'Static Single-Band Policy',
        beforeSummary: 'Fixed selection degrades during fog/rain optical fade or RF interference.',
        beforeStat: '1.0x Baseline Utility',
        afterLabel: 'ML Utility-Driven RF/VLC/Aggregated',
        afterSummary: 'Random Forest and XGBoost adapt switching across weather states and spacing.',
        afterStat: '89.46% Accuracy · +112.1% Utility',
      },
      problem:
        'V2V platooning channels face optical attenuation in rain/fog on VLC bands and interference on RF bands; static policies reduce throughput and link reliability.',
      approach:
        'Modeled hybrid RF–VLC vehicular channels in MATLAB and trained Random Forest and XGBoost classifiers driven by utility optimization across RF, VLC, and Link-Aggregated states.',
      stack: ['MATLAB', 'Python', 'Random Forest', 'XGBoost', 'Scikit-learn'],
      results:
        'Reached 89.46% accuracy and 112.1% utility improvement over single-link baselines; underpins the IEEE DELCON 2026 paper.',
      learnings:
        'Penalizing unnecessary handoffs inside the utility objective prevents rapid mode oscillation under channel noise.',
    },
    {
      id: 'post-quantum-rf-vlc-v2x',
      title: 'Post-Quantum Secure RF–VLC V2X',
      year: '2026',
      featured: true,
      subtitle: 'Joint communication–security optimization integrating ML-KEM-768 (Kyber) and ML-DSA-65 (Dilithium) in V2X networks.',
      categories: ['Wireless', 'AI-ML'],
      tags: ['Kyber768', 'Dilithium3', 'NIST PQC', 'RF-VLC'],
      githubUrl: 'https://github.com/TejasTechluxverse7/post-quantum-secure-rf-vlc-v2x',
      liveUrl: '',
      metrics: [
        { label: 'PQC Primitives', value: 'Kyber768 & Dilithium3' },
        { label: 'Dataset', value: '10,252 Snapshots' },
        { label: 'Venue', value: 'IIIT-Delhi / Elsevier' },
      ],
      problem:
        'Post-quantum cryptographic primitives introduce larger keys and signature payloads that constrain time-critical vehicular communication.',
      approach:
        'Built an end-to-end simulation framework benchmarking five cryptographic suites with ML-KEM-768, ML-DSA-65, and hybrid RF–VLC link selection across platoon topologies.',
      stack: ['Python', 'NIST PQC', 'Hybrid RF-VLC', 'Machine Learning'],
      results:
        'Generated 10,252 evaluation snapshots quantifying trade-offs between post-quantum security level, latency, and channel utility.',
      learnings:
        'Co-optimizing cryptographic handshake frequency with physical-layer link switching keeps V2X overhead bounded.',
    },
    {
      id: 'qliwi',
      title: 'QLIWI: LiFi / WiFi Optimization',
      year: '2026',
      featured: true,
      subtitle: 'Mobility-aware, blockage-predictive user–AP association in indoor hybrid Li-Fi (VLC) and Wi-Fi networks.',
      categories: ['Wireless', 'AI-ML'],
      tags: ['PyTorch LSTM', 'QUBO / QAOA', 'CVXPY', 'LiFi-WiFi'],
      githubUrl: 'https://github.com/TejasTechluxverse7/QLIWI',
      liveUrl: '',
      metrics: [
        { label: 'Blockage Predictor', value: 'Causal PyTorch LSTM' },
        { label: 'Solvers', value: 'ILP / SA / QAOA / RL' },
        { label: 'Refinement', value: 'CVXPY Convex Opt' },
      ],
      problem:
        'Indoor Li-Fi links face sudden line-of-sight blockages and ping-pong handovers as users move across rooms.',
      approach:
        'Combined 3D optical/RF channel modeling, causal PyTorch LSTM blockage prediction, constrained QUBO/QAOA solver comparisons, and CVXPY proportional-fair resource allocation.',
      stack: ['Python', 'PyTorch', 'Qiskit Aer', 'OR-Tools', 'CVXPY'],
      results:
        'Benchmarked ILP, Simulated Annealing, GA, PSO, PPO/DQN RL, and noisy QAOA against RSS/SINR baselines.',
      learnings:
        'Short-horizon blockage forecasting combined with convex airtime refinement reduces reactive handover penalties.',
    },
    {
      id: 'syntra-stress',
      title: 'SYNTRA (Stress Disentanglement)',
      year: '2026',
      featured: true,
      subtitle: 'Counterfactual physiological signal disentanglement separating psychological stress from physical exertion.',
      categories: ['AI-ML'],
      tags: ['Biomedical Signals', 'Counterfactual ML', 'PyTorch', 'LOSO'],
      githubUrl: 'https://github.com/TejasTechluxverse7/STRESS',
      liveUrl: '',
      metrics: [
        { label: 'Signals', value: 'BVP, EDA, TEMP, ACC' },
        { label: 'Validation', value: '26-Subject LOSO' },
        { label: 'Modality', value: 'Empatica E4' },
      ],
      problem:
        'Wrist wearables frequently misclassify physical exercise as psychological stress because both elevate heart rate and electrodermal activity.',
      approach:
        'Implemented identifiability-aware counterfactual representation learning over Empatica E4 physiology audited under 26-subject Leave-One-Subject-Out validation.',
      stack: ['Python', 'PyTorch', 'Signal Processing', 'Representation Learning'],
      results:
        'Disentangled stress-specific physiological factors from physical exertion confounding under strict cross-subject splits.',
      learnings:
        'Strict subject-wise holdouts prevent models from memorizing individual baseline arousal signatures.',
    },
    {
      id: 'aegisroad-ai',
      title: 'AegisRoad AI (SafeRoad)',
      year: '2026',
      featured: true,
      subtitle: 'Edge-ready YOLOv8 + ByteTrack smart-city CCTV accident detection with multi-frame temporal verification.',
      categories: ['AI-ML'],
      tags: ['YOLOv8', 'ByteTrack', 'Computer Vision', 'Edge AI'],
      githubUrl: 'https://github.com/TejasTechluxverse7/Saferoad_Ai',
      liveUrl: '',
      metrics: [
        { label: 'Detector', value: 'Custom YOLOv8' },
        { label: 'Tracker', value: 'ByteTrack' },
        { label: 'Verification', value: 'Temporal Module' },
      ],
      problem:
        'Traffic camera accident detectors suffer from single-frame false alarms and lost track IDs during dense vehicle occlusion.',
      approach:
        'Paired a custom-trained YOLOv8 model with ByteTrack multi-object tracking and a temporal consistency filter before dispatching alerts.',
      stack: ['Python', 'YOLOv8', 'ByteTrack', 'Computer Vision'],
      results:
        'Delivered a modular video-analytics pipeline suppressing flickering false positives across CCTV streams.',
      learnings:
        'Temporal track-history gating is essential when deploying object detectors onto uncontrolled traffic video.',
    },
    {
      id: 'digital-scent-reproduction',
      title: 'Digital Scent Reproduction System',
      year: '2024',
      featured: true,
      subtitle: 'VOC gas sensor array, PCA compression, PyTorch regression, and CRC-16 25-cartridge syringe gantry control.',
      categories: ['AI-ML', 'Semiconductors'],
      tags: ['VOC Sensors', 'PCA', 'PyTorch', 'CRC-16 Serial'],
      githubUrl: 'https://github.com/TejasTechluxverse7/PERFUME_Digital-Scent-Reproduction-System',
      liveUrl: '',
      metrics: [
        { label: 'Pipeline', value: 'VOC + PCA + PyTorch' },
        { label: 'Hardware', value: '25-Cartridge Gantry' },
        { label: 'Protocol', value: 'CRC-16 Serial' },
      ],
      problem:
        'Chemical gas sensor arrays produce correlated analog readings without a compact digital encoding for multi-cartridge dispensing.',
      approach:
        'Applied PCA dimensionality reduction to VOC sensor vectors, trained PyTorch deep regression models, and built a CRC-16 framed serial controller for a 3-axis motorized gantry.',
      stack: ['Gas Sensors', 'Python', 'PyTorch', 'PCA', 'Signal Processing'],
      results:
        'Connected multi-channel gas sensing, neural decoding, and motorized dispensing in a unified Python pipeline.',
      learnings:
        'Sensor-response normalization and PCA whitening stabilize neural predictions across volatile mixtures.',
    },
    {
      id: 'samsung-iswdp-cmos-tcad',
      title: 'Samsung ISWDP: 2D/3D CMOS Process & Device TCAD',
      year: '2026',
      featured: false,
      subtitle: '2D and 3D semiconductor process and device simulation flows across NMOS, PMOS, and CMOS architectures (ISWDP Fellowship, IISc Bengaluru & Samsung).',
      categories: ['Semiconductors'],
      tags: ['Synopsys Sentaurus TCAD', 'NMOS / PMOS / CMOS', '2D/3D Process & Device'],
      githubUrl: '',
      liveUrl: '',
      metrics: [
        { label: 'Device Flows', value: 'NMOS / PMOS / CMOS' },
        { label: 'Simulation Scope', value: '2D & 3D TCAD' },
        { label: 'Environment', value: 'Synopsys Sentaurus' },
      ],
      problem:
        'Scaled MOS technologies require coupled 2D/3D process and device simulation to model electrostatics and structural parameters across NMOS, PMOS, and CMOS flows.',
      approach:
        'Completed semiconductor device physics and 2D/3D TCAD process and device simulation flows across NMOS, PMOS, and CMOS structures within ISWDP at IISc Bengaluru & Samsung.',
      stack: ['Synopsys Sentaurus TCAD'],
      results:
        'Executed 2D and 3D NMOS, PMOS, and CMOS TCAD design-flow simulations as a Samsung Fellow (Grade II).',
      learnings:
        'Coupling process steps cleanly into 2D/3D device decks maintains physical consistency across MOS architectures.',
    },
    {
      id: 'samsung-iswdp-mixed-mode-tcad',
      title: 'Samsung ISWDP: Mixed-Mode, AC, Thermal & RF TCAD Calibration',
      year: '2026',
      featured: false,
      subtitle: 'Mixed-mode, AC, thermal, and RF device simulations with parameter extraction and model calibration in Synopsys Sentaurus TCAD.',
      categories: ['Semiconductors'],
      tags: ['Mixed-Mode TCAD', 'AC / Thermal / RF', 'Parameter Extraction', 'Model Calibration'],
      githubUrl: '',
      liveUrl: '',
      metrics: [
        { label: 'Analyses', value: 'Mixed-Mode / AC / Thermal / RF' },
        { label: 'Focus', value: 'Extraction & Calibration' },
        { label: 'Environment', value: 'Synopsys Sentaurus' },
      ],
      problem:
        'Device verification requires multi-regime small-signal AC, thermal, RF, and mixed-mode simulation paired with parameter extraction rather than isolated DC sweeps.',
      approach:
        'Performed mixed-mode, AC, thermal, and RF device simulations along with parameter extraction and model calibration in Synopsys Sentaurus TCAD under Samsung ISWDP.',
      stack: ['Synopsys Sentaurus TCAD', 'MATLAB'],
      results:
        'Practiced multi-physics AC/thermal/RF/mixed-mode device workflows alongside TCAD parameter extraction and model calibration.',
      learnings:
        'Joint calibration across electrical, thermal, and RF regimes preserves parameter validity across operating regions.',
    },
    {
      id: 'billsentinel-ai',
      title: 'BillSentinel AI',
      year: '2025',
      featured: false,
      subtitle: 'Medical billing error auditing using pytesseract OCR, rules, IsolationForest, and RandomForestClassifier.',
      categories: ['AI-ML'],
      tags: ['NLP', 'Random Forest', 'IsolationForest', 'OCR'],
      githubUrl: 'https://github.com/TejasTechluxverse7/billsentinel-ai',
      liveUrl: '',
      metrics: [
        { label: 'Models', value: 'IsolationForest + RF' },
        { label: 'Parser', value: 'OCR + NLP Codes' },
        { label: 'Score', value: 'Bill Health Index' },
      ],
      problem:
        'Hospital invoices often contain duplicate line charges, post-discharge billing entries, and unstandardized procedure codes.',
      approach:
        'Combined pytesseract OCR parsing with deterministic rule checks, IsolationForest anomaly detection, and RandomForest classification.',
      stack: ['Python', 'NLP', 'Random Forest', 'Scikit-learn', 'Flask'],
      results:
        'Flagged duplicate charges and billing discrepancies with structured Bill Health scores and correction suggestions.',
      learnings:
        'Deterministic domain constraints paired with statistical outlier scoring keep audit outputs explainable.',
    },
    {
      id: 'aadhaarguardian',
      title: 'AadhaarGuardian',
      year: '2026',
      featured: false,
      subtitle: 'Predictive analytics system forecasting digital identity infrastructure failures with 85% disruption-detection accuracy.',
      categories: ['AI-ML'],
      tags: ['Predictive Analytics', 'Python', 'Scikit-learn'],
      githubUrl: '',
      liveUrl: '',
      dataSource: '',
      datasetScope: '',
      metrics: [
        { label: 'Accuracy', value: '85%' },
        { label: 'Domain', value: 'Identity Infrastructure' },
        { label: 'Year', value: '2026' },
      ],
      problem:
        'Large-scale digital identity authentication infrastructure requires early anomaly warning before localized issues cascade.',
      approach:
        'Engineered predictive failure-precursor features and trained classification models on service telemetry.',
      stack: ['Python', 'Scikit-learn', 'Predictive Analytics'],
      results: 'Reached 85% accuracy in forecasting digital identity infrastructure disruptions.',
      learnings:
        'Rolling variance features and class-imbalance calibration are key for rare failure forecasting.',
    },
    {
      id: 'ship-fuel-consumption',
      title: 'Ship Fuel Consumption Prediction',
      year: '2024',
      featured: false,
      subtitle: 'Ensemble ML and mathematical models predicting ship fuel burn and CO₂ emissions (+15% accuracy).',
      categories: ['AI-ML'],
      tags: ['Ensemble ML', 'Python', 'Scikit-learn'],
      githubUrl: 'https://github.com/TejasTechluxverse7/ship-fuel-consumption-prediction',
      liveUrl: '',
      metrics: [
        { label: 'Accuracy Gain', value: '+15%' },
        { label: 'Targets', value: 'Fuel & CO₂' },
        { label: 'Year', value: '2024' },
      ],
      problem:
        'Voyage planning and maritime emissions tracking require reliable forecasts of vessel fuel consumption across speeds.',
      approach:
        'Evaluated ensemble regressors alongside mathematical propulsion models on vessel operational parameters.',
      stack: ['Python', 'Ensemble Learning', 'Scikit-learn', 'Jupyter'],
      results: 'Improved predictive accuracy by 15% for ship fuel consumption and CO₂ output.',
      learnings:
        'Tree-based ensembles capture non-linear hydrodynamic propulsion curves effectively.',
    },
    {
      id: 'damage-claim-orchestrate',
      title: 'Damage Claim Verification Pipeline',
      year: '2026',
      featured: false,
      subtitle: 'HackerRank Orchestrate pipeline verifying multilingual damage claims via a deterministic Evidence Graph.',
      categories: ['AI-ML'],
      tags: ['NLP', 'Multimodal', 'Evidence Graph', 'Python'],
      githubUrl: 'https://github.com/TejasTechluxverse7/hackerrank-orchestrate-june26',
      liveUrl: '',
      metrics: [
        { label: 'Challenge', value: 'HackerRank Orchestrate' },
        { label: 'Core', value: 'Evidence Graph' },
        { label: 'Outputs', value: 'Accept / Reject / Review' },
      ],
      problem:
        'Insurance claim intake involves messy multilingual transcripts that must be verified deterministically against visual evidence rules.',
      approach:
        'Extracted canonical evidence intents from transcripts and verified claims against user history using an Evidence Graph.',
      stack: ['Python', 'NLP', 'Evidence Graph', 'Multimodal AI'],
      results: 'Automated structured Accept, Reject, and Manual Review adjudication.',
      learnings:
        'Canonical intent normalization keeps downstream rule verification auditable.',
    },
    {
      id: 'support-triage-agent',
      title: 'Support Triage Agent',
      year: '2026',
      featured: false,
      subtitle: 'Deterministic ticket triage grounded strictly in local document retrieval with safe high-risk escalation.',
      categories: ['Web / Tools'],
      tags: ['Local Retrieval', 'Classification', 'Python'],
      githubUrl: 'https://github.com/TejasTechluxverse7/support-triage-agent',
      liveUrl: '',
      metrics: [
        { label: 'Grounding', value: 'Local Corpus Only' },
        { label: 'Policy', value: 'Deterministic Triage' },
        { label: 'Routing', value: 'Fraud / Risk Escalation' },
      ],
      problem:
        'Automated support tools risk off-corpus hallucinations or under-escalating fraud and account-compromise tickets.',
      approach:
        'Built multi-layered request/domain classification strictly coupled to local document retrieval and escalation gates.',
      stack: ['Python', 'Local Retrieval', 'Classification', 'NLP'],
      results: 'Delivered compliant deterministic ticket routing across support categories.',
      learnings:
        'Hard separation between retrieval evidence and escalation rules prevents silent policy failures.',
    },
    {
      id: 'society-hub',
      title: 'SocietyHub',
      year: '2026',
      featured: false,
      subtitle: 'Full-stack residential society management platform digitizing complaint tracking and resident operations.',
      categories: ['Web / Tools'],
      tags: ['JavaScript', 'Web Platform', 'Automation'],
      githubUrl: 'https://github.com/TejasTechluxverse7/SocietyHub',
      liveUrl: '',
      metrics: [
        { label: 'Domain', value: 'Society Management' },
        { label: 'Stack', value: 'JavaScript' },
        { label: 'Focus', value: 'Process Automation' },
      ],
      problem:
        'Residential societies often manage complaints and coordination across manual registers and ad-hoc chat threads.',
      approach:
        'Built a structured web portal centralizing resident records, complaints, and operational routing.',
      stack: ['JavaScript', 'HTML', 'CSS'],
      results: 'Replaced manual register tracking with a unified web workflow.',
      learnings:
        'Clear status queues reduce administrative backlog in community operations.',
    },
  ],

  skillGroups: [
    {
      id: 'ml',
      title: 'Machine Learning',
      pillar: 'AI-ML',
      items: [
        { name: 'PyTorch', filter: 'AI-ML', note: 'Deep learning, LSTM & OpenEnv Hackathon', projectIds: ['qliwi', 'syntra-stress', 'digital-scent-reproduction'] },
        { name: 'Scikit-learn', filter: 'AI-ML', note: 'Classification, regression & anomaly pipelines', projectIds: ['smart-v2v-link-selection', 'billsentinel-ai', 'aadhaarguardian', 'ship-fuel-consumption'] },
        { name: 'XGBoost', filter: 'AI-ML', note: 'V2V adaptive link selection', projectIds: ['smart-v2v-link-selection'] },
        { name: 'Random Forest', filter: 'AI-ML', note: '89.46% accuracy hybrid link selector', projectIds: ['smart-v2v-link-selection', 'billsentinel-ai'] },
        { name: 'Ensemble Learning', filter: 'AI-ML', note: '+15% ship fuel prediction accuracy', projectIds: ['ship-fuel-consumption', 'smart-v2v-link-selection'] },
        { name: 'NLP', filter: 'AI-ML', note: 'Medical code extraction & triage pipelines', projectIds: ['billsentinel-ai', 'damage-claim-orchestrate', 'support-triage-agent'] },
        { name: 'PCA', filter: 'AI-ML', note: 'VOC gas-sensor dimensionality reduction', projectIds: ['digital-scent-reproduction'] },
      ],
    },
    {
      id: 'semiconductors',
      title: 'Semiconductor & EDA',
      pillar: 'Semiconductors',
      items: [
        { name: 'Synopsys Sentaurus TCAD', filter: 'Semiconductors', note: '2D/3D NMOS/PMOS/CMOS & mixed-mode AC/RF/thermal', projectIds: ['samsung-iswdp-cmos-tcad', 'samsung-iswdp-mixed-mode-tcad'] },
        { name: 'MATLAB', filter: 'Semiconductors', note: 'Device modeling, DSP & channel simulation', projectIds: ['smart-v2v-link-selection', 'samsung-iswdp-mixed-mode-tcad'] },
      ],
    },
    {
      id: 'wireless',
      title: 'Wireless & Core Areas',
      pillar: 'Wireless',
      items: [
        { name: 'Wireless Communication', filter: 'Wireless', note: 'Hybrid VLC-RF, LiFi/WiFi & post-quantum V2X', projectIds: ['smart-v2v-link-selection', 'post-quantum-rf-vlc-v2x', 'qliwi'] },
        { name: 'Signal Processing', filter: 'Wireless', note: 'SNR analysis, modulation & biomedical BVP/EDA', projectIds: ['syntra-stress', 'digital-scent-reproduction'] },
        { name: 'Predictive Analytics', filter: 'AI-ML', note: 'Disruption, safety & emissions forecasting', projectIds: ['aadhaarguardian', 'ship-fuel-consumption', 'billsentinel-ai'] },
      ],
    },
    {
      id: 'languages',
      title: 'Languages',
      pillar: 'AI-ML',
      items: [
        { name: 'Python', filter: 'AI-ML', note: 'ML, NLP, computer vision & simulation', projectIds: ['smart-v2v-link-selection', 'post-quantum-rf-vlc-v2x', 'qliwi', 'syntra-stress'] },
        { name: 'C++', filter: 'AI-ML', note: '200+ DSA problems & core algorithms', projectIds: [] },
        { name: 'C', filter: 'Wireless', note: 'Systems programming & algorithmic fundamentals', projectIds: [] },
        { name: 'MATLAB', filter: 'Wireless', note: 'RF/VLC channel & signal modeling', projectIds: ['smart-v2v-link-selection', 'samsung-iswdp-mixed-mode-tcad'] },
        { name: 'SQL', filter: 'AI-ML', note: 'Relational DBMS & structured analytics', projectIds: [] },
      ],
    },
    {
      id: 'web',
      title: 'Web & Tools',
      pillar: 'Web / Tools',
      items: [
        { name: 'HTML / CSS / JS', filter: 'Web / Tools', note: 'Web interfaces, Three.js & Canvas instruments', projectIds: ['society-hub'] },
        { name: 'Flask', filter: 'AI-ML', note: 'Lightweight ML inference backends', projectIds: ['billsentinel-ai'] },
        { name: 'Git', filter: 'All', note: 'Version control across 15+ GitHub repos', projectIds: ['smart-v2v-link-selection', 'society-hub'] },
        { name: 'VS Code / Jupyter / Colab', filter: 'AI-ML', note: 'IDE & GPU experimentation stack', projectIds: ['ship-fuel-consumption', 'smart-v2v-link-selection'] },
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
      url: '',
    },
    {
      title: 'Samsung Fellowship (Grade II), ISWDP',
      subtitle: 'India Semiconductor Workforce Development Program · IISc Bengaluru & Samsung Semiconductor',
      badge: 'Fellowship',
      pillar: 'Semiconductors',
      kind: 'Certification',
      url: '',
    },
    {
      title: 'Certificate of Authorship, IEEE DELCON 2026',
      subtitle: 'BITS Pilani · Nov 2026 Published Paper (Hybrid VLC-RF Vehicular Platooning)',
      badge: 'IEEE Author',
      pillar: 'Wireless',
      kind: 'Certification',
      url: '',
    },
    {
      title: 'Internship Certificate — Warship Design Bureau (Indian Navy)',
      subtitle: 'Integrated Platform Management Systems (IPMS), Naval Headquarters, MoD',
      badge: 'Defence Intern',
      pillar: 'Wireless',
      kind: 'Certification',
      url: '',
    },
    {
      title: 'Research Internship Certificate — Dept. of ECE, IIIT-Delhi',
      subtitle: 'Post-Quantum-Secure Hybrid RF–VLC Vehicular Networks under Prof. Vivek Ashok Bohara',
      badge: 'Research Intern',
      pillar: 'Wireless',
      kind: 'Certification',
      url: '',
    },
    {
      title: 'SkillCraft Technology Web Development Internship',
      subtitle: 'Completed Web Development Projects (SCT_WD_1–4: Navigation, Stopwatch, Calculator, Tic-Tac-Toe, To-Do)',
      badge: 'Web Internship',
      pillar: 'Web / Tools',
      kind: 'Certification',
      url: 'https://github.com/TejasTechluxverse7/SCT_WD_3',
    },
    {
      title: 'SOF National Science Olympiad 2021–22',
      subtitle: 'International Rank 121 · Zonal Rank 17 · School Rank 1 · Medal of Distinction',
      badge: 'Intl Rank 121',
      pillar: 'Science',
      kind: 'Achievement',
      url: '',
    },
    {
      title: 'SOF International Mathematics Olympiad',
      subtitle: 'International Rank 1748',
      badge: 'Intl Rank 1748',
      pillar: 'Academics',
      kind: 'Achievement',
      url: '',
    },
    {
      title: '200+ DSA Problems Solved (LeetCode C++)',
      subtitle: 'Algorithmic problem solving across data structures, graphs, and dynamic programming',
      badge: 'LeetCode 200+',
      pillar: 'AI-ML',
      kind: 'Coding',
      url: 'https://leetcode.com/u/IfggM8K0hl/',
    },
  ],

  githubActivity: {
    username: 'TejasTechluxverse7',
    profileUrl: 'https://github.com/TejasTechluxverse7',
    note: 'Live public repository count and top repositories from GitHub API, with graceful fallback to pinned repositories.',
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
        'Focus across Wireless & Vehicular Systems, Semiconductor TCAD Simulation, and AI/ML.',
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
        'Mathematics and science foundation track leading into SOF Olympiad honors.',
      ],
    },
  ],
};

export default content;
