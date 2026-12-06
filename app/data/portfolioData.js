/**
 * PORTFOLIO DATA — NEELAM GANGADHARA GANNIBABU (GD)
 * ---------------------------------------------------------------------------
 * Structured directly from GD's resume across 7 enterprise ML/GenAI/MLOps
 * client engagements, Celebal Technologies experience, certifications, and
 * technical stack.
 */

export const PROFILE = {
  monogram: "GD",
  shortName: "Neelam Gangadhara",
  fullName: "Neelam Gangadhara Gannibabu",
  kicker: "DATA SCIENCE · MLOPS · GENAI",
  rolePill: "SENIOR DATA SCIENTIST · MLOPS · GENAI",
  headlineLead:
    "I build production machine learning systems across Manufacturing, Energy, and Supply Chain — time-series forecasting, classical ML, GenAI reasoning, and scalable PySpark MLOps.",
  email: "gangadharneelam07@gmail.com",
  phone: "+91 9398656511",
  linkedin: "https://www.linkedin.com/in/gangadhara-neelam",
  github: "https://github.com/GangadharNeelam",
  domain: "gangadharneelam.com",
  location: "Jaipur / Hyderabad, India",
  heroKpis: [
    { value: "4+ yrs", label: "Applied AI & ML in production" },
    { value: "7 systems", label: "Forecasting, IoT & GenAI builds" },
    { value: "Databricks", label: "Certified ML Professional" },
  ],
};

