/* Edit this file to update the site. */
window.PORTFOLIO = {
  name: "Vinay Salgotra",
  initials: "VS",
  roles: ["AI & Robotics Expert", "Educator & Mentor","Software Developer", "AR Lens Creator"],
  tagline: "I work in AI and robotics, write code and mentor students to build things that matter.",
  location: "Based in Jammu & Kashmir, India",

  about:
    "I am a coder, digital creator and mentor based in Jammu & Kashmir. " +
    "I am an expert in AI and Robotics. " +
    "I have taught Computer Application in Government Degree Colleges. " +
    "I studied at the University of Jammu,I build with C, C++, Java, Python and Android, " +
    "and I am a director of TC98 Solutions Private Limited.",

  stats: [
    { value: 1, suffix: "st", label: "Place, National Skill Championship 2026 (mentor)" },
    { value: 4, suffix: "", label: "Languages: C, C++, Java, Python" },
    { value: 31, suffix: "", label: "Google certificates" }
  ],

  /* art: "circuit" | "code" | "phone" | "face". year and link are optional. */
  projects: [
    {
      title: "National Champions", type: "Mentoring", year: "2026", art: "circuit",
      colors: ["#ffd25f", "#4a2a9e"],
      summary: "In March 2026 I mentored the student team that won first place at the 10th National Skill Championship at IIT Delhi with their rescue-focused project.",
      stack: ["Mentoring", "Student team", "IIT Delhi"], link: ""
    },
    {
      title: "Code on GitHub", type: "Software", art: "code",
      colors: ["#35e0ff", "#1b2f8a"],
      summary: "My developer profile, focused on C, C++, Java and Python.",
      stack: ["C", "C++", "Java", "Python"], link: "https://github.com/vinaysalgotra"
    },
    {
      title: "Android Development", type: "Mobile", art: "phone",
      colors: ["#4dffb0", "#0d5c6e"],
      summary: "Building applications for Android.",
      stack: ["Android", "Java"], link: ""
    },
    {
      title: "AR Lenses", type: "Augmented reality", art: "face",
      colors: ["#ff5fd2", "#4b1670"],
      summary: "Custom augmented reality lenses created for Snapchat.",
      stack: ["Snapchat", "AR"], link: ""
    }
  ],

  marqueeTop: ["AI", "Robotics", "C","C++", "Java", "Python", "Android"],
  marqueeBottom: ["Mentoring", "Education", "AR lenses", "Digital creation"],

  /* Add level: 0-100 to a skill to show a bar. */
  skills: [
    { title: "AI & Robotics", text: "Expertise in artificial intelligence and robotics." },
    { title: "Teaching & Mentoring", text: "Guiding student teams from an idea to a project they can stand behind." },
    { title: "Software Development", text: "Writing software in C, C++, Java and Python, and building for Android." },
    { title: "AR & Digital Creation", text: "Making custom Snapchat lenses and other digital work." }
  ],

  journey: [
    { year: "Study", title: "University of Jammu", text: "Studied at the University of Jammu." },
    { year: "Teaching", title: "Government Degree Colleges", text: "Teaching experience in Computer Application." },
    { year: "Work", title: "Sebiz Finishing School", text: "Work experience in Android Technology, SAS Mohali, Punjab." },
    { year: "Create", title: "Developer & creator", text: "Coding, Android development and AR lenses." },
    { year: "Business", title: "TC98 Solutions", text: "Director of TC98 Solutions Private Limited." },
    { year: "2026", title: "National champions", text: "Mentored the first-place team at the 10th National Skill Championship, IIT Delhi." }
  ],

  /* featured: true shows a large badge card; the rest appear as small tiles.
     Optional: image (badge picture), preview (certificate picture) and pdf. */
  certificates: [
    { title: "Gemini Certified Faculty", url: "https://edu.google.accredible.com/39a5071c-9af0-4d78-9354-4b245aecef13", featured: true,
      image: "assets/gemini-faculty-badge.png", preview: "assets/gemini-faculty.png", pdf: "assets/gemini-faculty.pdf",
      credential: "assets/gemini-faculty-credential.json" },
    { title: "Google Certified Educator Level 2", url: "https://edu.google.accredible.com/b015b9ea-ad2a-457c-98b5-4fe60a2715ba", featured: true,
      image: "assets/educator-level-2-badge.png", preview: "assets/educator-level-2.png", pdf: "assets/educator-level-2.pdf" },
    { title: "Google Certified Educator Level 1", url: "https://edu.google.accredible.com/901967a4-d4b7-47d1-b814-586e964b65e8", featured: true,
      image: "assets/educator-level-1-badge.png", preview: "assets/educator-level-1.png", pdf: "assets/educator-level-1.pdf" },
    { title: "Gemini Certified Educator", url: "https://edu.google.accredible.com/4749bf4c-f618-47ea-9d61-55cd7908c8d9", featured: true,
      image: "assets/gemini-educator-badge.png", preview: "assets/gemini-educator.png", pdf: "assets/gemini-educator.pdf" },
    { title: "Gemini Certified University Student", url: "https://edu.google.accredible.com/524fd5cd-fc88-4df1-a740-077c3820f706", featured: true,
      image: "assets/gemini-university-student-badge.png", preview: "assets/gemini-university-student.png", pdf: "assets/gemini-university-student.pdf" },
    { title: "Introduction to Google NotebookLM", url: "https://edu.google.accredible.com/6eddb11e-0f41-4db8-b636-953ee0a79d74" },
    { title: "Create rubrics for assessments", url: "https://edu.google.accredible.com/6359cb18-1b6c-45a0-8957-04ac169a168b" },
    { title: "Create process-based assessments", url: "https://edu.google.accredible.com/7e69acaf-0c89-4051-abbc-d030fbf156f2" },
    { title: "Build student inquiry skills", url: "https://edu.google.accredible.com/faf0bbc9-c798-4387-bfe3-ec2aa56143fc" },
    { title: "Introduction to Vibe Coding with Gemini", url: "https://edu.google.accredible.com/d8a75bcc-462b-4c8b-ad3e-1057984e4c58" },
    { title: "Design assessments that capture student thinking", url: "https://edu.google.accredible.com/06c56672-3303-42c9-a568-7c7b2f31d208" },
    { title: "Adapt (level) materials to meet student needs", url: "https://edu.google.accredible.com/1281492e-e406-4a43-b9fe-6d5c388af2d0" },
    { title: "Remixing to gain deeper insights", url: "https://edu.google.accredible.com/823a5c2b-c010-4079-a486-b8b0acf868f5" },
    { title: "Evaluate resources and claims", url: "https://edu.google.accredible.com/a3a56fa8-7326-41e8-bc77-de39656d5df7" },
    { title: "Generate tailored scenarios", url: "https://edu.google.accredible.com/47081ac1-d59b-4bf3-8d58-6ed4c1a87cd1" },
    { title: "Remixing to gain deeper insights", url: "https://edu.google.accredible.com/984f8b9f-e479-419c-9a05-e4b24e24e150" },
    { title: "Visualize complex concepts through custom images", url: "https://edu.google.accredible.com/49951190-813d-451e-b1b7-c9d2fc72bd87" },
    { title: "Create a lesson plan and supporting materials", url: "https://edu.google.accredible.com/a01ffe8f-aa66-44dc-a83d-e6a82dfe909b" },
    { title: "Synthesize research findings", url: "https://edu.google.accredible.com/5b17157f-a6f2-4ed8-9631-e4cf4804ceb2" },
    { title: "Turn benchmark data into instructional strategies", url: "https://edu.google.accredible.com/e1a88e0c-6e40-4bed-bbbc-69b5584f45f0" },
    { title: "Design problem solving scenarios that encourage critical thinking", url: "https://edu.google.accredible.com/de405427-62d0-41b1-91fb-4beb7df9b39b" },
    { title: "Integrate your industry knowledge into your course", url: "https://edu.google.accredible.com/80d0320d-2f35-4e27-9c85-90afeb1feb7f" },
    { title: "Build just-in-time coaching", url: "https://edu.google.accredible.com/1ebf2c7b-c782-402b-a5f8-1ff42ce87a43" },
    { title: "Draft parent communications", url: "https://edu.google.accredible.com/183bc579-445d-4bf5-85f8-2e6b629b57f7" },
    { title: "Make research more accessible to students", url: "https://edu.google.accredible.com/dcee7efe-f621-447b-bdee-edc8c90aa639" },
    { title: "Create scaffolds to support reading comprehension", url: "https://edu.google.accredible.com/a9d60482-9fda-4b37-a693-502ac7187539" },
    { title: "Write better grants", url: "https://edu.google.accredible.com/4caae623-3e48-4fbe-aa7b-fcaf08182196" },
    { title: "Generate authentic scenarios from images/visuals", url: "https://edu.google.accredible.com/03bd2b7b-5a17-469b-a67c-142b4c31a12c" },
    { title: "Introduction to Gemini for Education", url: "https://edu.google.accredible.com/78f1c60d-5e7c-41f4-af2b-d905d28860cb" },
    { title: "Connect career readiness and course outcomes", url: "https://edu.google.accredible.com/86afba4f-5241-4aa3-8bfb-dc3b7c3a2c4b" },
    { title: "Create a role-play scenario", url: "https://edu.google.accredible.com/4fb146f9-86be-4de3-ad3d-d8a18e9dd8a8" }
  ],

  /* Other certificates, shown as groups that open. preview is the picture; pdf is optional. */
  collections: [
    { title: "KarmaYogi Bharat (iGOT)", items: [
      { title: "Large Language Models: Concepts and Applications, IIT Hyderabad (16 June)", preview: "assets/certs/karmayogi-large-language-models-16-june.jpg" },
      { title: "Large Language Models: Concepts and Applications, IIT Hyderabad (26 June)", preview: "assets/certs/karmayogi-large-language-models-concepts-and-applications-ii.jpg" },
      { title: "Fundamentals of Generative Artificial Intelligence, IIT Madras", preview: "assets/certs/karmayogi-fundamentals-of-generative-artificial-intelligence.jpg" },
      { title: "Introduction to Artificial Intelligence, IIT Madras", preview: "assets/certs/karmayogi-introduction-to-artificial-intelligence-iit-madras.jpg" },
      { title: "Core Areas of Artificial Intelligence, IIT Madras", preview: "assets/certs/karmayogi-core-areas-of-artificial-intelligence-iit-madras.jpg" },
      { title: "Artificial Intelligence for Investments, IIT Kanpur", preview: "assets/certs/karmayogi-artificial-intelligence-for-investments-iit-kanpur.jpg" },
      { title: "Responsible AI in the Generative AI Era, Fractal", preview: "assets/certs/karmayogi-responsible-ai-in-the-generative-ai-era-fractal.jpg" },
      { title: "Artificial Intelligence for Karmayogis", preview: "assets/certs/karmayogi-artificial-intelligence-for-karmayogis.jpg" },
      { title: "Artificial Intelligence and Elections", preview: "assets/certs/karmayogi-artificial-intelligence-and-elections.jpg" },
      { title: "AI for Capacity Building: Transforming Governance", preview: "assets/certs/karmayogi-ai-for-capacity-building-transforming-governance.jpg" },
      { title: "Integrated Technology Platforms", preview: "assets/certs/karmayogi-integrated-technology-platforms.jpg" },
      { title: "eLearning for a Billion People: Science and Technology", preview: "assets/certs/karmayogi-elearning-for-a-billion-people-science-and-technol.jpg" },
      { title: "Pariksha Karmayogi: Programme for Exam Officials, NTA", preview: "assets/certs/karmayogi-pariksha-karmayogi-programme-for-exam-officials-nt.jpg" },
      { title: "Webinar: AI to Revolutionize Governance and Society", preview: "assets/certs/karmayogi-webinar-ai-to-revolutionize-governance-and-society.jpg" },
      { title: "Karmayogi Talks: AI in Agriculture", preview: "assets/certs/karmayogi-karmayogi-talks-ai-in-agriculture.jpg" },
      { title: "Webinar: Technology Engagement Strategy for Quantum", preview: "assets/certs/karmayogi-webinar-technology-engagement-strategy-for-quantum.jpg" },
      { title: "Webinar: Sovereign AI", preview: "assets/certs/karmayogi-webinar-sovereign-ai.jpg" },
      { title: "Webinar: AI-enabled Predictive Maintenance of Civil Infrastructure", preview: "assets/certs/karmayogi-webinar-ai-enabled-predictive-maintenance-of-civil.jpg" }
    ] },
    { title: "DIKSHA · NCERT courses", items: [
      { title: "AI in Education", preview: "assets/certs/diksha-ai-in-education.jpg" },
      { title: "Robotics and AI in Education", preview: "assets/certs/diksha-robotics-and-ai-in-education.jpg" },
      { title: "Enhancing Mathematical Competency through AI", preview: "assets/certs/diksha-enhancing-mathematical-competency-through-ai.jpg" },
      { title: "Digital Tools and AI Strategies in Language Teaching", preview: "assets/certs/diksha-digital-tools-and-ai-strategies-in-language-teaching.jpg" },
      { title: "ICT for Teaching and Learning of Languages", preview: "assets/certs/diksha-ict-for-teaching-and-learning-of-languages.jpg" },
      { title: "Innovate & Lead: School Transformation Strategies", preview: "assets/certs/diksha-innovate-lead-school-transformation-strategies.jpg" },
      { title: "Ghost in the Machine: Self-Driving Threats", preview: "assets/certs/diksha-ghost-in-the-machine-self-driving-threats.jpg" },
      { title: "Cyber Crime", preview: "assets/certs/diksha-cyber-crime.jpg" },
      { title: "Cyber Hygiene Practices: Personal Digital Devices", preview: "assets/certs/diksha-cyber-hygiene-practices-personal-digital-devices.jpg" },
      { title: "Cyber Swachhta and Digital Citizenship", preview: "assets/certs/diksha-cyber-swachhta-and-digital-citizenship.jpg" },
      { title: "Safety in Cyberspace", preview: "assets/certs/diksha-safety-in-cyberspace.jpg" },
      { title: "Social Media Safety", preview: "assets/certs/diksha-social-media-safety.jpg" },
      { title: "Digital Wellness", preview: "assets/certs/diksha-digital-wellness.jpg" },
      { title: "Online Violence Against Children", preview: "assets/certs/diksha-online-violence-against-children.jpg" }
    ] },
    { title: "School Innovation Ambassador", items: [
      { title: "Innovation Ambassador Certificate (72 hours)", preview: "assets/certs/school-innovation-ambassador-certificate-72-hours.jpg" },
      { title: "Innovation Ambassador badge", preview: "assets/certs/school-innovation-ambassador-badge.jpg" },
      { title: "Design Thinking & Innovation", preview: "assets/certs/school-design-thinking-innovation.jpg" },
      { title: "Idea Generation & Hand-holding", preview: "assets/certs/school-idea-generation-hand-holding.jpg" },
      { title: "Entrepreneurship and Product Development", preview: "assets/certs/school-entrepreneurship-and-product-development.jpg" },
      { title: "Intellectual Property Rights", preview: "assets/certs/school-intellectual-property-rights.jpg" },
      { title: "Finance, Sales and HR", preview: "assets/certs/school-finance-sales-and-hr.jpg" }
    ] },
    { title: "India STEM Foundation · Robotics", items: [
      { title: "Introduction to Robotics & STEM", preview: "assets/certs/india-introduction-to-robotics-stem.jpg" },
      { title: "Autonomous Robot Racing Car", preview: "assets/certs/india-autonomous-robot-racing-car.jpg" },
      { title: "Motion Control and Display Integration", preview: "assets/certs/india-motion-control-and-display-integration.jpg" },
      { title: "Touch & Trigger Based Systems", preview: "assets/certs/india-touch-trigger-based-systems.jpg" },
      { title: "WRO Project & Design Iteration", preview: "assets/certs/india-wro-project-design-iteration.jpg" }
    ] },
    { title: "Intel AI For All", items: [
      { title: "AI Aware certificate", preview: "assets/certs/intel-ai-aware-certificate.jpg" },
      { title: "AI Appreciate certificate", preview: "assets/certs/intel-ai-appreciate-certificate.jpg" },
      { title: "AI Aware badge", preview: "assets/certs/intel-ai-aware-badge.jpg" },
      { title: "AI Appreciate badge", preview: "assets/certs/intel-ai-appreciate-badge.jpg" },
      { title: "I'm AI Sashakt badge", preview: "assets/certs/intel-i-m-ai-sashakt-badge.jpg" }
    ] },
    { title: "AWS & Microsoft", items: [
      { title: "AWS Exam Prep: Certified AI Practitioner", preview: "assets/certs/aws-aws-exam-prep-certified-ai-practitioner.jpg" },
      { title: "AWS Exam Prep Plan: Solutions Architect Associate", preview: "assets/certs/aws-aws-exam-prep-plan-solutions-architect-associate.jpg" },
      { title: "AWS Practice Question Set: Solutions Architect Associate", preview: "assets/certs/aws-aws-practice-question-set-solutions-architect-associate.jpg" },
      { title: "Introduction to Copilot for Startups, Simplilearn", preview: "assets/certs/aws-introduction-to-copilot-for-startups-simplilearn.jpg" }
    ] },
    { title: "Goyal Brothers Prakashan", items: [
      { title: "Computational Thinking & AI programme", preview: "assets/certs/goyal-computational-thinking-ai-programme.jpg" },
      { title: "Webinar: Individuals in Society, Class 9", preview: "assets/certs/goyal-webinar-individuals-in-society-class-9.jpg" },
      { title: "Webinar: Kaushal Bodh in the Classroom", preview: "assets/certs/goyal-webinar-kaushal-bodh-in-the-classroom.jpg" }
    ] },
    { title: "NASA Open Science 101", items: [
      { title: "Certificate of Achievement", preview: "assets/certs/nasa-certificate-of-achievement.jpg" },
      { title: "Open Science 101 badge", preview: "assets/certs/nasa-open-science-101-badge.jpg" }
    ] },
    { title: "More certificates", items: [
      { title: "Yuva AI for All, nasscom FutureSkills", preview: "assets/certs/more-yuva-ai-for-all-nasscom-futureskills.jpg" },
      { title: "Advanced Drone Technology", preview: "assets/certs/more-advanced-drone-technology.jpg" },
      { title: "Cyber Smart, Indian Cyber Crime Coordination Centre", preview: "assets/certs/more-cyber-smart-indian-cyber-crime-coordination-centre.jpg" },
      { title: "Cyber Security Quiz, MyGov Goa", preview: "assets/certs/more-cyber-security-quiz-mygov-goa.jpg" },
      { title: "Know more about DFPD quiz, MY Bharat", preview: "assets/certs/more-know-more-about-dfpd-quiz-my-bharat.jpg" },
      { title: "12th International Humanity Olympiad", preview: "assets/certs/more-12th-international-humanity-olympiad.jpg" },
      { title: "STEM Education for Teachers, upEducators (June)", preview: "assets/certs/more-stem-education-for-teachers-upeducators-june.jpg" },
      { title: "STEM Education for Teachers, upEducators (May)", preview: "assets/certs/more-stem-education-for-teachers-upeducators-may.jpg" }
    ] }
  ],

  /* Seminars, workshops and visits. tags are optional. */
  training: [
    { type: "Seminar", title: "Relevance of Collaborative Paradigms for Academia and Industry Knowledge Transfer" },
    { type: "Workshop", title: "Personality Development (WP'17)" },
    {
      type: "Industrial visits", title: "Mohali and Chandigarh IT Park",
      tags: ["Sebiz Square", "NetSmartz", "Cloud Smarts", "We Excel", "Startup Box", "Smarter e Learning", "CS Soft Solutions"]
    }
  ],

  email: "vinaysalgotra@gmail.com",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/vinaysalgotra/" },
    { label: "GitHub", url: "https://github.com/vinaysalgotra" },
    { label: "Snapchat", url: "https://www.snapchat.com/add/vinay_salgotra" }
  ]
};
