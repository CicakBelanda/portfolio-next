/**
 * Projects (PRD Section 4.4).
 *
 * Frontend data contract, Project (v1, Phase 5.1). Detail-page fields are
 * added to this contract in Phase 6.
 * @typedef {Object} Project
 * @property {string}   id           Stable unique key.
 * @property {string}   slug         Unique, URL-safe; used by /projects/[slug].
 * @property {string}   title
 * @property {string}   summary      Short description for the gallery card.
 * @property {string[]} categoryIds  One or more ProjectCategory ids; the first
 *                                   is the primary category.
 * @property {string[]} technologies Technologies and models used.
 * @property {{src: string, alt: string}|null} thumbnail  null = placeholder.
 * @property {"published"|"draft"} status  Only "published" is shown publicly.
 * @property {number}   order        Sort order, ascending.
 * @property {boolean}  isPlaceholder  true while any content is draft or
 *                                     incomplete; excluded from production.
 * @property {string|null} [year]    Project year as recorded in the source
 *                                   (additive, Rails migration). Stored only;
 *                                   not rendered yet.
 * @property {ProjectDetails} [details]  Optional detail-page content
 *                                     (Phase 6). Every field is optional;
 *                                     missing content is never invented.
 *
 * @typedef {Object} ProjectDetails
 * @property {string}   [context]        Where the work was done.
 * @property {string}   [overview]
 * @property {string}   [problem]
 * @property {string[]} [objectives]
 * @property {string}   [solution]       How the project addresses the problem
 *                                       (additive, Rails migration).
 * @property {string}   [role]
 * @property {string[]} [contributions]
 * @property {string[]} [implementation] Paragraphs on technical
 *                                       implementation and architecture.
 * @property {string[]} [features]
 * @property {{challenge: string, solution: string}[]} [challenges]
 * @property {{src: string, alt: string, caption: string}[]} [screenshots]
 * @property {{github?: string, demo?: string, appStore?: string}} [links]
 *                                       Real URLs only; missing links are
 *                                       hidden.
 *
 * Sources:
 * - Rails portfolio (Personal-Website-Rails, db/seeds.rb at HEAD): source of
 *   truth for every project except Poto. Titles, descriptions, roles,
 *   problem/solution, technical details, technologies, years, and GitHub
 *   links are carried over without new facts. Rails stored project images
 *   in Active Storage on the deployed server, not in the repository, so no
 *   thumbnails or screenshots could be migrated.
 * - Owner's resume (Apple Developer Academy @BINUS experience): context,
 *   contributions, and model figures for HoMoold and Petik.in, kept from the
 *   previous entries, and the Poto entry (formerly Vacato).
 * Years: the Rails years for HoMoold (2024), K-SINI and Petik.in (2025)
 * conflict with the resume, which places this work at the Academy (from
 * 2026-03). They are kept as recorded and are not rendered until confirmed.
 */
