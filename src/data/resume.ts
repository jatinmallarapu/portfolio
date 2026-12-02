export const resumeData = {
  name: "Jatin Mallarapu",
  title: "AI / Machine Learning Engineer",
  location: "Lubbock, TX",
  phone: "+1(806)-544-0585",
  email: "jatinmallarapu27@gmail.com",
  linkedin: "https://www.linkedin.com/in/jatinmallarapu",
  github: "https://github.com/jatinmallarapu",
  leetcode: "https://leetcode.com/u/Jatin__2003/",
  summary: "AI/ML Engineer with 4+ years of experience designing, building, and deploying production-grade machine learning and generative AI systems across banking, healthcare, telecom, and fintech domains. Proven track record of reducing model deployment time by 35%, improving prediction accuracy by up to 18%, and cutting infrastructure costs by 20% through automated MLOps pipelines. Deep expertise in AWS, Azure, GCP, Docker, Kubernetes, CI/CD, and MLflow, with a strong focus on scalable model monitoring, Generative AI, and enterprise-grade AI infrastructure.",
  skills: {
    "Languages": ["Python", "SQL", "Bash/Shell Scripting", "PySpark", "Java", "Scala"],
    "Machine Learning": ["Scikit-learn", "XGBoost", "LightGBM", "Supervised & Unsupervised Learning", "Feature Engineering", "Model Optimization", "Hyperparameter Tuning"],
    "Deep Learning": ["TensorFlow", "PyTorch", "Keras", "CNN", "RNN", "LSTM", "Transformers"],
    "Generative AI & LLMs": ["LLMs", "Hugging Face", "LangChain", "OpenAI APIs", "Prompt Engineering", "Fine-Tuning", "PEFT/LoRA", "Quantization", "Distributed Training"],
    "Agentic AI": ["AI Agents", "Multi-Agent Systems", "Retrieval-Augmented Generation (RAG)", "RAG Architecture", "Vector Search", "Semantic Search", "Knowledge Graphs"],
    "NLP & Computer Vision": ["BERT", "GPT", "spaCy", "NLTK", "Named Entity Recognition (NER)", "Sentiment Analysis", "OpenCV", "YOLO", "Object Detection", "OCR"],
    "Vector Databases": ["FAISS", "Pinecone"],
    "Data Engineering": ["Apache Spark", "ETL/Data Pipelines", "Apache Airflow", "Data Warehousing", "Big Data Technologies"],
    "API & Deployment": ["FastAPI", "Flask", "REST APIs", "Model Serving", "Real-Time & Batch Inference", "Docker", "Kubernetes", "Microservices", "Event-Driven Architecture", "Spring Boot"],
    "MLOps & LLMOps": ["MLflow", "Kubeflow", "CI/CD Pipelines", "Feature Store", "Model Registry", "Data Versioning", "Model Monitoring", "A/B Testing"],
    "Cloud Platforms": ["AWS (SageMaker, S3, Lambda)", "Google Cloud Platform (Vertex AI)", "Microsoft Azure (Azure ML)"],
    "Databases": ["MySQL", "PostgreSQL", "MongoDB", "NoSQL Databases"],
    "Visualization & Analytics": ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Tableau", "Power BI", "Jupyter Notebook"],
    "Governance & Leadership": ["Explainable AI (XAI)", "Responsible AI", "AI Governance", "System Design", "Solution Architecture", "Agile/Scrum", "Stakeholder Management", "Technical Leadership"]
  },
  experience: [
    {
      role: "Senior AI/ML Engineer",
      company: "U.S. Bank",
      location: "Irving, TX",
      period: "Sep 2025 -- Present"
    },
    {
      role: "Machine Learning Engineer",
      company: "Steward Health Care",
      location: "Dallas, TX",
      period: "Feb 2025 -- Aug 2025"
    },
    {
      role: "Data Scientist",
      company: "BT Group",
      location: "Bangalore, India",
      period: "Jun 2023 -- Jun 2024"
    },
    {
      role: "Data Scientist",
      company: "Razorpay",
      location: "Bangalore, India",
      period: "Jan 2022 -- May 2023"
    }
  ],
  projects: [
    {
      title: "Dispute Agent Evaluations",
      url: "https://github.com/jatinmallarapu/DisputeAgentEvaluations",
      description: "An evaluation-first card-dispute triage agent: the model proposes a structured recommendation, while deterministic evidence guards and regression gates control whether it can proceed. Uses synthetic cases and does not execute payments.",
      tech: ["Python", "FastAPI", "Evaluation", "Guardrails"]
    },
    {
      title: "Revenue Operations Copilot",
      url: "https://github.com/jatinmallarapu/RevenueOperationsCopilot",
      description: "A revenue-team workbench for cited account research, evidence-backed CRM updates and customer-health views. A human reviews and approves every proposed notes-to-CRM change.",
      tech: ["Python", "LangGraph", "DuckDB", "React"]
    },
    {
      title: "MR Sentinel",
      url: "https://github.com/jatinmallarapu/mr-sentinel",
      description: "A multi-agent merge-request review workflow for self-hosted vLLM or SGLang, with GitLab DevSecOps integration, changed-line citation checks and an evaluation gate. Model comparison remains pending GPU evaluation.",
      tech: ["Python", "GitLab", "vLLM", "SGLang"]
    },
    {
      title: "Attention Acceleration Bench",
      url: "https://github.com/jatinmallarapu/attention-accel-bench",
      description: "Triton kernels and reproducible GPU measurements for transformer attention, RMSNorm and KV-cache strategies, checked against reference implementations.",
      tech: ["PyTorch", "Triton", "CUDA", "Benchmarking"]
    },
    {
      title: "StreetDelta",
      url: "https://github.com/jatinmallarapu/StreetDelta",
      description: "A Chicago map-review prototype that triangulates street-level camera bearings, compares candidate features with a map baseline and serves a ranked review queue. Real-world perception metrics remain pending.",
      tech: ["Python", "FastAPI", "PostGIS", "MapLibre"]
    },
    {
      title: "Valhall Ops Copilot",
      url: "https://github.com/jatinmallarapu/ValhallOperationsCopilot",
      description: "An evidence-first industrial operations assistant with LangGraph specialists and a React workspace. The demo uses generated signals and synthetic procedures; live Cognite Data Fusion access is not verified.",
      tech: ["Python", "LangGraph", "React", "Cognite SDK"]
    }
  ],
  education: [
    {
      degree: "Master of Science in Computer Science",
      university: "Texas Tech University, Lubbock, Texas",
      period: "Aug 2024 - May 2026",
      gpa: "3.8/4.0"
    },
    {
      degree: "B.Tech in Computer Science and Engineering with Specialization in AI",
      university: "Vellore Institute of Technology, Amaravati, Andhra Pradesh",
      period: "Sept 2020 - Jun 2024",
      gpa: "8.75/10.0"
    }
  ],
  certifications: [
    {
      name: "AWS Certified Machine Learning – Specialty",
      description: "Demonstrates expertise in building, training, tuning, and deploying scalable machine learning models on Amazon Web Services (AWS)."
    },
    {
      name: "Microsoft Certified: Azure AI Engineer Associate",
      description: "Validates ability to design and implement AI solutions on Microsoft Azure, including natural language processing, speech, computer vision, and generative AI."
    }
  ],
  awards: [
    {
      name: "UWC Paul Whitfield Horn Graduate Fellowship",
      description: "Awarded in recognition of academic excellence and potential for professional growth, providing financial support and tuition waiver for the 2025-2026 academic year to encourage full-time graduate study and engagement in scholarly and professional development activities at Texas Tech University."
    },
    {
      name: "Department of Computer Science Scholarship",
      description: "Awarded by the Department of Computer Science at Texas Tech University in recognition of academic achievements, providing $1,000 in financial support, split evenly over the fall and spring semesters of the 2025-2026 academic year to encourage continued full-time graduate study and engagement in scholarly activities at Texas Tech University."
    },
    {
      name: "Engineering Clinics Certificate of Merit",
      description: "Awarded the \"Best Project Award\" for securing a position in the top 10 among 500 participating teams at VIT-AP University. Recognized for the successful demonstration of the project \"Driver Drowsiness Detection\" during the Winter 2022--23 semester, showcasing technical excellence in engineering innovation and collaborative project development."
    }
  ],
  publications: [
    {
      title: "Detecting Plastic Covers with Computer Vision and Raspberry Pi for the Protection of Cows",
      description: "Accepted for oral presentation at the 2nd International Conference on Algorithms and Computational Theory for Engineering Applications (ICACTEA 2025), organized by Aditya University. The study focuses on developing real-time embedded systems to enhance environmental safety and livestock protection."
    }
  ]
};
