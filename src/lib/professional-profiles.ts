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
    description:'Can you trust an AI assistant to answer from the right documents?',
    detail:'An investigator can take a document out of a search halfway through a conversation. I built a prototype to test whether the assistant would respect that change and still show where each answer came from.',
    role:'Search architecture · Prototype development · Evaluation',
    context:'OpenText', experience:'role-opentext',
    task:'Let users check an answer against the exact passage in a long document and control which sources the assistant can use.',
    contribution:'I combined vector search with a chat interface. Working with a coding assistant, I traced search results back to the original text and made the conversation reset when the user changed the selection.',
    outcome:'The prototype found the relevant passage deep in a long document. In separate tests, the assistant stopped using a document in both answers and citations once the user removed it.',
    tools:'Vector retrieval · Apache NiFi · OpenText Knowledge Discovery',
  },
  {
    number:'03', name:'Evaluating document classification', category:'Automotive · OpenText',
    description:'How do you measure accuracy when the first set of labels came from an AI model?',
    detail:'An automotive company wanted to classify documents using its existing catalogue. A language model could suggest labels quickly, but two systems could agree on the same wrong answer.',
    role:'Evaluation design · Technical direction',
    context:'OpenText', experience:'role-opentext',
    task:'Compare ways to assign document types using the text and metadata already available. Establish which results the customer could rely on.',
    contribution:'I designed the comparison so each method used the same documents. We used the model’s labels for an initial assessment. I then prepared a blind review in which domain experts would classify documents without seeing the predictions.',
    outcome:'We presented the comparison to the customer and explained what it measured. Agreement with the model was an early signal. A reliable accuracy estimate still required independent expert labels.',
    tools:'Document classification · OCR · LLM evaluation',
  },
  {
    number:'04', name:'Critical infrastructure networks', category:'Telecommunications · Nokia',
    description:'How would an operator manage a national LTE network?',
    detail:'For a German network operator moving to LTE, I led the design of the management layer in Nokia’s bid. The operator needed to see how equipment from several product teams would work together.',
    role:'Solution architecture · Cross-team design',
    context:'Nokia', experience:'role-nokia',
    task:'Plan how the operator would monitor and manage the network as it moved from CDMA to LTE in the 450 MHz band.',
    contribution:'I defined what the management system needed from the radio and core networks. I worked with those teams and the billing team to agree on interfaces, then joined colleagues in Cologne to present the integrated design.',
    outcome:'The operator could review one proposal covering the network and its management. In 2022, after I had left Nokia, the companies announced that Nokia would supply the network technology, including the management system.',
    tools:'LTE450 · Operations support systems · Integration architecture', source:'exp_nokia_iot_migration',
  },
  {
    number:'05', name:'Planning a platform migration', category:'Liberty Global · Via EPAM',
    description:'What should the CTO address before moving to a new platform?',
    detail:'A regional telecom operator was planning a migration. I brought engineering and operations teams together to identify where the existing platform was holding them back.',
    role:'Discovery workshops · Architecture assessment',
    context:'EPAM Systems', experience:'role-epam',
    task:'Give the CTO a clear view of how the current systems depended on one another and which constraints mattered for the migration.',
    contribution:'I led interviews and workshops with the teams running the platform. I mapped the architecture and used their accounts of day-to-day problems to identify bottlenecks.',
    outcome:'I presented the CTO with a proposed transition plan, using the architecture diagrams to show which bottlenecks the changes would address. The engagement ended at the planning stage.',
    tools:'Stakeholder interviews · Architecture mapping', source:'exp_epam_architecture_assessment',
  },
  {
    number:'06', name:'Wi-Fi performance analytics', category:'Liberty Global · Via EPAM · 2021–2023',
    description:'What can a modem tell us about Wi-Fi quality?',
    detail:'A Swiss telecom operator collected data from home modems and network equipment. I connected those readings with customer records so staff could investigate Wi-Fi quality alongside network performance.',
    role:'Data discovery and dashboards · Five-person analytics team',
    context:'EPAM Systems', experience:'role-epam',
    task:'Find out which questions about home Wi-Fi the operator could answer with data it already collected.',
    contribution:'I discussed priorities with client teams, explored the available data and wrote SQL to combine it in BigQuery. I built the dashboards in Looker. Data engineers maintained the pipelines.',
    outcome:'The operator’s teams used the dashboards to investigate home Wi-Fi quality alongside network conditions in a single view.',
    tools:'BigQuery · Looker · SQL · Python · Pandas', source:'exp_liberty_dashboards',
  },
];
const nikolaiExperience = [
 {
   years:'2024 — present', id:'role-opentext', company:'OpenText', role:'Lead Technical Consultant',
   summary:'I help customers decide where AI can improve the way they search, classify and process documents.',
   points:[
     'I work with users to choose a small set of tasks for a pilot and demonstrate where the platform works and where it falls short.',
     'I design tests for search and classification systems, including how to check the sources behind an answer and when to involve a domain expert.',
     'I help customers decide whether faster document processing justifies the cost of GPUs at their expected workload.',
     'I adapt document processing workflows to handle exceptions in customer data and teach teams how to change the workflows themselves.'
   ],
   tools:'Enterprise search · Document intelligence · Apache NiFi · AI-assisted Python scripting'
 },
 {
   years:'2021 — 2024', id:'role-epam', company:'EPAM Systems', role:'Data Practice Consultant',
   summary:'I advised teams at Liberty Global and Zalando on data platforms, analytics and migration planning.',
   points:[
     'I presented a telecom CTO with a migration plan based on interviews with the people who ran the existing platform.',
     'I built dashboards that helped a telecom operator investigate Wi-Fi performance in customers’ homes.',
     'For a team moving to Amazon Redshift, I reviewed queries and table structures with analysts and raised gaps in the migration plan with the people responsible for the transition.',
     'I was promoted to Manager grade in 2024.'
   ],
   tools:'SQL · BigQuery · Looker · Amazon Redshift'
 },
 {
   years:'2021 — 2022', company:'AB Handshake', role:'Technical Consultant · Contract',
   summary:'I helped telecom operators connect to a platform for exchanging fraud alerts.',
   points:[
     'I led technical onboarding, mapped the connections with each operator and coordinated integration work with engineering.',
     'To make it easier for operators to get started, I recommended offering an established fraud analytics product as the first step.'
   ],
   tools:'Technical consulting · Integration architecture · Telecom'
 },
 {
   years:'2012 — 2021', id:'role-nokia', company:'Nokia', role:'Pre-sales Engineer → Solutions Consultant',
   summary:'I helped mobile operators assess network management and automation software before committing to a purchase.',
   points:[
     'I led the network management design for a German LTE bid and agreed on interfaces with the radio, core network and billing teams.',
     'I worked directly with Nokia’s product teams to negotiate how the roadmap could accommodate operator requirements.',
     'Over several years, I helped an operator assess how network automation would fit its existing systems. The operator went on to buy the software.',
     'I calculated equipment and licensing costs for proposals and advised account teams on service estimates.'
   ],
   tools:'Solution architecture · Network management · Technical pre-sales'
 },
 {
   years:'2005 — 2012', company:'Siemens / Nokia Siemens Networks', role:'System Engineer → Technical Solution Manager',
   summary:'I commissioned messaging platforms for mobile operators across Europe and the Middle East.',
   points:[
     'In Paris, I helped commission a virtualised platform for messaging and mobile data services.',
     'In Dubai, I managed hardware and software migrations while keeping messaging services running.'
   ],
   tools:'Telecom platforms · VMware · Systems integration'
 },
];

