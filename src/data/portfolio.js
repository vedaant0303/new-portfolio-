export const profile = {
  name: 'Vedaant Dinesh Ambolkar',
  shortName: 'Vedaant',
  greeting: "Hi there, I'm Vedaant Dinesh Ambolkar.",
  role: 'Computer Science & Data Science Student',
  bio: [
    "I'm currently pursuing Engineering in Computer Science and Data Science with honors in Cybersecurity at Vidyavardhini's College of Engineering and Technology, Mumbai.",
    "My work spans Flutter apps, React interfaces, Java and Python projects, Oracle APEX development, and AI-focused experiments. I like building practical products that connect software, data, and real user needs.",
    "I bring strong communication, time management, leadership, team handling, and networking skills into the projects and teams I work with.",
  ],
  email: 'vedaant.233926101@vcet.edu.in',
  phone: '+91 99872 20265',
  location: 'Jogeshwari (E), Maharashtra, India',
  linkedin: 'https://www.linkedin.com/in/vedaant-ambolkar-6b30b9298/',
  github: 'https://github.com/vedaant0303',
  instagram: 'https://instagram.com/vedaant_ambolkar_336',
};

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export const skillCategories = [
  {
    number: '01',
    title: 'CODING ARSENAL',
    items: ['C', 'Java', 'Python', 'JavaScript'],
  },
  {
    number: '02',
    title: 'BROWSER MAGIC',
    items: ['HTML', 'CSS', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    number: '03',
    title: 'APP LAB',
    items: ['Flutter', 'Dart', 'REST APIs', 'App Development'],
  },
  {
    number: '04',
    title: 'DATA VAULT',
    items: ['MySQL', 'MongoDB', 'Firebase', 'SQL'],
  },
  {
    number: '05',
    title: 'TOOLS I USE',
    items: ['VS Code', 'Git & GitHub', 'Postman', 'Figma'],
  },
  {
    number: '06',
    title: 'HUMAN SKILLS',
    items: ['Problem Solving', 'Communication', 'Time Management', 'Leadership'],
  },
  {
    number: '07',
    title: 'EXPLORING',
    items: ['AI / ML', 'System Design', 'Open Source', 'DSA'],
  },
];

export const certificates = [
  { name: 'Infosys - Java for Beginner', status: 'Completion Certificate' },
  { name: 'VNPS 25', status: 'Certificate of Participation' },
  { name: 'VNPS 26', status: 'Certificate of Achievement' },
  { name: 'Product Vidya 24', status: 'Participation' },
  { name: 'Awareness of AI Tools', status: 'Participation Certificate' },
];

export const experience = [
  {
    number: '01',
    role: 'Oracle APEX Development Intern',
    organization: 'VCET - Oracle Academy Club',
    duration: 'June 2025 - July 2025',
    summary:
      'Worked with Oracle APEX in an academic development environment through the Oracle Academy Club at VCET.',
    highlights: [
      'Built database-backed application workflows with Oracle APEX',
      'Strengthened understanding of low-code web application development',
      'Practiced structured database thinking and interface design',
    ],
    image: '/internships/ChatGPT Image May 25, 2026, 11_19_52 AM.png'
  },
  {
    number: '02',
    role: 'Flutter Developer',
    organization: 'Branding Catalyst',
    duration: 'December 2024 - January 2025',
    summary:
      'Contributed to Flutter-based app development work with a focus on mobile UI and feature implementation.',
    highlights: [
      'Developed Flutter screens and app flows',
      'Worked with responsive mobile interface patterns',
      'Collaborated around delivery timelines and implementation tasks',
    ],
    image: '/internships/image.png'
  },
  {
    number: '03',
    role: 'Junior MERN Stack Developer Intern',
    organization: 'Kiruvar Technology',
    duration: 'May 2026 - Present',
    summary:
      'Diving deep into full-stack development to build web applications using MongoDB, Express.js, React.js, and Node.js.',
    highlights: [
      'Developing and maintaining full-stack web applications using the MERN stack',
      'Applying clean, maintainable coding practices to real-world projects',
      'Collaborating with the team to deliver modern digital solutions',
    ],
    image: '/internships/OfferLetter_Vedaant_Dinesh_Ambolkar (1)_page-0001.jpg'
  },
];

export const projects = [
  {
    number: '01',
    category: 'AI / HEALTHCARE',
    title: 'Paripakvata',
    location: 'Research Build',
    summary:
      'A smart pregnancy companion built to make prenatal care more accessible, personalized, and reliable, especially for women in underserved communities.',
    goal: 'Support women throughout pregnancy with AI-powered health guidance, wellness tools, multilingual access, and doctor connectivity.',
    approach:
      'Designed as a Flutter-based maternal care platform with report analysis, Gemini-powered assistance, prenatal wellness support, and structured healthcare workflows.',
    role: [
      'Built pregnancy-centered flows around reports, nutrition, wellness, and doctor interaction',
      'Worked on AI-backed health guidance and report interpretation features',
      'Contributed to a product aimed at safer, more informed pregnancies',
    ],
    features: [
      'AI-powered pregnancy report analysis for ultrasound, blood, and medical documents',
      '24/7 Gemini assistant for symptoms, nutrition, trimester guidance, and common concerns',
      'Personalized 15-day nutrition plans, including support for gestational diabetes, PCOS, and thyroid issues',
      'Prenatal wellness with yoga, breathing, meditation, and music therapy',
      'Mother-doctor portal with appointment booking and secure record sharing',
      'Available in 11 languages for broader accessibility',
    ],
    links: [
      { label: 'Project Video', url: 'https://drive.google.com/file/d/10XdkOo7Ao4oSOGHFcTWnoKf8jdLvkFyL/view' },
      { label: 'GitHub', url: 'https://github.com/vedaant0303/paripakvataapp.git' },
    ],
    tags: ['Flutter', 'Gemini AI', 'Healthcare', 'Nutrition', 'Multilingual', 'Research'],
    photos: [
      { src: '/paripakvata_photos/1764153577455.jpg', caption: 'Welcome & Role Selection' },
      { src: '/paripakvata_photos/1764153577790.jpg', caption: 'Patient Sign-In' },
      { src: '/paripakvata_photos/1764153578054.jpg', caption: 'Health Dashboard' },
      { src: '/paripakvata_photos/Screenshot 2026-05-13 195936.png', caption: 'Doctor Login' },
      { src: '/paripakvata_photos/Screenshot 2026-05-13 195949.png', caption: 'Doctor Dashboard' },
      { src: '/paripakvata_photos/Screenshot 2026-05-13 195957.png', caption: 'Patient Details' },
    ],
    photoSlots: 6,
  },
  {
    number: '02',
    category: 'JAVA / GAME',
    title: 'Glass Bridge Game',
    location: 'Desktop Build',
    summary:
      'A Java Swing game inspired by the glass bridge concept, enhanced with custom progression logic, jump animation, and a quiz-based unlock mechanic.',
    goal: 'Turn a simple left-to-right choice game into something more interactive, educational, and strategy-driven.',
    approach:
      'Built fully in Java Swing with step-by-step progression, correct/wrong block logic, and question prompts that gate the next move.',
    role: [
      'Implemented the bridge logic and controlled block activation pair by pair',
      'Added character jump animation and quiz-based advancement rules',
      'Designed a clean black-themed game interface with consistent buttons and layout',
    ],
    features: [
      'Only the current glass pair is active, preventing skips and random progression',
      'Correct answers unlock the next stage, combining gameplay with learning',
      'Custom jump animation improves feedback and visual engagement',
      'Built as a strong exercise in OOP, events, and desktop GUI design',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/Taejazzz/JAVA-GAME.git' },
    ],
    tags: ['Java', 'Swing', 'Game Logic', 'GUI', 'OOP'],
    photos: [
      { src: '/glass_bridge_photos/image.png', caption: 'Squid Game Start Screen' },
      { src: '/glass_bridge_photos/image copy.png', caption: 'Character Selection & Bridge Grid' },
      { src: '/glass_bridge_photos/image copy 2.png', caption: 'Quiz Time Challenge Popup' },
      { src: '/glass_bridge_photos/image copy 3.png', caption: 'Correct Answer & Safe Step' },
      { src: '/glass_bridge_photos/image copy 5.png', caption: 'Stepping on Cracked Glass' },
      { src: '/glass_bridge_photos/image copy 4.png', caption: 'Game Over Screen' },
    ],
    photoSlots: 6,
  },
  {
    number: '03',
    category: 'CIVIC / REAL-TIME',
    title: 'NagrikAlert',
    location: 'Hackathon Build',
    summary:
      'A real-time incident reporting system that helps citizens report emergencies quickly and gives authorities a faster way to verify and respond.',
    goal: 'Reduce delay in emergency reporting by combining citizen reporting, verification logic, and live updates.',
    approach:
      'Built with a citizen app, admin portal, real-time backend updates, crowd verification, and GPS-based duplicate prevention.',
    role: [
      'Worked on the citizen-reporting and verification-centered product flow',
      'Contributed to the live incident tracking and response-oriented experience',
      'Helped shape the emergency platform for hackathon delivery',
    ],
    features: [
      'Citizen reporting app with GPS auto-capture and live map updates',
      'Admin dashboard with verification, management, analytics, and audit trails',
      'Crowd consensus auto-verification after three or more confirmations',
      'GPS deduplication to reduce duplicate reports within a 100m radius',
      'Security-focused design with rate limiting, device fingerprinting, and RLS',
    ],
    links: [
      { label: 'Project Slides', url: 'https://docs.google.com/presentation/d/1zjHYNvYov_qClDTbGlUc0ZFVQQ0yLY90/edit?usp=drive_link&ouid=117840075444548477365&rtpof=true&sd=true' },
    ],
    tags: ['Flutter', 'FastAPI', 'Supabase', 'PostgreSQL', 'WebSockets', 'Hackathon'],
    photos: [
      { src: '/nagrikalert_photos/image.png', caption: 'SOS Emergency Screen' },
      { src: '/nagrikalert_photos/image copy.png', caption: 'Report an Incident Form' },
      { src: '/nagrikalert_photos/image copy 2.png', caption: 'Incident Status Tracker' },
      { src: '/nagrikalert_photos/image copy 3.png', caption: 'Incident List & Details' },
      { src: '/nagrikalert_photos/image copy 4.png', caption: 'GPS Real-time Tracking' },
      { src: '/nagrikalert_photos/image copy 5.png', caption: 'Authority Incident Verification' },
      { src: '/nagrikalert_photos/image copy 6.png', caption: 'Safety Ratings Dashboard' },
      { src: '/nagrikalert_photos/image copy 7.png', caption: 'Verification Progress Details' },
      { src: '/nagrikalert_photos/image copy 8.png', caption: 'Emergency Live Map' },
      { src: '/nagrikalert_photos/image copy 9.png', caption: 'Security & Fingerprint Setup' },
      { src: '/nagrikalert_photos/image copy 10.png', caption: 'Citizen Notifications Feed' },
    ],
    photoSlots: 11,
  },
  {
    number: '04',
    category: 'PYTHON / MUSIC',
    title: 'Virtual Piano',
    location: 'Creative Coding',
    summary:
      'A Python-based virtual piano that plays real sound samples in real time, blending programming with music interaction.',
    goal: 'Create a playful music-tech project that turns code into something tactile, audible, and enjoyable to use.',
    approach:
      'Used Python with a modular structure and `.wav` sound playback to simulate piano notes programmatically.',
    role: [
      'Built the audio-playing piano interactions in Python',
      'Structured the project in a modular, scalable way',
      'Focused on realism through actual sound sample playback',
    ],
    features: [
      'Real-time note playback',
      'Actual `.wav` sound samples for more realistic output',
      'A creative intersection of coding, sound, and interaction design',
    ],
    links: [
      { label: 'Live Demo', url: 'https://vedaant0303.github.io/vedu_peano/' },
      { label: 'GitHub', url: 'https://github.com/vedaant0303/vpianoooo.git' },
    ],
    tags: ['Python', 'Audio', 'Creative Coding', 'Music Tech'],
    photos: [
      { src: '/virtual_piano_photos/image.png', caption: 'Interactive Musical Keybed' },
      { src: '/virtual_piano_photos/image copy.png', caption: 'Note Playback & Sound Samples' },
      { src: '/virtual_piano_photos/image copy 2.png', caption: 'Visual Keypress Feedback Interface' },
    ],
    photoSlots: 3,
  },
  {
    number: '05',
    category: 'WEB / COMPUTER VISION',
    title: 'Emotion Detection Camera',
    location: 'Web App',
    summary:
      'A responsive web app that detects facial emotions in real time and combines them with playful photo filters and capture features.',
    goal: 'Blend real-time computer vision with creative front-end interaction in a way that feels fun and polished.',
    approach:
      'Built in HTML, CSS, and JavaScript using face-api.js for emotion detection, with responsive layouts and filter-based image processing in the browser.',
    role: [
      'Integrated face-api.js emotion detection into a browser-based camera flow',
      'Designed a filter-rich, mobile-friendly, interactive front-end experience',
      'Implemented emotion-tagged captures and polished visual styling',
    ],
    features: [
      'Real-time facial emotion detection for expressions like happy, sad, angry, and surprised',
      'More than 10 visual filters including vintage, grayscale, and pixelate',
      'Emotion-tagged photo capture flow',
      'Responsive design across desktop and mobile',
    ],
    links: [
      { label: 'Live Demo', url: 'https://vedaant0303.github.io/Emotion-Camera-with-Filters/' },
      { label: 'GitHub', url: 'https://github.com/vedaant0303/Emotion-Camera-with-Filters.git' },
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'face-api.js', 'Computer Vision'],
    photos: [
      { src: '/emotion_detection_photos/image.png', caption: 'Real-time Emotion Scanning' },
      { src: '/emotion_detection_photos/image copy.png', caption: 'Creative Image Filter Selections' },
      { src: '/emotion_detection_photos/image copy 2.png', caption: 'Emotion-tagged Photo Captures' },
    ],
    photoSlots: 3,
  },
  {
    number: '06',
    category: 'WEB / GAME',
    title: 'Chess Game',
    location: 'Browser Build',
    summary:
      'A fully functional chess game built from scratch using HTML, CSS, and JavaScript with logic-driven gameplay and a clean browser-based interface.',
    goal: 'Practice game logic, interactivity, and interface design through a recognizable strategic game.',
    approach:
      'Developed a browser chessboard, handled move interaction in JavaScript, and focused on responsive UI and smooth play.',
    role: [
      'Built the board and interaction model from scratch',
      'Implemented move handling and gameplay logic with JavaScript',
      'Designed the interface for clarity and responsiveness',
    ],
    features: [
      'Interactive chessboard with move handling',
      'Responsive browser UI',
      'Strong focus on DOM work, event handling, and game logic',
    ],
    links: [
      { label: 'Live Demo', url: 'https://vedaant0303.github.io/Chess/' },
      { label: 'GitHub', url: 'https://github.com/vedaant0303/Chess.git' },
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'Game Logic', 'UI'],
    photos: [
      { src: '/chess_game_photos/image.png', caption: 'Interactive Chess Board UI' },
      { src: '/chess_game_photos/image copy.png', caption: 'Move Validation & Game States' },
      { src: '/chess_game_photos/image copy 2.png', caption: 'Move History & Match Settings' },
    ],
    photoSlots: 3,
  },
  {
    number: '07',
    category: 'AI / ASSISTANT',
    title: 'LUNA',
    location: 'Web + Desktop',
    summary:
      'An anime-style AI virtual assistant that can talk, listen, learn, remember, and respond with a distinct personality across both web and desktop.',
    goal: 'Create a virtual companion experience that combines voice interaction, memory, training, and expressive UI into one product.',
    approach:
      'Built from scratch with Python and JavaScript, using Gemini for conversation, voice systems for speech, and custom personality/memory design.',
    role: [
      'Built the assistant across both desktop and web implementations',
      'Designed the AI personality, memory flow, and trainable response system',
      'Created expressive visual presentation with anime-inspired interaction',
    ],
    features: [
      'Gemini-powered, context-aware conversations',
      'Voice interaction with speech input and spoken responses',
      'Memory system for names, preferences, and past conversations',
      'Trainable custom responses',
      'Anime character system with emotions and animations',
      'Runs both as a Python desktop app and a web application',
    ],
    links: [
      { label: 'Live Demo', url: 'https://luna-ai-assistant-seven.vercel.app/luna-video.html' },
    ],
    tags: ['Python', 'JavaScript', 'Gemini API', 'Voice AI', 'CustomTkinter', 'Web Speech API'],
    photos: [
      { src: '/luna_photos/image.png', caption: 'Voice Chat Interface with Luna' },
      { src: '/luna_photos/image copy.png', caption: 'Animation and Expression Selection' },
      { src: '/luna_photos/image copy 2.png', caption: 'Character Customization Options' },
      { src: '/luna_photos/image copy 3.png', caption: 'Speech & Transcription Settings' },
    ],
    photoSlots: 4,
  },
  {
    number: '08',
    category: 'PROPTECH / PLATFORM',
    title: 'Brokar Mitra',
    location: 'Platform Design',
    summary:
      'A real estate broker platform with property listings, requirements management, matching, services, mandates, wishlist, and an admin dashboard.',
    goal: 'Organize broker workflows and client-property matching in one practical platform for day-to-day real estate operations.',
    approach:
      'Designed as a comprehensive property workflow system with listing categories, client requirements, and broker-side management features.',
    role: [
      'Structured the broker-first product concept',
      'Worked around property discovery, requirement capture, and matching flows',
      'Included marketplace and admin views for broader platform utility',
    ],
    features: [
      'Buy, sell, rent, and commercial property listings',
      'Client requirements management',
      'Property matching workflows',
      'Home services marketplace and wishlist support',
      'Admin dashboard and mandate handling',
    ],
    links: [],
    tags: ['Real Estate', 'Platform', 'Dashboard', 'Matching System'],
    photos: [
      { src: '/brokar_mitra_photos/image.png', caption: 'Broker Dashboard & Property Analytics' },
      { src: '/brokar_mitra_photos/image copy.png', caption: 'Property Listing Creation Workflows' },
      { src: '/brokar_mitra_photos/image copy 2.png', caption: 'Client Requirements Matching Engine' },
      { src: '/brokar_mitra_photos/image copy 3.png', caption: 'Home Services Marketplace Listings' },
      { src: '/brokar_mitra_photos/image copy 4.png', caption: 'Wishlist and Broker Management Console' },
    ],
    photoSlots: 5,
  },
  {
    number: '09',
    category: 'AI / DETECTION',
    title: 'AI Content Detector',
    location: 'Cloud Deployment',
    summary:
      'A scalable system for detecting AI-generated text and images using a mix of machine learning, cloud deployment, and a web-based front end.',
    goal: 'Build a practical detection system that can process user submissions in real time and run reliably in production.',
    approach:
      'Deployed a Flask-based backend on AWS EC2 with Gunicorn and Nginx, connected to a Vercel frontend, and integrated multiple models for text and image analysis.',
    role: [
      'Designed the ML-backed detection flow for both text and image content',
      'Handled cloud deployment on AWS EC2 with production-oriented tooling',
      'Connected web frontend interactions to detection APIs hosted remotely',
    ],
    features: [
      'Text detection with RoBERTa and statistical analysis such as perplexity and burstiness',
      'Image detection with EfficientNet, ViT, FFT-based checks, and metadata analysis',
      'Flask APIs for text and image prediction routes',
      'AWS EC2 deployment with Ubuntu, Gunicorn, Nginx, and Elastic IP',
      'Static frontend delivery through Vercel',
    ],
    links: [
      { label: 'GitHub', url: 'https://github.com/vedaant0303/ML-project-.git' },
      { label: 'Hosted Link', url: 'http://13.62.102.105/' },
    ],
    tags: ['Python', 'Flask', 'AWS EC2', 'RoBERTa', 'EfficientNet', 'ViT', 'Vercel'],
    photos: [
      { src: '/ai_content_detector_photos/image.png', caption: 'Text Input & Scanning Interface' },
      { src: '/ai_content_detector_photos/image copy.png', caption: 'AI Verification Score & Details' },
      { src: '/ai_content_detector_photos/image copy 2.png', caption: 'Deep Textual Plagiarism Check' },
      { src: '/ai_content_detector_photos/image copy 3.png', caption: 'Image Forgery & Deepfake Check' },
      { src: '/ai_content_detector_photos/image copy 4.png', caption: 'Metadata and Exif Verification' },
      { src: '/ai_content_detector_photos/image copy 5.png', caption: 'RoBERTa Prediction Output Report' },
    ],
    photoSlots: 6,
  },
];

export const achievements = [
  {
    number: '01',
    title: 'IEEE PUBLICATION',
    category: 'CONFERENCE PAPER | 2026',
    description:
      'Our research paper titled "Paripakvata: A Context-Aware Internet of Everything and Artificial Intelligence Integrated Solution for Holistic Pregnancy Care" has been successfully published in the IEEE Conference (IC3ET 2026). The project focuses on combining Artificial Intelligence (AI) and the Internet of Everything (IoE) to build a smart, context-aware system for holistic pregnancy care, improving both physical and emotional well-being.',
    quote: 'Grateful to my co-authors Akhila Bijja and Tejas Bhatankar, and our project guide Janisa Pereira for their constant guidance and support throughout this journey.',
    link: { label: 'IEEE Xplore', url: 'https://ieeexplore.ieee.org/document/11467388?denied=' },
    photos: [
      { src: '/ieee_publication_photos/image.png', caption: 'IEEE Publication' },
      { src: '/ieee_publication_photos/image copy.png', caption: 'Paper Details' },
    ],
  },
  {
    number: '02',
    title: 'BEST PAPER AWARD',
    category: 'IEEE INTERNATIONAL CONFERENCE | RESEARCH',
    description:
      'Honored to receive the prestigious Best Paper Award at the IC3ET 2026 conference. This work presents an AI-enabled maternal healthcare ecosystem that integrates Artificial Intelligence, the Internet of Everything (IoE), and mobile health technologies to provide personalized, secure, and continuous pregnancy support. The system aims to bridge critical gaps in current prenatal care by providing medical report analysis, intelligent diet recommendations, symptom monitoring, and emotional wellness support.',
    quote: "Recognizing our team's collective effort in AI-driven healthcare research. This achievement motivates me to build impactful solutions that make a real difference in people's lives.",
    link: { label: 'IEEE Xplore', url: 'https://ieeexplore.ieee.org/document/11467388?denied=' },
    photos: [
      { src: '/best_paper_award_photos/image.png', caption: 'Best Paper Award' },
      { src: '/best_paper_award_photos/image copy.png', caption: 'Award Ceremony' },
      { src: '/best_paper_award_photos/image copy 2.png', caption: 'Certificate' },
      { src: '/best_paper_award_photos/image copy 3.png', caption: 'Presentation' },
      { src: '/best_paper_award_photos/image copy 4.png', caption: 'With Jury' },
    ],
  },
  {
    number: '03',
    title: '1ST PRIZE — TECHBLITZ 2026',
    category: 'NATIONAL HACKATHON | COMPETITION',
    description:
      'Secured the 1st Prize at TechBlitz 2026, a National Level Project Showcase & Hackathon, for presenting our innovative AI & IoE integrated pregnancy care ecosystem, Paripakvata. The solution was highly commended by the jury for its real-world feasibility, technological innovation, and potential to improve prenatal outcomes.',
    quote: 'Bridging the gap between technological innovation and compassionate maternal healthcare.',
    photos: [
      { src: '/techblitz_2026_photos/image.png', caption: 'TechBlitz 2026' },
      { src: '/techblitz_2026_photos/image copy.png', caption: '1st Prize' },
      { src: '/techblitz_2026_photos/image copy 2.png', caption: 'Presenting' },
      { src: '/techblitz_2026_photos/image copy 3.png', caption: 'Team Photo' },
      { src: '/techblitz_2026_photos/image copy 4.png', caption: 'With Trophy' },
    ],
  },
  {
    number: '04',
    title: 'COPYRIGHT REGISTRATION',
    category: 'INTELLECTUAL PROPERTY | 2026',
    description:
      'Successfully filed and registered a Copyright Certificate under the Copyright Act, 1957 (Certificate No: SW-2026022687, Registered on 16/04/2026) for our software "Paripakvata". This copyright protects the proprietary algorithms, system architecture, and original software code developed for our AI and IoE pregnancy care innovation.',
    quote: 'Protecting and establishing intellectual property for ideas that drive social and medical impact.',
    photos: [
      { src: '/copyright_photos/image.png', caption: 'Copyright Certificate' },
      { src: '/copyright_photos/image copy.png', caption: 'Registration Details' },
    ],
  },
  {
    number: '05',
    title: '2ND PRIZE — VNPS 2026',
    category: 'NATIONAL PROJECT SHOWCASE | 2026',
    description:
      'Secured Second Place at Vidyavardhini’s National Level Project Showcase (VNPS 2026) out of numerous competing teams. Our project, Paripakvata, was presented and demonstrated to industry experts and academic judges, showcasing outstanding innovation, engineering design, and presentation execution.',
    quote: 'Proud to collaborate with group members Akhila Bijja, Tejas Bhatankar, and Sahil Dhavale on this successful showcase.',
    photos: [
      { src: '/vnps_photos/image.png', caption: 'VNPS Award' },
      { src: '/vnps_photos/image copy.png', caption: 'Prize Ceremony' },
      { src: '/vnps_photos/image copy 2.png', caption: 'Team Celebration' },
    ],
  },
];


export const education = [
  {
    number: '01',
    title: 'B.E. Computer Science and Data Science',
    institution: "Vidyavardhini's College of Engineering and Technology, Mumbai",
    meta: 'Currently pursuing, with Honors in Cybersecurity',
  },
  {
    number: '02',
    title: '12th Grade - Science',
    institution: 'Holy Family High School & Junior College',
    meta: 'Passed in 2023 | 65.5%',
  },
  {
    number: '03',
    title: '10th Grade',
    institution: 'Yashodham High School and Junior College, Goregaon (East)',
    meta: 'Passed in 2021 | 73.5%',
  },
];
