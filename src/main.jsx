import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowUpRight, Github, Linkedin, Mail, Menu, X,
  BrainCircuit, Cloud, Database, ShieldCheck, Code2, Workflow,
  ChevronLeft, ChevronRight, Award, BriefcaseBusiness, GraduationCap,
  MapPin, ExternalLink
} from 'lucide-react'
import './style.css'

const profile = {
  name: 'Dhanushka Gunasinghe',
  role: 'AI Engineer · Data Scientist · Cloud & Data Professional',
  location: 'Bristol, United Kingdom',
  email: '',
  github: 'https://github.com/dhanushkapg',
  linkedin: 'https://www.linkedin.com/in/dhanushka001/',
}

const projects = [
  {date:'Dec 2026',category:'AGENTIC AI · E-COMMERCE',title:'AI Agent for an Online Store',description:'Built an LLM agent that answers plain-English questions about an online store using the Olist Brazilian e-commerce dataset (about 100,000 orders). The agent selects from product, order, customer and customer-order tools, queries SQLite with parameterised SQL, and returns natural-language answers.',stack:['Python','SenseNova LLM','SQLite','Pandas','Gradio','Tool Calling'],icon:Workflow,link:'https://github.com/dhanushkapg/E-Commerce-AI-Agent-',extra:'GitHub repository',demo:'https://drive.google.com/file/d/1SA-Zp-XIj7Ot4w1ojrRwILVnykoQOy-M/view'},
  {date:'Nov 2026',category:'AI SECURITY · RAG',title:'ABC Cloud Assistant — LLM Security Analysis',description:'Built a RAG chatbot over fictional company documents using LangChain, OpenAI embeddings, a vector store and Streamlit. Tested prompt injection, system-prompt leakage, malicious links, document poisoning and data exfiltration; the initial baseline was vulnerable to 13 of 14 tests.',stack:['Python','LangChain','OpenAI','ChromaDB','Streamlit','RAG'],icon:ShieldCheck,link:'https://github.com/dhanushkapg/AI-Security-Project'},
  {date:'Nov 2026',category:'AI SECURITY · GUARDRAILS',title:'NVIDIA NeMo Guardrails Implementation',description:'Added an input guardrail layer to a RAG assistant. Requests are checked before retrieval; disallowed prompt-injection and prompt-leakage attempts are blocked before the vector store or answering model is called.',stack:['NeMo Guardrails','LangChain','OpenAI','Streamlit','Python'],icon:ShieldCheck,link:'https://github.com/dhanushkapg/AI-Security-Project',extra:'GitHub repository',demo:'https://youtu.be/UlNAArsGK7o'},
  {date:'Oct 2026',category:'BUSINESS INTELLIGENCE · AI',title:'eCommerce Intelligence Platform',description:'End-to-end eCommerce analytics using 150K+ transaction records. Developed a Power BI PBIP project, semantic model, TMDL definitions, relationships, date intelligence and DAX KPIs with AI-assisted development.',stack:['Power BI','PBIP','TMDL','DAX','Codex','Claude AI'],icon:Database,link:'https://github.com/dhanushkapg'},
  {date:'Oct 2026',category:'GENERATIVE AI · RAG',title:'Medibot — AI-Powered Medical Chatbot',description:'Built a RAG-based chatbot using LangChain and GPT-4.1 mini, Hugging Face embeddings and Pinecone. Deployed the Flask application with Docker on AWS, using EC2, ECR, IAM and GitHub Actions for CI/CD.',stack:['Python','LangChain','Pinecone','Flask','Docker','AWS','GitHub Actions'],icon:BrainCircuit,link:'https://github.com/dhanushkapg/Medical-Chatbot-',extra:'GitHub repository',demo:'http://51.21.252.72:8080/'},
  {date:'Oct 2026',category:'GENERATIVE AI · FINE-TUNING',title:'MindCare Chat',description:'Experimental chatbot prototype exploring fine-tuning an instruction model for empathetic responses to mental-health-related questions. Prepared the Counsel-Chat dataset with separate training, validation and test sets and used Qwen2.5-3B-Instruct as the base model.',stack:['Python','Qwen2.5-3B','Fine-tuning','NLP'],icon:BrainCircuit,link:'https://github.com/dhanushkapg/MindCare-Chat-'},
  {date:'Oct 2026',category:'AGENTIC AI',title:'Multi-Agent Blog Writer',description:'Built a collaborative writing workflow with a Writer Agent and Reviewer Agent. The reviewer evaluates drafts against six criteria and feeds structured feedback into revision cycles, with LangGraph coordinating state and routing.',stack:['LangGraph','LangChain','OpenAI','FastAPI','Python'],icon:Workflow,link:'https://github.com/dhanushkapg/MultiAgentBlogWriter-Loop-Engineering-'},
  {date:'Oct 2026',category:'POWER BI · AVIATION',title:'US Domestic Flight Delay Analysis',description:'Analysed 5.8 million US domestic flight records from 2015 across 14 airlines and 322 airports. Built a four-page Power BI report with data validation, a relational model, date intelligence and DAX measures. Found delay rates rising from 7.3% for 5 AM departures to 26.3% for 8 PM departures.',stack:['Power BI','DAX','Power Query','Claude Code','Data Modelling'],icon:Database,link:'https://lnkd.in/e8DQ8Bp3',extra:'GitHub project',demo:'https://lnkd.in/e7zmqVaZ'},
  {date:'Aug 2026',category:'GENERATIVE AI · DOCUMENT Q&A',title:'AI Document Q&A Assistant',description:'Created a document question-answering prototype with LlamaIndex and OpenAI. The workflow covers PDF ingestion, VectorStoreIndex creation, similarity-based retrieval and inspection of retrieved source nodes.',stack:['Python','LlamaIndex','OpenAI','RAG','PDF'],icon:BrainCircuit,link:'https://github.com/dhanushkapg/Building-a-RAG-Application-From-PDF-to-Context-Aware-AI'},
  {date:'Jul 2026',category:'AZURE · CLOUD GOVERNANCE',title:'End-to-End Azure VM Administration & Governance',description:'Deployed Windows and Linux VMs, configured virtual networks, NSGs and disks, applied Entra ID and least-privilege RBAC, secured secrets with Key Vault, assigned Azure Policy initiatives and configured budgets and cost monitoring.',stack:['Azure VMs','Entra ID','RBAC','Key Vault','Azure Policy','Cost Management'],icon:Cloud,link:'https://github.com/dhanushkapg'},
  {date:'Apr–May 2026',category:'DATA ENGINEERING · LAKEHOUSE',title:'Modern Sales Data Engineering Platform',description:'Designed a cloud-based e-commerce data platform using AWS S3, Databricks and PySpark. Implemented Bronze, Silver and Gold layers, incremental ingestion, cleansing, data-quality checks and dimensional models for analytics.',stack:['Databricks','PySpark','AWS S3','Delta Lake','SQL','Python'],icon:Database,link:'https://github.com/dhanushkapg'},
  {date:'Apr–May 2025',category:'DATA ENGINEERING · DATABRICKS',title:'Procurement Analysis — Raw Data to Delta Lake',description:'Built a Databricks workflow to process procurement documents and data into structured Delta Lake tables, supporting downstream reporting and analysis.',stack:['Databricks','PySpark','Delta Lake','SQL'],icon:Database,link:'https://github.com/dhanushkapg'},
  {date:'Apr 2025',category:'DOCUMENT AI · DATA ENGINEERING',title:'Databricks Document Processing Pipeline',description:'Designed a PDF processing pipeline for invoices, purchase orders and receipts. The Medallion architecture takes documents from raw Bronze storage through parsed Silver data to structured Gold tables for analytics.',stack:['Databricks','Python','Document AI','Delta Lake'],icon:Database,link:'https://github.com/dhanushkapg'},
  {date:'Apr 2025',category:'POWER BI · FINANCE',title:'Finance KPI Dashboard',description:'Developed an interactive finance dashboard to monitor revenue, profit, expenses and year-to-date performance, using a clean data model and executive-friendly KPI reporting.',stack:['Power BI','Power Query','DAX','Data Modelling'],icon:Database,link:'https://github.com/dhanushkapg'},
  {date:'Feb–Mar 2025',category:'POWER BI · SALES',title:'ATLIQ Sales 360',description:'Created a 360-degree sales performance report covering sales trends, customer segments, regional performance and product insights to support commercial decision-making.',stack:['Power BI','DAX','SQL','Python'],icon:Database,link:'https://github.com/dhanushkapg/ATLIQ-Sales-360'},
  {date:'Feb–Mar 2025',category:'POWER BI · SALES',title:'Sales Performance — Awesome Chocolates',description:'Built an interactive dashboard analysing sales, shipments and profitability, including $2.53M in sales, 449 shipments and salesperson performance.',stack:['Power BI','DAX','Data Visualisation'],icon:Database,link:'https://github.com/dhanushkapg/awesomechocolate'},
  {date:'Jan 2025',category:'POWER BI · DATA ANALYTICS',title:'Power BI Sales & Business Intelligence Projects',description:'Developed practical dashboards and reporting exercises to strengthen data modelling, DAX, data transformation and business storytelling skills.',stack:['Power BI','DAX','Power Query'],icon:Database,link:'https://github.com/dhanushkapg'},
  {date:'Oct 2024',category:'POWER BI · SALES',title:'Sales Territory & District Analysis',description:'Analysed sales across territories and cities, with a focus on district and district-manager performance to provide management with a clearer view of regional sales.',stack:['Power BI','DAX','Data Modelling'],icon:Database,link:'https://github.com/dhanushkapg'},
  {date:'Mar–Sep 2024',category:'MACHINE LEARNING · RESEARCH',title:'Heart Care — Cardiovascular Disease Prediction',description:'Developed a prediction application using behavioural features and machine-learning and deep-learning approaches. Work included outlier handling, feature selection and standardisation across a large clinical dataset.',stack:['Python','Scikit-learn','XGBoost','LightGBM','Deep Learning'],icon:BrainCircuit,link:'https://github.com/dhanushkapg'},
  {date:'Mar–May 2024',category:'MACHINE LEARNING · TELECOM',title:'Sri Lanka Telecom — Customer Churn Prediction',description:'Analysed customer churn drivers to help identify at-risk customers earlier and support proactive retention decisions.',stack:['Python','Machine Learning','Data Analysis'],icon:BrainCircuit,link:'https://github.com/dhanushkapg'},
  {date:'Feb–May 2024',category:'DATA ANALYTICS · EDUCATION',title:'Guardian University League Table Analysis',description:'Analysed university league-table indicators and subject areas to identify trends and insights for university management, prospective students and parents.',stack:['Python','Data Analysis','Visualisation'],icon:Database,link:'https://github.com/dhanushkapg'},
  {date:'Oct 2023–May 2024',category:'GENERATIVE AI · RESEARCH',title:'Generative AI for Mental Health',description:'Explored the viability, safety and effectiveness of generative language models for producing empathetic, informative and context-aware supportive text.',stack:['Generative AI','NLP','LLMs','Research'],icon:BrainCircuit,link:'https://github.com/dhanushkapg'},
  {date:'Jan 2017–Sep 2023',category:'ENTERPRISE INTEGRATION · TELECOM',title:'Sri Lanka Telecom — Core System Integration',description:'Integrated billing, CRM, cashiering, broadband and mobile services through APIs and BPM/ESB workflows, connecting customer and operational systems.',stack:['Java','APIs','CRM','BSS','ESB'],icon:Workflow,link:'https://github.com/dhanushkapg'},
  {date:'Feb–Apr 2021',category:'ROBOTIC PROCESS AUTOMATION',title:'Student Enrolment Process Automation',description:'Automated student information capture, document checks, student-record updates and email notifications using UiPath Studio and Orchestrator.',stack:['UiPath','RPA','Orchestrator'],icon:Workflow,link:'https://github.com/dhanushkapg'},
  {date:'Feb 2012–Sep 2015',category:'SOFTWARE ENGINEERING · TELECOM',title:'Billing Mediation System — Sri Lanka Telecom',description:'Developed a Java-based mediation service to extract call-detail records from legacy and next-generation network switches, apply business rules and prepare records for the billing system.',stack:['Java','MySQL','Billing Systems','ETL'],icon:Code2,link:'https://github.com/dhanushkapg'},
  {date:'Feb–Jun 2008',category:'SOFTWARE ENGINEERING',title:'Automated Billing Reconciliation System',description:'Built a Java and MySQL solution to automate monthly reconciliation of bank statements against payment and receivables records.',stack:['Java','MySQL','Automation'],icon:Code2,link:'https://github.com/dhanushkapg'},
  {date:'Recent',category:'GENERATIVE AI · AGENTIC RAG',title:'Agentic RAG System — Local to Global Knowledge',description:'Built an Agentic RAG system with Python, Pydantic AI and OpenAI GPT-5 Nano. The agent chooses between a local knowledge base and general LLM knowledge, with a local-to-global fallback and usage/cost tracking.',stack:['Python','Pydantic AI','OpenAI GPT-5 Nano','RAG'],icon:BrainCircuit,link:'https://github.com/dhanushkapg/AgenticRAG',extra:'GitHub repository'},
  {date:'Recent',category:'POWER BI · RETAIL',title:'Coffee Shop Sales Intelligence Dashboard',description:'Built an interactive dashboard exploring daily sales, product categories, store locations, weekday/weekend patterns, peak trading hours and top-selling products.',stack:['SQL','Power BI','DAX'],icon:Database,link:'https://github.com/dhanushkapg'},
  {date:'Recent',category:'MACHINE LEARNING · FRAUD',title:'Credit Card Fraud Detection using K-Means',description:'Explored unsupervised anomaly detection by grouping transaction patterns with K-Means clustering and identifying potential outliers for further review.',stack:['Python','Machine Learning','K-Means'],icon:BrainCircuit,link:'https://github.com/dhanushkapg'},
  {date:'Recent',category:'SQL · POWER BI · CUSTOMER ANALYTICS',title:'Customer Shopping Behaviour Insights',description:'Analysed retail transactions to understand discounts, customer loyalty, reviews, seasonal trends, product categories and payment preferences using Python, PostgreSQL and Power BI.',stack:['Python','PostgreSQL','SQL','Power BI'],icon:Database,link:'https://github.com/dhanushkapg/customerbehaviouranalysis',extra:'GitHub repository',demo:'https://app.powerbi.com/groups/me/reports/f48f9898-0930-4901-bc99-366dee531f2b/07a11da90970e98ad390?experience=power-bi'},
  {date:'Recent',category:'RPA · ERP',title:'ERP Procurement & Stock Management Automation',description:'Automated received-stock entry into an ERP system using predefined business rules, reducing repetitive manual work and improving process consistency.',stack:['UiPath','ERP','RPA'],icon:Workflow,link:'https://github.com/dhanushkapg/ERP-Automation'},
]