export const PROJECTS = [
  {
    slug: "seeds-demand-forecasting",
    num: "01",
    title: "Seeds Demand Forecasting",
    client: "Syngenta",
    status: "Production",
    role: "Senior Data Scientist",
    group: "forecasting",
    categories: ["forecasting", "mlops"],
    featured: true,
    spotlight: true,
    eyebrow: "PRODUCTION FORECASTING · FEATURE STORE · SYNGENTA",
    shortSummary:
      "End-to-end North American seed demand forecasting across Bronze-to-Silver pipelines, Databricks Feature Tables, segmented Optuna-tuned models, automated DABs CI/CD, and a production Streamlit app for planning teams.",
    stack: [
      "Python",
      "PySpark",
      "Databricks",
      "Databricks Asset Bundles",
      "MLflow",
      "Optuna",
      "Streamlit",
      "GitLab",
    ],
    metrics: [
      { value: "North America", label: "Seed varieties covered" },
      { value: "Zero-touch", label: "Dev → Prod DABs CI/CD" },
      { value: "Production", label: "Live Databricks App" },
    ],
    problem:
      "Production planning teams lacked reliable demand visibility across seed varieties in North America, creating costly dead stock in over-supplied regions and lost revenue where demand spiked unexpectedly.",
    whatIBuilt: [
      "Engineered the full Bronze-to-Silver data pipeline unifying historical sales, product properties, weather records, and geospatial datasets with automated data transformations and quality checks.",
      "Conducted deep regional EDA to uncover seasonal demand cycles and geographic patterns, translating findings into a reusable feature store in Databricks Feature Tables shared seamlessly across training and inference.",
      "Segmented seed varieties by regional demand behaviour and trained dedicated regression models per segment, optimizing hyperparameters with Optuna while tracking every run and artifact in Unity Catalog via MLflow.",
      "Architected full CI/CD promotion using Databricks Asset Bundles (DABs) so validated models promote automatically from Dev to Production workspaces with zero manual handoffs.",
      "Shipped a production Streamlit consumption layer on Databricks Apps enabling business planning teams to explore demand forecasts and monitor model accuracy directly.",
    ],
    impact:
      "Replaced fragmented manual planning estimates with an automated, transparent forecasting platform actively used by Syngenta planning teams to align inventory with real regional demand.",
    note: "Built as an enterprise production engagement for Syngenta; proprietary datasets and internal forecast figures remain confidential.",
  },
  {
    slug: "shipment-date-prediction",
    num: "02",
    title: "Shipment Date Prediction + LLM Reasoning",
    client: "Petronus Lubricants",
    status: "MVP",
    role: "Data Scientist",
    group: "genai",
    categories: ["genai", "forecasting"],
    featured: true,
    spotlight: false,
    eyebrow: "SUPPLY CHAIN ML · GENAI EXPLAINABILITY · PETRONUS LUBRICANTS",
    shortSummary:
      "Replaced a 100%+ error statistical baseline with quadrant-segmented Azure ML models, bias-corrected daily Azure Function inference, and a GPT-4o-mini reasoning layer explaining every predicted date in plain English.",
    stack: [
      "Python",
      "Azure Machine Learning",
      "GPT-4o-mini",
      "MLflow",
      "Azure Functions",
      "Logic Apps",
      "ADLS",
    ],
    metrics: [
      { value: "100%+ → Low", label: "Holdout error reduction" },
      { value: "~40 warehouses", label: "Production scaling target" },
      { value: "GPT-4o-mini", label: "Plain-English reasoning" },
    ],
    problem:
      "Petronus Lubricants relied on basic statistical heuristics to estimate customer shipment dates, resulting in 100%+ forecast errors, chronic over-prediction, and low confidence across customer support teams.",
    whatIBuilt: [
      "Built an Azure Logic App ingesting supply-chain files from SharePoint into ADLS, establishing a clean Medallion architecture and relational data model connecting inventory, production schedules, external purchase orders, and STOs.",
      "Performed SKU quadrant analysis by volume and shipment volatility to cluster tractable patterns, training dedicated regression models per quadrant tracked end-to-end with MLflow in Azure ML.",
      "Engineered the inference pipeline with systematic bias-correction logic and deterministic business rule guardrails layered cleanly over model outputs.",
      "Integrated a few-shot GPT-4o-mini LLM reasoning layer that reads input supply-chain signals alongside the predicted shipment date and explains the rationale in plain English for customer support teams.",
      "Exposed daily HTTP-triggered inference for incoming sales orders using Azure Function App.",
    ],
    impact:
      "Delivered as a validated MVP cutting error substantially below the 100%+ baseline on holdout orders — advancing into client evaluation for full production rollout across ~40 warehouses.",
    note: "Delivered as a validated enterprise MVP for Petronus Lubricants.",
  },
  {
    slug: "blaine-process-optimization",
    num: "03",
    title: "Process Optimization — Blaine Prediction",
    client: "Ultratech",
    status: "Production",
    role: "Data Scientist",
    group: "iot",
    categories: ["iot", "mlops"],
    featured: true,
    spotlight: false,
    eyebrow: "REAL-TIME IOT · MULTI-OUTPUT ML · ULTRATECH",
    shortSummary:
      "Real-time cement quality (Blaine) prediction and multi-output parameter recommendation engine containerized with Docker/ACR and scaled across ~30 cement manufacturing plants.",
    stack: [
      "Python",
      "Azure Machine Learning",
      "ADX",
      "MS SQL",
      "MLflow",
      "Docker",
      "ACR",
    ],
    metrics: [
      { value: "~30 plants", label: "Deployed in production" },
      { value: "Real-time", label: "Replaced 24h lab lag" },
      { value: "Multi-output", label: "Optimal setpoint advisor" },
    ],
    problem:
      "Measuring cement fineness (Blaine) through physical lab testing took up to a full day, leaving plant operators blind to quality drift during active grinding cycles across dozens of plants.",
    whatIBuilt: [
      "Connected live IoT telemetry from Azure Data Explorer (ADX) with plant metadata in MS SQL, building robust preprocessing and cleaning pipelines for high-frequency industrial sensor streams.",
      "Executed deep historical sensor EDA to isolate grinding dynamics, lag relationships, and controllable process levers.",
      "Trained a real-time regression model predicting cement Blaine continuously and flagging out-of-spec drift immediately against target business thresholds.",
      "Built a multi-output regression recommendation model suggesting optimal real-time values for controllable process parameters whenever predicted Blaine fell outside desired quality bounds.",
      "Automated training and inference workflows and packaged inference services as Docker containers deployed via Azure Container Registry (ACR).",
    ],
    impact:
      "Successfully scaled to ~30 Ultratech cement plants, giving operators immediate quality visibility and actionable control adjustments mid-production.",
    note: "Enterprise manufacturing deployment across ~30 Ultratech cement plants.",
  },
  {
    slug: "grower-churn-prediction",
    num: "04",
    title: "Grower Churn Prediction",
    client: "Syngenta",
    status: "Production",
    role: "Senior Data Scientist",
    group: "genai",
    categories: ["genai", "mlops"],
    featured: true,
    spotlight: false,
    eyebrow: "CUSTOMER RETENTION ML · LIGHTGBM · SYNGENTA",
    shortSummary:
      "End-to-end churn risk scoring across North American Corn & Soybean growers using LightGBM, Optuna tuning, Precision@K/Lift@K evaluation, DABs deployment, and business retention dashboards.",
    stack: [
      "Python",
      "PySpark",
      "Databricks",
      "LightGBM",
      "Optuna",
      "Databricks Asset Bundles",
      "GitLab",
    ],
    metrics: [
      { value: "Corn & Soy", label: "North American coverage" },
      { value: "Precision@K", label: "Retention-aligned scoring" },
      { value: "Automated", label: "DABs CI/CD & dashboards" },
    ],
    problem:
      "Commercial teams needed proactive visibility into which North American Corn and Soybean growers were at highest risk of churning in the upcoming planting season so retention outreach could focus on strategic accounts.",
    whatIBuilt: [
      "Integrated sales transactions, product master tables, geo-proximity signals, settlement records, and pricing histories into a unified PySpark dataset on Databricks.",
      "Performed comprehensive EDA and feature engineering capturing multi-season purchasing rhythms, regional market shifts, and early behavioral churn indicators.",
      "Segmented growers by business profile and buying cadence to evaluate model reliability per customer tier and protect strategically high-value accounts.",
      "Benchmarked multiple classification families and selected Optuna-tuned LightGBM, optimizing both ML metrics (Precision, Recall, F1, ROC-AUC) and commercial ranking metrics (Precision@K, Recall@K, Lift@K).",
      "Deployed automated pipelines via Databricks Asset Bundles and built interactive business dashboards in partnership with commercial stakeholders.",
    ],
    impact:
      "Equipped North American commercial teams with prioritized, segment-level churn insights directly actionable ahead of seasonal ordering windows.",
    note: "Deployed in production across North American Corn and Soybean business units.",
  },
  {
    slug: "energy-load-forecasting",
    num: "05",
    title: "Energy Load Forecasting (31k Sites)",
    client: "Enmax Energy",
    status: "POC",
    role: "Data Scientist",
    group: "forecasting",
    categories: ["forecasting", "mlops"],
    featured: false,
    spotlight: false,
    eyebrow: "TIME-SERIES CLUSTERING · 31K SITES · ENMAX ENERGY",
    shortSummary:
      "14-day site-level energy load forecasting across 31,000 individual smart-meter locations using SOM + KMeans clustering, XGBoost/CatBoost ensembles, and Databricks Workflows retraining pipelines.",
    stack: [
      "PySpark",
      "Python",
      "Databricks",
      "XGBoost",
      "CatBoost",
      "MLflow",
      "Databricks Asset Bundles",
      "MLOps Stacks",
    ],
    metrics: [
      { value: "31,000 sites", label: "Individual load forecasts" },
      { value: "14-day", label: "Pricing forecast horizon" },
      { value: "SOM + KMeans", label: "Cluster-based modelling" },
    ],
    problem:
      "Enmax Energy needed accurate 14-day electricity load forecasts across 31,000 individual customer sites to power downstream dynamic pricing algorithms without maintaining 31k fragile bespoke models.",
    whatIBuilt: [
      "Ingested and cleaned raw smart-meter telemetry, weather forecasts, and holiday calendars into a structured Databricks Bronze layer.",
      "Engineered weather-sensitive and seasonality-driven temporal features capturing load swings across temperature bands and calendar effects.",
      "Applied Self-Organizing Maps (SOM) and KMeans clustering to group the 31k sites into homogeneous consumption archetypes for stronger generalization.",
      "Trained cluster-specialized XGBoost and CatBoost models generating reliable site-level 14-day forecasts.",
      "Automated scheduled training, retraining, and daily inference pipelines using Databricks Workflows, MLflow, and MLOps Stacks.",
    ],
    impact:
      "Proved scalable, accurate 14-day forecasting across 31k meter locations ready to feed automated customer pricing workflows.",
    note: "Delivered as a scalable proof-of-concept using Databricks MLOps Stacks.",
  },
  {
    slug: "condition-based-monitoring",
    num: "06",
    title: "Condition Based Monitoring Across ~45 Plants",
    client: "Ultratech",
    status: "Production",
    role: "Python Developer",
    group: "iot",
    categories: ["iot"],
    featured: false,
    spotlight: false,
    eyebrow: "AUTOMATED IOT ALERTING · ~45 PLANTS · ULTRATECH",
    shortSummary:
      "Automated severity-based IoT alerting (Email & SMS), proactive sensor feed availability detection, and zero-touch plant health reporting across ~45 cement plants.",
    stack: [
      "Python",
      "Azure Functions",
      "Azure Machine Learning",
      "ADX",
      "MS SQL",
    ],
    metrics: [
      { value: "~45 plants", label: "Monitored automatically" },
      { value: "Email & SMS", label: "Severity-tiered alerts" },
      { value: "Zero manual", label: "Automated health reports" },
    ],
    problem:
      "Operations teams across ~45 industrial plants needed a unified automated monitoring layer capable of catching equipment anomalies early, detecting silent telemetry dropouts, and eliminating manual daily health reporting.",
    whatIBuilt: [
      "Built the live telemetry ingestion pipeline combining Azure Data Explorer (ADX) real-time sensor streams with client monitoring rule templates stored in MS SQL.",
      "Implemented multi-tier Python business logic triggering severity-based notifications via Email and SMS to the right plant stakeholders.",
      "Engineered a proactive data-availability watchdog flagging missing, stalled, or delayed sensor feeds before blind spots caused downtime.",
      "Automated end-to-end plant health summary report generation running cleanly with zero manual intervention.",
    ],
    impact:
      "Protected equipment uptime and eliminated repetitive manual monitoring across ~45 active industrial sites.",
    note: "Production industrial telemetry and alerting platform for Ultratech.",
  },
  {
    slug: "ml-migration-mlops",
    num: "07",
    title: "ML Migration & MLOps Platform Setup",
    client: "Capital Power",
    status: "Production",
    role: "ML Engineer",
    group: "iot",
    categories: ["mlops"],
    featured: false,
    spotlight: false,
    eyebrow: "CLOUD MIGRATION · MLOPS ARCHITECTURE · CAPITAL POWER",
    shortSummary:
      "Migrated on-premise ML workloads to Databricks cloud with standardized multi-environment workspace separation, branching strategy, Databricks Asset Bundles CI/CD, and full MLflow lifecycle governance.",
    stack: [
      "PySpark",
      "Python",
      "Databricks",
      "MLflow",
      "Databricks Asset Bundles",
      "MLOps Stacks",
    ],
    metrics: [
      { value: "On-prem → Cloud", label: "Full ML workload migration" },
      { value: "Multi-env CI/CD", label: "Automated DABs workspaces" },
      { value: "Tech POC", label: "Led client architecture" },
    ],
    problem:
      "Capital Power's legacy on-premise machine learning workloads faced scaling limits, inconsistent experiment tracking, and brittle manual deployments across environments.",
    whatIBuilt: [
      "Designed the target end-to-end cloud MLOps architecture — covering environment topology, Git branching strategy, and strict Dev/Staging/Prod workspace isolation.",
      "Implemented repeatable multi-environment CI/CD workflows using Databricks Asset Bundles (DABs) and MLOps Stacks.",
      "Standardized model training, versioning, promotion, and production monitoring across the full ML lifecycle via MLflow.",
      "Served as a primary technical point of contact leading client architecture reviews and aligning platform standards with stakeholder feedback.",
    ],
    impact:
      "Established a durable, scalable cloud MLOps foundation allowing Capital Power data teams to ship and monitor models reliably.",
    note: "Enterprise cloud MLOps platform engagement for Capital Power.",
  },
];

