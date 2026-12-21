const nikolaiProjects = [
  {
    number:'01', name:'Document intelligence', category:'Energy sector · OpenText',
    description:'Twelve ideas, four test cases and a decision to buy.',
    detail:'A Dutch energy company wanted to know which parts of its document workflow the platform could handle. After a month of testing and demonstrations, the customer bought a licence and began configuring the platform independently.',
    role:'Use-case selection with the customer · Configuration and testing',
    context:'OpenText', experience:'role-opentext',
    task:'Choose a manageable set of tests from around twelve proposals, including analysing PDFs and extracting data from them.',
    contribution:'I explained where the platform had limitations. Together we chose four scenarios. I configured the platform, tested each scenario on sample data and demonstrated the results.',
    outcome:'The customer accepted the proof of concept. As their team took over configuration, I gave occasional guidance on the job.',
    tools:'Knowledge Discovery · PDF analysis · Regular expressions', source:'exp_opentext_energy_poc_adoption',
  },
  {
    number:'02', name:'Agentic enterprise search', category:'Enterprise search · OpenText',
    description:'Can the assistant find one passage in 802 sections?',
    detail:'I built and tested a search prototype that retrieved the relevant passage near the end of a long document. I also checked what happened when a user took a document out of the search.',
    role:'Prototype development · Retrieval and source selection tests',
    context:'OpenText', experience:'role-opentext',
    task:'Find a specific passage in a long file and keep answers and citations within the sources the user selected.',
    contribution:'I adapted the ingestion workflow, investigated how the index split documents into sections and worked with a coding agent to trace matches back to the original text. I tested the chat as I changed the selection.',
    outcome:'A vector query retrieved section 801 of 802 in a Word document. In separate tests, the assistant neither answered from excluded documents nor cited them.',
    tools:'Apache NiFi · Vector search · OpenText Knowledge Discovery',
  },
  {
    number:'03', name:'Critical infrastructure networks', category:'Telecommunications · Nokia',
    description:'Designing how an operator would manage a national LTE network.',
    detail:'I led the network management design for Nokia’s bid in Germany. I worked with radio, core and billing teams to agree how their systems would connect and presented the architecture to the operator in Cologne.',
    role:'Pre-sales architecture · Operations support systems (OSS)',
    context:'Nokia', experience:'role-nokia',
    task:'Plan how the operator would monitor and manage its new network as it moved from CDMA to LTE in the 450 MHz band.',
    contribution:'I defined the interfaces and integration points for the management layer. I worked with the product teams to reconcile their designs and joined colleagues from several offices to present the proposal.',
    outcome:'The operator received its spectrum allocation in 2021. In February 2022, after I had left Nokia, the companies announced that Nokia would supply network technology, including the management system.',
    tools:'LTE450 · Network management · Integration architecture', source:'exp_nokia_iot_migration',
  },
  {
    number:'04', name:'Technology landscape assessment', category:'Liberty Global · Via EPAM',
    description:'A transition plan for the CTO.',
    detail:'I mapped the systems at a regional subsidiary and presented the CTO with a proposed path through the bottlenecks identified in interviews.',
    role:'Discovery workshops · Architecture assessment',
    context:'EPAM Systems', experience:'role-epam',
    task:'Establish how the existing systems fit together before planning a platform transition.',
    contribution:'I led structured interviews with engineering and operations teams, facilitated workshops and translated the findings into architecture diagrams.',
    outcome:'The CTO received the assessment and recommendations. The engagement ended at the planning stage.',
    tools:'Stakeholder interviews · Architecture mapping', source:'exp_epam_architecture_assessment',
  },
  {
    number:'05', name:'Wi-Fi performance analytics', category:'Liberty Global · Via EPAM · 2021–2023',
    description:'What can a modem tell us about Wi-Fi quality?',
    detail:'At a Swiss subsidiary, I connected modem telemetry with network and customer data. Client teams used the resulting dashboards to explore Wi-Fi quality and network performance.',
    role:'Data discovery and dashboards · Five-person analytics team',
    context:'EPAM Systems', experience:'role-epam',
    task:'Identify which questions the operator could answer with the data it already collected.',
    contribution:'I explored the available datasets, discussed priorities with stakeholders, joined data across sources and built dashboards in Looker. Data engineers maintained the pipelines.',
    outcome:'The operator could examine network and Wi-Fi performance together in views that had previously been unavailable to the team.',
    tools:'BigQuery · Looker · SQL · Python · Pandas', source:'exp_liberty_dashboards',
  },
];
const nikolaiExperience = [
 {years:'2024 — present',id:'role-opentext',company:'OpenText',role:'Lead Technical Consultant',summary:'Building and testing enterprise search and document intelligence prototypes.',points:['Compare document clustering methods and show customers how to evaluate generated taxonomies.','Deploy and configure document intelligence proof-of-concept solutions, from infrastructure to a working demonstration.','Build Apache NiFi pipelines for extracting metadata from text, images, PDFs, audio and video.','Advise customer teams on deployment architecture and train them to build and maintain processing flows.'],tools:'Document intelligence · Apache NiFi · Kubernetes · Python'},
 {years:'2021 — 2024',id:'role-epam',company:'EPAM Systems',role:'Data Practice Consultant → Manager',summary:'Data platforms, analytics and technical consulting for Liberty Global and Zalando.',points:['Built analytical dashboards using Wi-Fi telemetry, joining datasets and visualising network performance in BigQuery and Looker.','Advised a data migration team during a transition to Amazon Redshift.','Assessed an existing technology landscape, interviewed engineering teams and presented transition recommendations.'],tools:'Data consulting · BigQuery · Looker · SQL · Amazon Redshift'},
 {years:'2021 — 2022',company:'AB Handshake',role:'Technical Consultant · Contract',summary:'Helping telecom operators connect to an anti-fraud platform.',points:['Led technical onboarding, including integration planning, architecture diagrams and customer coordination.','Recommended a product approach centred on established fraud analytics to simplify onboarding.','Introduced a ticketing system to track customer integrations.'],tools:'Technical consulting · Integration architecture · Telecom'},
 {years:'2012 — 2021',id:'role-nokia',company:'Nokia',role:'Pre-sales Engineer → Solutions Consultant',summary:'Connecting customer needs with telecom software, analytics and infrastructure.',points:['Led OSS design during the bid for a German LTE450 network.','Negotiated with product teams on how to address operator requirements in the roadmap.','Deployed and demonstrated video analytics technology at an industry conference.','Presented solutions, prepared technical proposals and supported customer workshops across CIS and EMEA.'],tools:'Solution architecture · OSS/BSS · IoT · Technical demonstrations'},
 {years:'2005 — 2012',company:'Siemens / Nokia Siemens Networks',role:'System Engineer → Technical Solution Manager',summary:'Hands-on delivery of telecom services across international operator environments.',points:['Commissioned telecom messaging, video calling and VoIP platforms.','Deployed a virtualised value-added services platform in Paris.','Supported operator platforms in Dubai and delivered projects across CIS and EMEA.'],tools:'Linux · VMware · Telecommunications · System engineering'},
];