const skills = [
  { title:'AI & Machine Learning', icon:BrainCircuit, items:['LLMs & RAG','Agentic workflows','LangChain & LangGraph','Python','Scikit-learn','Model evaluation'] },
  { title:'Cloud & Security', icon:Cloud, items:['Microsoft Azure','Azure administration','Entra ID & RBAC','Azure Policy','Key Vault','Cloud governance'] },
  { title:'Data & Engineering', icon:Database, items:['SQL & PostgreSQL','Databricks & PySpark','Delta Lake','ETL pipelines','Pandas','Power BI & DAX'] },
  { title:'Software & Automation', icon:Code2, items:['Java & Python','REST APIs','UiPath RPA','React & FastAPI','Git & GitHub','Enterprise integration'] },
]

const experience = [
  { role:'IT Support Specialist / Desktop Support Engineer', company:'HCLTech · Supporting Airbus, Filton, United Kingdom', period:'Jun 2025 — Present', detail:'Second-line and end-user IT support in an enterprise aerospace environment, resolving desktop, application, hardware, access and workplace technology issues.' },
  { role:'IT Management, Systems Administration & Software Engineering', company:'Sri Lanka Telecom', period:'2008 — Sep 2023', detail:'15+ years across system administration, software development, software engineering and IT management. Worked on billing, CRM, OSS, ERP, enterprise integration, APIs and UiPath automation, including roles in System & Infrastructure Management and IP Services.' },
]