export const CAPABILITIES = [
  {
    title: "Time-Series Forecasting",
    description:
      "Regional demand and multi-horizon load forecasting across thousands of SKUs and 31k+ energy sites using segmented regression, SOM/KMeans clustering, XGBoost, and CatBoost.",
  },
  {
    title: "Scalable MLOps & CI/CD",
    description:
      "End-to-end Databricks Asset Bundles, Unity Catalog, Feature Tables, MLOps Stacks, and MLflow governance — moving models cleanly from Dev to Production without manual steps.",
  },
  {
    title: "GenAI & LLM Reasoning",
    description:
      "Pairing structured ML predictions with few-shot Azure OpenAI / GPT-4o-mini reasoning layers so business and support teams understand the 'why' behind every forecast.",
  },
  {
    title: "Real-Time IoT & Optimization",
    description:
      "High-frequency ADX telemetry pipelines, multi-output setpoint recommendation models, Docker/ACR deployments, and automated severity alerting across 30–45 industrial plants.",
  },
  {
    title: "Classical ML & Retention",
    description:
      "Customer churn scoring and SKU quadrant segmentation with LightGBM and Optuna — evaluated on commercial Precision@K, Recall@K, and Lift@K metrics that drive action.",
  },
  {
    title: "Leadership & Pre-Sales",
    description:
      "Reporting manager mentoring a team of 4 engineers across billable engagements, hackathon winner, and technical partner crafting end-to-end client proposals.",
  },
];