const nikolai = {
 slug:'nikolai-khrustalev', name:'Nikolai Khrustalev',
 headline:'Where is AI', headlineEnd:'worth the', headlineAccent:'investment?',
 lead:'I’m a solution architect and technical consultant with over 20 years in enterprise technology. I work with customers to choose which problems to tackle, design the solution and build a prototype their teams can test.',
 specialisms:['Solution architecture.','AI & data consulting.','Technical pre-sales.'],
 focus:'Enterprise search, data & telecom', linkedin:'https://www.linkedin.com/in/khrustalev/',
 projectEyebrow:'Selected consulting work',
 product:{
   name:'2000nl', url:'https://app.2000nl.app/', image:'/images/2000nl/desktop-light.jpg', darkImage:'/images/2000nl/desktop-dark.jpg',
   alt:'The 2000nl vocabulary library on desktop',
   line:'A personal dictionary that turns words into daily practice.',
   detail:'I designed, launched and run 2000nl. Learners can save the meaning of a word as they encounter it and practise it later through spaced repetition. I designed the dictionary and translation APIs. With AI coding assistants, I built an agent that looks up words and asks the learner to confirm each addition to a collection.',
 },
 writing:['lego-for-presales','joy-of-being-an-llm-manager','how-we-incentivise-sales-and-delivery-engineers'],
 aboutTitle:'What’s worth', aboutAccent:'building?',
 about:[
 'When someone asks me to automate a process, I like to sit down with the people who do it. Which step takes the most time? How often does it happen? What would change if we made it faster?',
 'Sometimes a conversation is enough to rule out an idea. When the answer is less obvious, I like to build the smallest example that lets the customer try it and tell me what I missed.',
 'I work with customers to calculate the total cost of ownership and estimate the return on investment. Then we test the assumptions together. Would the project still pay off if each document took a little longer to review than we expected?',
 'Running my own software gives me a useful check on the advice I give. Every feature I add is also something I’ll have to explain, maintain and support.'
 ],
 description:'Nikolai Khrustalev, solution architect in Rotterdam. Enterprise AI, search and data consulting at OpenText, EPAM and Nokia. Selected projects, 2000nl and CV.',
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