const education = [
  { qualification:'MSc Data Science — Distinction (Average: 76%)', institution:'University of the West of England (UWE Bristol)', period:'2023 — 2025', detail:'Focus: data analytics, machine learning, artificial intelligence, business intelligence, big data, Python, SQL, predictive analytics and statistical modelling.' },
]

const certifications = [
  'Microsoft Certified: Azure Administrator Associate (AZ-104) — 830/1000',
  'Microsoft Certified: Power BI Data Analyst Associate (PL-300) — 920/1000',
  'AZ-900: Microsoft Azure Fundamentals — KodeKloud · Feb 2025',
  'DP-900: Microsoft Azure Data Fundamentals — KodeKloud · Feb 2025',
  'Power BI Data Analytics for All Levels 3.0 — Codebasics · Jan 2025',
  'Excel: Mother of Business Intelligence — Codebasics · Jan 2025',
  'Introduction to Prompt Engineering for Generative AI — LinkedIn · Nov 2024',
  'Statistics — Probability — LinkedIn · Sep 2024',
  'Statistics Foundations 3: Using Data Sets — LinkedIn · Jan 2025',
  'Analyzing and Visualizing Data with Microsoft Power BI — LinkedIn · Sep 2024',
  '(ISC)² — certification record listed on LinkedIn · Sep 2022 (expired Sep 2023)',
]