const nikolai = {
 slug:'nikolai-khrustalev', name:'Nikolai Khrustalev',
 headline:'From a complex problem', headlineEnd:'to a working', headlineAccent:'solution.',
 lead:'I’ve spent over 20 years in telecoms, enterprise data and AI. I work with customers to decide which problems are worth solving, design the architecture and build prototypes they can test.',
 specialisms:['Solution architecture.','AI & data consulting.','Technical pre-sales.'],
 focus:'Enterprise search, data & telecom', linkedin:'https://www.linkedin.com/in/khrustalev/',
 projectEyebrow:'Selected consulting work',
 product:{
   name:'2000nl', url:'https://app.2000nl.app/', image:'/images/2000nl/desktop-light.jpg', darkImage:'/images/2000nl/desktop-dark.jpg',
   alt:'The 2000nl vocabulary library on desktop',
   line:'A personal dictionary that turns words into daily practice.',
   detail:'I designed, built and launched 2000nl. Learners can translate a definition in context, save the sense they need and practise it through spaced repetition. I built an assistant that searches the dictionary and asks before adding words to a collection.',
 },
 writing:['lego-for-presales','joy-of-being-an-llm-manager','how-we-incentivise-sales-and-delivery-engineers'],
 aboutTitle:'What’s worth', aboutAccent:'building?',
 about:[
 'When someone asks me to automate a process, I like to sit down with the people who do it. Which step takes the most time? How often does it happen? What would change if we made it faster?',
 'Sometimes a conversation is enough to rule out an idea. When the answer is less obvious, I like to build the smallest example that lets the customer try it and tell me what I missed.',
 'Running my own software gives me a useful check on the advice I give. Every feature I add is also something I’ll have to explain, maintain and support.'
 ],
 description:'Nikolai Khrustalev, Rotterdam. Enterprise search, AI prototypes and telecoms architecture across OpenText, EPAM and Nokia. Consulting projects, independent software, writing and CV.',
 projects:nikolaiProjects,experience:nikolaiExperience,
};