export const projects = [
  {
    // Not in the Rails project; from the owner's resume (formerly "Vacato",
    // renamed Poto by the owner).
    id: "poto",
    slug: "poto",
    title: "Poto",
    summary:
      "A personalized camera application. A computer vision pipeline integrating three models analyzes visual scenes and recommends optimal photography settings.",
    categoryIds: ["ai-ml", "ios"],
    technologies: ["FastViT", "Depth Anything V2", "DETR ResNet-50", "Computer Vision"],
    thumbnail: {
      src: "/images/projects/poto/thumbnail.png",
      alt: "Poto promo: Get photographed your way. Every time. An iPhone showing positioning guidance for the photographer",
    },
    status: "published",
    order: 1,
    isPlaceholder: true,
    details: {
      context: "Apple Developer Academy @BINUS",
      role: "Architected the computer vision pipeline.",
      implementation: [
        "The computer vision pipeline integrates three models: FastViT, Depth Anything V2, and DETR ResNet-50 Segmentation. Together they analyze visual scenes so the app can recommend optimal photography settings.",
      ],
    },
  },

  {
    id: "homoold",
    slug: "homoold",
    title: "HoMoold",
    summary:
      "Indoor mold risk detection and assessment for second-hand property seekers — an on-device iOS app that turns environmental readings and visual checks into a clear, decision-ready risk report.",
    categoryIds: ["ios", "ai-ml"],
    technologies: ["Swift", "SwiftUI", "Core ML", "Random Forest", "YOLO", "LiDAR"],
    thumbnail: {
      src: "/images/projects/homoold/thumbnail.png",
      alt: "HoMoold indoor mold detection flow on iPhone: scan mold, mold report, report detail, and saved rooms",
    },
    status: "published",
    order: 2,
    year: "2024",
    isPlaceholder: false,
    details: {
      context: "Apple Developer Academy @BINUS",
      problem:
        "Home buyers and renters have no quick, trustworthy way to gauge indoor mold risk before committing. Professional inspections are slow and costly, and generic advice ignores a property's actual environmental conditions.",
      objectives: ["Support indoor mold-risk prevention."],
      solution:
        "HoMoold runs entirely on-device: it captures environmental inputs and on-device ML predictions, then presents a real-time risk assessment with visual indicators a non-expert can act on — including clear guidance on what to ask a seller or landlord.",
      role: "iOS Developer & ML Engineer",
      contributions: [
        "Developed a Random Forest classification model for mold-growth risk assessment.",
        "Developed a YOLO-based mold area detection model integrated with LiDAR.",
      ],
      implementation: [
        "Built in SwiftUI with a Core ML model for on-device inference. Environmental signals are gathered through CoreLocation and device sensors; predictions run locally for privacy and instant feedback. Native iOS implementation with a focus on accessible, decision-oriented visual indicators (red-flag / remediate / walk-away framing).",
        "Risk assessment uses a Random Forest classification model trained on 2,400+ synthetic samples, reaching 93% accuracy.",
        "Mold areas are detected with a YOLO-based model integrated with LiDAR and trained on 500+ mold samples.",
      ],
      links: { github: "https://github.com/CicakBelanda/HoMoold" },
    },
  },
  {
    id: "k-sini",
    slug: "k-sini",
    title: "K-SINI",
    summary:
      "Indoor navigation for large venues — checkpoint-based turn-by-turn guidance with a live compass and haptic feedback.",
    categoryIds: ["ios"],
    technologies: ["SwiftUI", "MapKit", "CoreLocation", "CoreHaptics"],
    thumbnail: {
      src: "/images/projects/k-sini/thumbnail.png",
      alt: "K-SINI promo showing an iPhone with step-by-step indoor station navigation, described as an app that helps commuters navigate stations",
    },
    status: "published",
    order: 3,
    year: "2025",
    isPlaceholder: false,
    details: {
      problem:
        "Indoor spaces such as campuses, malls and transit hubs lack reliable GPS, so people get lost with no turn-by-turn help.",
      solution:
        "K-SINI uses checkpoint-based routing with CoreLocation positioning, MapKit rendering and a live compass for orientation, plus CoreHaptics feedback at each turn so guidance keeps working without the user constantly looking at the screen.",
      role: "iOS Developer",
      implementation: [
        "SwiftUI UI over MapKit annotations and routes. CoreLocation drives location detection and checkpoint proximity; a live compass view orients the user; CoreHaptics delivers discrete turn signals for eyes-free navigation.",
      ],
      links: { github: "https://github.com/CicakBelanda/K-SINI" },
    },
  },
  {
    id: "petik-in",
    slug: "petik-in",
    title: "Petik.in",
    summary:
      "A guitar learning companion that uses computer vision to analyze playing in real time and give actionable feedback.",
    categoryIds: ["ios", "ai-ml"],
    technologies: ["SwiftUI", "Computer Vision", "On-device ML", "Hand-Pose Classification"],
    thumbnail: {
      src: "/images/projects/petik-in/thumbnail.png",
      alt: "Petik.in promo, your pocket guitar coach, with iPhone screens of the song list and key selection",
    },
    status: "published",
    order: 4,
    year: "2025",
    isPlaceholder: false,
    details: {
      context: "Apple Developer Academy @BINUS",
      problem:
        "Self-taught guitarists struggle to know whether their technique and timing are correct without a teacher present.",
      solution:
        "Petik.in watches the player through the camera, runs on-device computer vision to assess performance, and returns real-time feedback on form and timing so learners can correct mistakes as they play.",
      role: "iOS Developer & ML Engineer",
      contributions: ["Built a hand-pose classification model for the application."],
      implementation: [
        "SwiftUI camera integration feeding an on-device ML / computer-vision pipeline for performance analysis and real-time feedback. Inference runs locally for low latency and privacy.",
        "The hand-pose classification model recognizes 7+ guitar chords and was trained on a dataset of 1,000+ hand-pose samples.",
      ],
      links: { github: "https://github.com/CicakBelanda/Petik.in" },
    },
  },
  {
    // Content provided by the owner (2026-12-03).
    id: "flippa77",
    slug: "flippa77",
    title: "FLIPPA77",
    summary:
      "A native iOS matching card game built with SwiftUI, featuring interactive gameplay, animations, and a polished mobile experience.",
    categoryIds: ["ios"],
    technologies: ["Swift", "SwiftUI", "Xcode", "iOS", "Game Logic", "Animation"],
    thumbnail: {
      src: "/images/projects/flippa77/thumbnail.png",
      alt: "FLIPPA77 promo: an iOS memory card game, with iPhone screens of the start menu and a game board",
    },
    status: "published",
    order: 5,
    year: "2025",
    isPlaceholder: false,
    details: {
      overview:
        "FLIPPA77 is a native iOS matching card game designed around a simple but engaging memory-based gameplay loop. The application was built with SwiftUI, focusing on responsive interactions, smooth animations, and a clean interface that delivers a cohesive gaming experience on iOS.",
      problem:
        "A simple matching-card concept needed to be transformed into an engaging mobile experience while maintaining intuitive interactions and a polished visual interface.",
      solution:
        "Designed and developed a native iOS implementation using SwiftUI, combining game-state management with interactive card mechanics and animations to create a responsive and enjoyable gameplay experience.",
      role: "iOS Developer",
      contributions: [
        "Delivered a functional native iOS game with interactive card matching mechanics and animated gameplay interactions.",
      ],
      implementation: [
        "Developed the application natively using Swift and SwiftUI. Implemented the core matching-game logic, card state management, user interactions, and animated transitions while structuring the application to provide a responsive and maintainable iOS experience.",
      ],
      links: { github: "https://github.com/CicakBelanda/Flippa77" },
    },
  },
  {
    id: "pacman-reimagined",
    slug: "pacman-reimagined",
    title: "Pacman Reimagined",
    summary:
      "A Java-based arcade game project that combines object-oriented programming with AI-driven gameplay mechanics.",
    categoryIds: ["software-dev"],
    technologies: ["Java", "LibGDX", "MySQL", "Gradle"],
    thumbnail: {
      src: "/images/projects/pacman-reimagined/thumbnail.png",
      alt: "Pacman Reimagined start menu with Play, Highscore, and Exit buttons on a retro grid background",
    },
    status: "published",
    order: 6,
    year: "2024",
    isPlaceholder: false,
    details: {
      overview:
        "Pacman Reimagined is a remake of the classic arcade game developed using Java and LibGDX. The project applies object-oriented programming principles to structure game entities, gameplay mechanics, and interactions while integrating persistent data storage for player information and high scores.",
      problem:
        "The project required recreating a familiar arcade gameplay experience while maintaining a structured and extensible software architecture.",
      solution:
        "Developed a Pacman-inspired game using object-oriented programming principles and LibGDX. Gameplay components were organized into reusable entities and systems, while MySQL provided persistent storage for player records and high scores.",
      role: "Game Developer",
      implementation: [
        "Implemented the game using Java and LibGDX with object-oriented architecture for game entities and gameplay logic. MySQL was integrated to store player names and high-score information, while Gradle was used for dependency management and project builds.",
      ],
      links: { github: "https://github.com/CicakBelanda/Pacman-Reimaginated-LibGDX" },
    },
  },
  {
    id: "suma-ai",
    slug: "suma-ai",
    title: "SUMA AI",
    summary:
      "An end-to-end AI summarization system that transforms long-form news articles and video content into concise, structured summaries.",
    categoryIds: ["ai-ml", "software-dev"],
    technologies: ["Python", "PyTorch", "BART", "Transformers", "OpenAI Whisper"],
    thumbnail: {
      src: "/images/projects/suma-ai/thumbnail.png",
      alt: "SUMA AI home screen with News and Video modes, a news URL field, and a Summarize button",
    },
    status: "published",
    order: 7,
    year: "2025",
    isPlaceholder: false,
    details: {
      overview:
        "SUMA AI is an AI-powered content summarization system designed to process both text-based news articles and video content. The system integrates OpenAI Whisper for automatic speech-to-text transcription and a fine-tuned BART transformer model for abstractive summarization. The complete NLP pipeline covers content preprocessing, transcription, model inference, and structured summary generation.",
      problem:
        "Long-form news articles and video content require significant time to consume and process. Video content also requires an additional transcription step before it can be analyzed or summarized automatically.",
      solution:
        "Developed an end-to-end AI summarization pipeline capable of handling both text and video inputs. OpenAI Whisper was used for automatic speech-to-text transcription, while a fine-tuned BART transformer generated concise, context-aware abstractive summaries. The components were integrated into a unified backend pipeline for automated content processing.",
      role: "Machine Learning & Back-End Developer",
      implementation: [
        "Built an end-to-end NLP pipeline capable of processing multiple content formats. OpenAI Whisper was integrated to transcribe video audio into text, while a fine-tuned BART transformer model generated abstractive summaries from long-form content. The backend pipeline handles preprocessing, transcription, model inference, and structured summary generation.",
      ],
      links: { github: "https://github.com/CicakBelanda/SUMA-AI-Deep-Learning-Final-Project" },
    },
  },
  {
    id: "diddysec",
    slug: "diddysec",
    title: "DiddySec",
    summary:
      "A real-time network monitoring system that analyzes network traffic to detect potential DDoS attacks using machine learning.",
    categoryIds: ["ai-ml", "software-dev"],
    technologies: ["Python", "scikit-learn", "XGBoost", "TShark", "Flask", "SvelteKit"],
    thumbnail: {
      src: "/images/projects/diddysec/thumbnail.jpeg",
      alt: "DiddySec dashboard showing a critical threat alert, network threat trends, traffic charts, and detection history",
    },
    status: "published",
    order: 8,
    year: "2025",
    isPlaceholder: false,
    details: {
      overview:
        "DiddySec is a network security monitoring tool designed to detect suspicious network traffic and potential DDoS attacks. The system combines packet capture, traffic analysis, and machine learning to identify abnormal network behavior and present monitoring results through a web interface.",
      problem:
        "Traditional network monitoring can make it difficult to identify abnormal traffic patterns quickly, particularly when large volumes of network traffic need to be analyzed in real time.",
      solution:
        "Built a monitoring pipeline that captures network packets, extracts traffic characteristics, and applies machine learning-based anomaly detection. The resulting information is presented through a web-based monitoring dashboard.",
      role: "Machine Learning & Front-End Developer",
      implementation: [
        "Implemented a network traffic monitoring pipeline using TShark for packet capture and preprocessing. Machine learning models, including XGBoost, were integrated into the detection workflow, with Flask providing backend services and SvelteKit supporting the monitoring interface.",
      ],
      links: { github: "https://github.com/CicakBelanda/DiddySec-AI-Based-DDoS-Detector" },
    },
  },
  {
    id: "suntik-in",
    slug: "suntik-in",
    title: "Suntik.In",
    summary:
      "A cloud-based immunization management platform designed to manage vaccination records and scheduling using AWS services.",
    categoryIds: ["data-science"],
    technologies: ["Amazon Web Services", "Cloud Computing"],
    thumbnail: {
      src: "/images/projects/suntik-in/thumbnail.png",
      alt: "Suntik.In cloud architecture diagram of AWS services connecting clients, operations, and security teams",
    },
    status: "published",
    order: 9,
    year: "2025",
    isPlaceholder: false,
    details: {
      overview:
        "Suntik.In is a cloud-based immunization management system designed to improve the management of vaccination records and schedules. The system leverages cloud infrastructure and database technologies to provide centralized access to immunization information while supporting scalable data management.",
      problem:
        "Immunization records and schedules can become difficult to manage when information is distributed across different systems and requires reliable access at scale.",
      solution:
        "Designed a centralized cloud-based immunization management system using AWS infrastructure to support vaccination records, scheduling, and data access.",
      role: "Data Scientist",
      implementation: [
        "Designed a cloud-based architecture for managing immunization records and scheduling. The system focuses on centralized data management, scalable infrastructure, secure access, and supporting analytics for healthcare-related information.",
      ],
      links: {
        github:
          "https://github.com/CicakBelanda/Suntik.In-Cloud-Based-Immunization-Management-System-AWS",
      },
    },
  },
  {
    id: "hdi-indonesia-2024",
    slug: "hdi-indonesia-2024",
    title: "Human Development Index (HDI) in Indonesia 2024",
    summary:
      "A data analysis and visualization project exploring regional disparities and human development trends across Indonesia.",
    categoryIds: ["data-science"],
    technologies: ["R", "R Markdown", "Plotly"],
    thumbnail: {
      src: "/images/projects/hdi-indonesia-2024/thumbnail.png",
      alt: "Research poster titled Human Development Index (HDI) in Indonesia 2024 with key education, health, and income indicators",
    },
    status: "published",
    order: 10,
    year: "2025",
    isPlaceholder: false,
    details: {
      overview:
        "This project examines Indonesia's Human Development Index using regional socioeconomic data. The analysis combines data collection, preprocessing, exploratory analysis, and visualization to investigate differences in education, income, and health indicators across Indonesian provinces.",
      problem:
        "Indonesia's human development outcomes vary across regions, making it difficult to understand disparities using a single national-level indicator.",
      solution:
        "Analyzed provincial-level HDI data and related socioeconomic indicators to identify regional patterns in education, health, and income. The results were transformed into visual insights to make regional differences easier to interpret.",
      role: "Data Analyst",
      implementation: [
        "Collected and consolidated data from multiple online sources, performed data cleaning and preprocessing, and analyzed regional HDI indicators. Findings were presented through an analytical poster using R and R Markdown.",
      ],
      links: { github: "https://github.com/CicakBelanda/Human-Development-Index-Indonesia-2024" },
    },
  },
  {
    id: "bank-marketing-campaign",
    slug: "bank-marketing-campaign",
    title: "Performance Evaluation of Bank's Marketing Campaign",
    summary:
      "A data mining and visualization project analyzing customer responses to evaluate the effectiveness of a bank's marketing campaign.",
    categoryIds: ["data-science"],
    technologies: ["R", "R Markdown", "Plotly"],
    thumbnail: {
      src: "/images/projects/bank-marketing-campaign/thumbnail.png",
      alt: "Bar chart showing clients who subscribed spoke significantly longer on calls, 557.6 versus 223 seconds on average",
    },
    status: "published",
    order: 11,
    year: "2025",
    isPlaceholder: false,
    details: {
      overview:
        "This project analyzes customer and campaign data to identify factors associated with marketing outcomes. Data mining techniques were combined with statistical analysis and interactive visualization to uncover customer response patterns and generate actionable insights for future campaigns.",
      problem:
        "The bank needed to understand which customer characteristics and previous interactions were associated with successful marketing campaign responses.",
      solution:
        "Analyzed campaign data using data mining techniques and interactive visualizations to identify customer behavior patterns. The analysis focused on factors related to subscription outcomes and previous customer interactions.",
      role: "Data Analyst",
      implementation: [
        "Performed data preprocessing, exploratory analysis, customer segmentation and visualization using R. Interactive Plotly visualizations were used to examine subscription behavior and compare campaign outcomes across customer characteristics.",
      ],
      // No repository link in the source.
    },
  },
  {
    id: "neurolens",
    slug: "neurolens",
    title: "NeuroLens",
    summary:
      "A machine learning application that predicts personality types from behavioral traits using Support Vector Machine classification.",
    categoryIds: ["ai-ml", "software-dev"],
    technologies: ["Python", "scikit-learn", "SVM", "Streamlit", "Pandas"],
    thumbnail: {
      src: "/images/projects/neurolens/thumbnail.png",
      alt: "NeuroLens welcome screen, a smart personality and behavioral analysis tool",
    },
    status: "published",
    order: 12,
    year: "2025",
    isPlaceholder: false,
    details: {
      overview:
        "NeuroLens is a Python and Streamlit-based personality assessment application that uses behavioral trait data to predict personality types. The system applies a Support Vector Machine (SVM) classifier and provides the prediction through an interactive web interface.",
      problem:
        "Personality assessment can require manual interpretation of behavioral characteristics, making the process time-consuming and difficult to scale.",
      solution:
        "Developed a machine learning classification system that maps behavioral traits to personality predictions using an SVM model. The trained model was integrated into a Streamlit application to provide an accessible interface for real-time assessment.",
      role: "Machine Learning Developer",
      implementation: [
        "Developed a classification pipeline using behavioral trait data, including data preprocessing, model training, evaluation, and integration into a Streamlit interface for interactive personality prediction.",
      ],
      links: {
        github:
          "https://github.com/CicakBelanda/NeuroLens-Behavioral-Trait-Based-Personality-Detection",
      },
    },
  },];