function App() {
  const [page, setPage] = useState(1)
  const [menuOpen, setMenuOpen] = useState(false)
  const perPage = 6
  const pageCount = Math.ceil(projects.length / perPage)
  const visibleProjects = useMemo(() => projects.slice((page - 1) * perPage, page * perPage), [page])
  const nav = [['About','#about'],['Skills','#skills'],['Projects','#projects'],['Experience','#experience'],['Education','#education'],['Contact','#contact']]
  return <div className="site-shell">
    <header className="topbar">
      <a className="brand" href="#home"><span className="brand-mark">DG<span>.</span></span><span className="brand-caption">AI · DATA · CLOUD</span></a>
      <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>{nav.map(([label,href])=><a key={href} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}<a className="nav-cta" href="#contact">Let’s talk <ArrowUpRight size={14}/></a></nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <span className="eyebrow"><span className="status-dot"/> OPEN TO OPPORTUNITIES</span>
          <p className="hero-overline">HELLO, I'M</p>
          <h1>Dhanushka<br/><span>Gunasinghe.</span></h1>
          <p className="hero-role">AI Engineer <i>·</i> Data Scientist <i>·</i> Cloud Professional</p>
          <p className="hero-lede">I build practical AI, data and cloud solutions that turn complex problems into clear outcomes.</p>
          <div className="hero-actions"><a className="button-primary" href="#projects">Explore my work <ArrowUpRight size={16}/></a></div>
          <div className="hero-social"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><span><MapPin size={15}/> {profile.location}</span></div>
        </div>
        <div className="hero-portrait"><div className="portrait-glow"/><img src={`${import.meta.env.BASE_URL}images/profile.jpg`} alt="Dhanushka Gunasinghe" /><span className="portrait-caption">AI · DATA · CLOUD</span></div>
        <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
      </section>

      <section className="section-wrap intro-section" id="about">
        <div className="section-kicker">01 / ABOUT</div>
        <div className="intro-grid"><h2>Technology experience.<br/><span className="muted-heading">A data-driven mindset.</span></h2><div><p className="intro-text">An IT and data professional with 15+ years of enterprise technology experience, an MSc in Data Science, and hands-on work across AI, analytics, cloud infrastructure and automation.</p><p className="intro-text small">Currently focused on building secure AI applications, agentic workflows and production-minded data solutions.</p></div></div>
        <div className="stat-strip"><div><strong>15+</strong><span>YEARS IN IT</span></div><div><strong>MSc</strong><span>DATA SCIENCE</span></div><div><strong>AI + DATA</strong><span>CURRENT FOCUS</span></div><div><strong>UK</strong><span>BASED IN BRISTOL</span></div></div>
      </section>

      <section className="section-wrap skills-section" id="skills">
        <div className="section-heading"><div><div className="section-kicker">02 / CAPABILITIES</div><h2>What I work with.</h2></div><p>A practical mix of engineering, analytics and enterprise technology.</p></div>
        <div className="skills-grid">{skills.map(({title,icon:Icon,items})=><article className="skill-card" key={title}><div className="skill-icon"><Icon size={20}/></div><h3>{title}</h3><div className="skill-items">{items.map(x=><span key={x}>{x}</span>)}</div></article>)}</div>
      </section>

      <section className="section-wrap projects-section" id="projects">
        <div className="section-heading"><div><div className="section-kicker">03 / PROJECTS</div><h2>Projects.</h2></div><p>Projects are ordered from most recent to earlier work. Browse the pages to explore the full portfolio.</p></div>
        <div className="projects-grid">{visibleProjects.map(({date,category,title,description,stack,icon:Icon,link,extra,demo},i)=><article className="project-card" key={`${title}-${i}`}>
          <div className="project-meta"><span>{category}</span><time>{date}</time></div>
          <div className="project-symbol"><Icon size={25}/></div>
          <h3>{title}</h3><p>{description}</p>
          <div className="project-tags">{stack.map(s=><span key={s}>{s}</span>)}</div>
          <div className="project-links"><a href={link} target="_blank" rel="noreferrer"><Github size={14}/>{extra || 'Project / GitHub'} <ArrowUpRight size={12}/></a>{demo && <a href={demo} target="_blank" rel="noreferrer">Live report <ExternalLink size={12}/></a>}</div>
        </article>)}</div>
        <div className="pagination"><button disabled={page===1} onClick={()=>{setPage(p=>p-1);document.getElementById('projects').scrollIntoView({behavior:'smooth'})}}><ChevronLeft size={16}/> Previous</button><span>Page <strong>{page}</strong> of {pageCount}</span><div className="page-numbers">{Array.from({length:pageCount},(_,i)=><button className={page===i+1?'active':''} key={i} onClick={()=>{setPage(i+1);document.getElementById('projects').scrollIntoView({behavior:'smooth'})}}>{i+1}</button>)}</div><button disabled={page===pageCount} onClick={()=>{setPage(p=>p+1);document.getElementById('projects').scrollIntoView({behavior:'smooth'})}}>Next <ChevronRight size={16}/></button></div>
      </section>

      <section className="section-wrap experience-section" id="experience">
        <div className="section-kicker">04 / EXPERIENCE</div><h2>Professional experience.</h2>
        <div className="experience-list">{experience.map((item,i)=><article className="experience-item" key={item.company}><span className="experience-number">0{i+1}</span><div><span className="timeline-date">{item.period}</span><h3>{item.role}</h3><h4>{item.company}</h4><p>{item.detail}</p></div></article>)}</div>
      </section>

      <section className="section-wrap education-section" id="education">
        <div className="section-heading"><div><div className="section-kicker">05 / EDUCATION</div><h2>Education & credentials.</h2></div><p>Academic foundation and professional learning.</p></div>
        <div className="education-card"><span className="education-icon"><GraduationCap size={22}/></span><div><span className="timeline-date">{education[0].period}</span><h3>{education[0].qualification}</h3><h4>{education[0].institution}</h4><p>{education[0].detail}</p></div></div>
        <div className="cert-panel"><div className="cert-heading"><span className="cert-icon"><Award size={19}/></span><div><span className="section-kicker">CERTIFICATIONS & PROFESSIONAL LEARNING</span><h3>Continuous development.</h3></div></div><div className="cert-list">{certifications.map(c=><span key={c}>{c}</span>)}</div></div>
      </section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div className="section-kicker">06 / CONTACT</div><div className="contact-content"><div><h2>Let’s build<br/>something useful.</h2><p>Interested in AI engineering, data, cloud or technology opportunities? I’d be pleased to connect.</p></div><div className="contact-links"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> Connect on LinkedIn <ArrowUpRight size={14}/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> Explore GitHub <ArrowUpRight size={14}/></a>{profile.email && <a href={`mailto:${profile.email}`}><Mail size={17}/> {profile.email}</a>}</div></div><div className="contact-bottom"><span>© {new Date().getFullYear()} Dhanushka Gunasinghe</span><span>Built with React · Vite</span></div></div></section>
    </main>
  </div>
}

createRoot(document.getElementById('root')).render(<App />)