const olesia = {
 slug:'olesia-khrustaleva',name:'Olesia Khrustaleva',
 headline:'Understanding the problem.',headlineEnd:'Making the details',headlineAccent:'work.',
 lead:'I connect business needs, users and development teams. My work combines business analysis, requirements and testing to improve financial systems and the processes around them.',
 specialisms:['Business analysis.','Requirements & quality.','People & processes.'],
 focus:'Banking, financial reporting & process improvement',linkedin:'https://www.linkedin.com/in/okhrustaleva',
 projectEyebrow:'Selected professional work',
 aboutTitle:'Finding the cause.',aboutAccent:'Improving the process.',
 about:[
 'I’m interested in where a system makes people’s work harder — and in understanding why. That might mean a reporting rule, a missing requirement or a gap between how software works and what users need.',
 'My background spans financial reporting software and investment banking systems. I work with users to clarify needs, translate them into requirements and check that the delivered solution makes sense in practice.',
 'I value a working feedback loop between the people building a system and the people using it. Clear requirements, careful testing and practical guidance help keep those perspectives connected.'
 ],
 description:'Business analysis, requirements and quality in financial systems. Selected projects, professional experience and CV for Olesia Khrustaleva.',
 projects:[
 {number:'01',name:'Investment tax reporting',category:'Rabobank · Investment systems · 2024–2025',description:'Finding a date-boundary defect before the report went live.',detail:'Validated a Belgian investment tax notification report during the migration to TCS BaNCS, including cases where client citizenship changed during the reporting period.',role:'Requirements analysis · Edge-case testing · Defect verification',context:'Rabobank',experience:'role-rabobank',task:'Check the report against its specification and verify how citizenship changes affect reporting-period logic.',contribution:'Reviewed functional documentation, designed boundary-case scenarios and documented a defect in how citizenship-change dates were applied. Worked with developers to clarify the rule and verify the correction.',outcome:'The defect was corrected and verified before production deployment, addressing a risk of incorrect tax notifications.',tools:'TCS BaNCS · Financial reporting · Data-quality rules · Functional testing',source:'eu_rabo_01'},
 {number:'02',name:'Corporate actions validation',category:'Rabobank · Investment systems · 2025–2026',description:'Following an investment event from a message to its portfolio impact.',detail:'Tested the processing of corporate actions in TCS BaNCS, checking incoming SWIFT messages, portfolio updates and downstream reporting.',role:'API testing · Investment-domain analysis · Reporting validation',context:'Rabobank',experience:'role-rabobank',task:'Verify that corporate-action messages are processed correctly and produce the expected portfolio and cost-price changes.',contribution:'Studied SWIFT message structures, submitted test messages through Swagger and checked the resulting updates in TCS BaNCS. Investigated differences, documented findings and raised defects.',outcome:'Executed scenarios covering dividends, interest payments, tenders and capital distributions, including mandatory and voluntary events. Verified portfolio impact, cost-price calculations and downstream report data.',tools:'SWIFT · Swagger · TCS BaNCS · Corporate actions',source:'eu_rabo_03'},
 {number:'03',name:'Financial reporting automation',category:'Quarta · Financial software · 2010–2021',description:'Turning a recurring manual task into a reusable reporting process.',detail:'Identified an opportunity to automate a user’s recurring financial reports and guided the change from requirements through testing and training.',role:'Process analysis · Functional specification · User enablement',context:'Quarta',experience:'role-quarta-senior',task:'Understand why report preparation took significant manual effort and define a lasting improvement.',contribution:'Observed the user’s workflow, initiated an automation proposal and wrote a detailed developer specification. Clarified technical questions, tested the implementation and demonstrated it to the user.',outcome:'The automated reports remained in use and continued to improve after my departure. The user began bringing further automation requests.',tools:'Requirements analysis · Financial reporting · Acceptance testing · Training',source:'eu_quarta_sr2_01'}
 ],
 experience:[
 {
   id:'role-dilum-labs',years:'Sep 2026 — Present',company:'Dilum Labs',
   role:'Social Media Manager',
   summary:'I run social media for 2000nl, a vocabulary app, and help shape the product as a learner and tester.',
   points:[
     'I create short videos and posts to attract new users. I explain Dutch words and show learners how to practise them in 2000nl.',
     'I use the app to learn Dutch, test how it works and discuss improvements directly with the developer.'
   ],
   tools:'Social media management · User acquisition · Product testing'
 },
 {id:'role-rabobank',years:'Jul 2024 — May 2026',company:'Rabobank',role:'Business Analyst',summary:'Requirements and validation for investment systems during the TCS BaNCS migration programme.',points:['Validated financial reports and investigated data and business-rule discrepancies.','Tested corporate-action SWIFT messages, portfolio updates and integration with a client-facing portal.','Worked with operations and developers to clarify requirements, identify system gaps and verify fixes.'],tools:'TCS BaNCS · SQL · SWIFT · Swagger · Azure DevOps'},
 {id:'role-quarta-lead',years:'Sep 2021 — Mar 2022',company:'Quarta',role:'Team Lead',summary:'Coordinating delivery of a new web-based accounting system and connecting development with users.',points:['Defined and clarified requirements, wrote user stories and assisted with backlog prioritisation.','Coordinated team members and worked with other team leads on delivery.','Participated in test-case definition and user acceptance testing, and established a feedback loop between developers and users.'],tools:'Requirements · Team coordination · Agile stories · UAT'},
 {id:'role-quarta-senior',years:'Jan 2010 — Sep 2021',company:'Quarta',role:'Senior Analyst',summary:'Financial reporting, user requirements and process automation for accounting software.',points:['Translated user needs into detailed technical requirements for developers.','Initiated reporting automation improvements and supported testing, demonstrations and training.','Supported users during reporting deadlines and worked on consolidated reporting across branches and head office.'],tools:'Financial reporting · Process improvement · Requirements · User support'},
 {id:'role-instream',years:'Mar 2008 — Dec 2009',company:'Instream Solutions',role:'Tester',summary:'Quality assurance for a telecom Short Message Center platform.',points:['Conducted functional, load and regression testing of the messaging platform.'],tools:'Functional testing · Load testing · Regression testing · Telecom'},
 {id:'role-quarta-early',years:'Jan 2005 — Mar 2008',company:'Quarta',role:'Senior Analyst',summary:'Financial reporting systems for a public-sector accounting platform.',points:['Worked on establishing a financial reporting system for the accounting platform.'],tools:'Financial systems · Reporting · Business analysis'}
 ]
};
export const professionalProfiles = [nikolai,olesia];