export const SKILL_GROUPS = [
  {
    title: "ML, Forecasting & GenAI",
    caseStudies: [
      { label: "Seeds Demand Forecasting", slug: "seeds-demand-forecasting" },
      { label: "Shipment Date + LLM Reasoning", slug: "shipment-date-prediction" },
      { label: "Grower Churn Prediction", slug: "grower-churn-prediction" },
      { label: "Energy Load Forecasting", slug: "energy-load-forecasting" },
    ],
    tools: [
      "Scikit-Learn",
      "TensorFlow",
      "LightGBM",
      "XGBoost",
      "CatBoost",
      "Optuna",
      "LangChain",
      "Azure OpenAI (GPT-4o-mini)",
      "Time-Series Forecasting",
      "SOM & KMeans",
    ],
  },
  {
    title: "Cloud, Big Data & MLOps",
    caseStudies: [
      { label: "ML Migration & MLOps Setup", slug: "ml-migration-mlops" },
      { label: "Blaine Process Optimization", slug: "blaine-process-optimization" },
      { label: "Condition Based Monitoring", slug: "condition-based-monitoring" },
    ],
    tools: [
      "Databricks",
      "Databricks Asset Bundles",
      "Unity Catalog",
      "Feature Tables",
      "MLOps Stacks",
      "MLflow",
      "Azure ML",
      "Azure Functions",
      "Logic Apps",
      "ADX",
      "Docker & ACR",
      "AWS",
    ],
  },
  {
    title: "Languages, Analytics & Delivery",
    caseStudies: [
      { label: "Seeds Demand Forecasting", slug: "seeds-demand-forecasting" },
      { label: "ML Migration & MLOps Setup", slug: "ml-migration-mlops" },
    ],
    tools: [
      "Python",
      "PySpark",
      "SQL / MS SQL",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Streamlit (Databricks Apps)",
      "PowerBI",
      "GitLab CI/CD",
    ],
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    id: "celebal-ds",
    period: "Jun 2023 – Present",
    badge: "Current",
    title: "Data Scientist (Senior Software Engineer)",
    org: "Celebal Technologies · Jaipur, Rajasthan",
    defaultOpen: true,
    summary:
      "Leading production ML, forecasting, GenAI, and cloud MLOps engagements across Fortune-scale clients in Manufacturing, Energy, and Supply Chain.",
    bullets: [
      "Architected and delivered scalable production ML solutions across Syngenta, Ultratech, Petronus Lubricants, Enmax Energy, and Capital Power.",
      "Promoted to Reporting Manager — successfully trained and managed a team of 4 engineers contributing across multiple billable client engagements.",
      "Participated in and won a client-hosted hackathon, converting the winning prototype directly into a scalable production project.",
      "Designed reusable in-house ML accelerators and actively partnered on technical pre-sales proposals that won multiple new enterprise projects.",
    ],
    links: [
      { label: "Seeds Demand Forecasting", slug: "seeds-demand-forecasting" },
      { label: "Shipment Date + LLM", slug: "shipment-date-prediction" },
      { label: "Blaine Optimization (~30 Plants)", slug: "blaine-process-optimization" },
      { label: "Capital Power MLOps", slug: "ml-migration-mlops" },
    ],
  },
  {
    id: "databricks-cert",
    period: "Certification",
    badge: "Credential",
    title: "Databricks Certified Machine Learning Professional",
    org: "Databricks",
    defaultOpen: false,
    summary:
      "Verified expertise in production ML lifecycle management, Feature Store design, MLflow tracking & Unity Catalog governance, distributed Spark ML, and automated CI/CD deployment with Databricks Asset Bundles.",
    bullets: [
      "Applied across production Syngenta forecasting & churn platforms, Enmax 31k-site energy forecasting, and Capital Power cloud migration.",
      "Received multiple client appreciations for delivery quality, architectural clarity, and production reliability.",
    ],
    links: [
      { label: "ML Migration & MLOps Setup", slug: "ml-migration-mlops" },
      { label: "Grower Churn Prediction", slug: "grower-churn-prediction" },
    ],
  },
  {
    id: "btech-mech",
    period: "Jun 2020 – May 2023",
    badge: "Education",
    title: "B.Tech in Mechanical Engineering",
    org: "Aditya College of Engineering & Technology · Surampalem, Andhra Pradesh",
    defaultOpen: false,
    summary:
      "Strong quantitative, systems-modelling, and industrial engineering foundation that directly informs my work in industrial IoT telemetry, manufacturing process optimization, and supply-chain forecasting.",
    bullets: [
      "Built analytical problem-solving habits around physical processes — later translating directly into cement-plant Blaine optimization and real-time sensor alerting.",
    ],
    links: [
      { label: "Process Optimization — Blaine", slug: "blaine-process-optimization" },
    ],
  },
];

export const ACHIEVEMENTS = [
  "Databricks Certified Machine Learning Professional",
  "Won a client-hosted hackathon that directly converted into a scalable production ML engagement",
  "Promoted to Reporting Manager — trained and mentored a team of 4 contributing across multiple billable projects",
  "Received multiple client appreciations for high-quality production delivery across Manufacturing, Energy & Supply Chain",
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug) || null;
}
