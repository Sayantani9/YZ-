// All site content lives here. Edit this file to add services, projects, portfolios or team members.
const SIH26 = 'Selected as a Government of India, Smart India Hackathon 2026 Semi-Finalist.';
const MAUSAM_BASE = 'https://raw.githubusercontent.com/Sayantani9/YZ-/main/assets/mausam%3A/';
const MAUSAM_SCREENS = ['Commuter','Traveler','Beach and Surf','Agriculture and Gardening','Outdoor Fitness','Event Planner','Health-conscious','Parents and Family'];

const SERVICES = [
 {n:'01',tag:'SAAS',title:'Billing software',text:'A digital cash register for shops and counters: invoices, GST-ready bills, daily sales and customer records.',price:'Monthly subscription · quotation-based'},
 {n:'02',tag:'SAAS',title:'Food-safety & compliance records',text:'Digital HACCP-style logs for temperatures, checks and audits, replacing paper registers.',price:'Quotation-based'},
 {n:'03',tag:'BUILD',title:'E-commerce',text:'Online shops with catalogue, cart, payments and order management, ready to sell.',price:'Quotation-based'},
 {n:'04',tag:'BUILD',title:'Food delivery apps',text:'Your own ordering and delivery app for restaurants, so orders and customers stay yours.',price:'Quotation-based'},
 {n:'05',tag:'BUILD',title:'Custom software',text:'Tailor-made business applications designed around how your team actually works.',price:'Quotation-based'},
 {n:'06',tag:'BRAND',title:'Websites & branding',text:'A clear digital presence: website, identity and the pages that bring in customers.',price:'Quotation-based'}
];

const HARDWARE = [
 {t:'Billing & invoicing',d:'Quotes, bills and payments in one place.'},
 {t:'Inventory & stock',d:'Know what is in the store, what is low and what to reorder.'},
 {t:'Service & repair desk',d:'Job cards, status tracking and customer updates.'},
 {t:'Suppliers & purchasing',d:'Purchase orders, supplier history and pending deliveries.'},
 {t:'Dealers & orders',d:'Order intake, dispatch and outstanding balances.'},
 {t:'AI agents & automation',d:'Agents that draft quotes, chase payments and flag problems.'}
];

const PROJECTS = [
 {name:'Smart Waste System',url:'https://shuddh-main-2.vercel.app',host:'shuddh-main-2.vercel.app',tag:'AI + IOT / WASTE',desc:'AI-driven waste segregation system combining multi-sensor inputs with an optimized classification pipeline.',sih:'Selected as a Smart India Hackathon 2025 & 2026 Semi-Finalist.',metric:'79% reported accuracy · optimized multi-sensor + AI pipeline',shows:'Waste segregation / multi-sensor classification'},
 {name:'Pistons Autopedia',url:'https://piston-s-autopedia.vercel.app/',host:'piston-s-autopedia.vercel.app',tag:'AUTOMOTIVE / KNOWLEDGE PLATFORM',desc:'Interactive automotive encyclopedia for vehicle discovery, specifications and structured car knowledge.',metric:'Vehicle discovery · interactive specifications',shows:'Car discovery / vehicle knowledge'},
 {name:'Rakshak',url:'https://rakshak-weld.vercel.app',host:'rakshak-weld.vercel.app',tag:'CYBERSECURITY / BIHAR CYBER PROJECT',desc:'Real-time cyber threat reporting and operational intelligence interface built around rapid reporting and triage.',metric:'40% reported manual triage-time reduction · Python + Flask',shows:'Cyber threat reporting / rapid triage'},
 {name:'Vayunetra',url:'https://vayunetra-five.vercel.app',host:'vayunetra-five.vercel.app',tag:'ENVIRONMENT / ML',desc:'Satellite-based air-quality forecasting using remote-sensing datasets and machine-learning regression models.',sih:SIH26,metric:'87% reported accuracy · remote sensing + ML',shows:'Satellite AQI forecasting / environmental intelligence'},
 {name:'Smart Attendance System',url:'https://sayantani9.github.io/SMART-ATTENDANCE-SYSTEM_COGNIZANT/',host:'sayantani9.github.io/SMART-ATTENDANCE-SYSTEM_COGNIZANT/',tag:'COGNIZANT / FINALIST PROJECT',desc:'Computer-vision and IoT attendance system designed to automate recognition and reduce repetitive manual operations.',metric:'95% reported accuracy · 70% manual time saved',shows:'Computer vision / automated attendance'},
 {name:'Tendrix',url:'https://tendrix-site.vercel.app/#innovations',host:'tendrix-site.vercel.app/#innovations',tag:'ROBOTICS + ML / L&T PROJECT',desc:'Bio-inspired tentacle gripper robotic arm paired with an ML emergency-landing control concept for power-loss scenarios.',metric:'Robotic manipulation · emergency landing control',shows:'Robotic manipulation / emergency control'},
 {name:'ROADPULSE',kind:'roadpulse',url:'https://civic-fix-27.preview.emergentagent.com/dashboard',host:'civic-fix-27.preview.emergentagent.com/dashboard',tag:'CIVIC OPERATIONS',desc:'A civic-fix dashboard interface presented as an operational web application for tracking and managing reported public issues.',sih:SIH26,metric:'Dashboard workflow · issue-focused civic operations',shows:'Civic issues / operational dashboard'},
 {name:'NIRIKSH',url:'https://niriksh-command-center.vercel.app/',host:'niriksh-command-center.vercel.app',tag:'COMMAND CENTER',desc:'A command-center style web application designed around centralized monitoring, information and operational visibility.',sih:SIH26,metric:'Command interface · centralized operational view',shows:'Monitoring / command-center UX'},
 {name:'MAUSAM WEBAPP',url:'https://mausam-blond.vercel.app/',host:'mausam-blond.vercel.app',tag:'WEATHER INTELLIGENCE',desc:'Hyper-local, persona-driven weather intelligence built around contextual forecasts, alerts and recommendations.',sih:SIH26,metric:'India-focused weather intelligence · contextual user feeds',shows:'Weather / personalization / actionable forecasts'},
 {name:'MAUSAM APPLICATION',kind:'mausam',url:'https://app.emergent.sh/share-preview?app=exp%3A%2F%2Fmausam-family.preview.emergentagent.com%3Fexpo_go_prompt_device_auth%3D1%26expo_go_device_auth_verification_uri_override%3Dapp.emergent.sh&job_id=6b70cfb8-bd7e-45c2-8d37-de104c44b559',host:'MAUSAM / EXPO GO MOBILE BUILD',tag:'WEATHER / PERSONA APP',desc:'Mobile companion build for MAUSAM, presented through Expo Go for on-device testing and preview.',sih:SIH26,metric:'Expo Go preview · iOS + Android testing path',shows:'Mobile weather experience / 08 persona screens',cta:'TRY MAUSAM APP',overlay:'MOBILE APP PREVIEW'},
 {name:'KAARYA',suffix:'[WITH AI]',url:'https://kaarya-9fn9.vercel.app/',host:'kaarya-9fn9.vercel.app',tag:'KAARYA × WHY Z? AI',desc:'Take a workspace that already works, then add an intelligence layer. WHY Z? AI solutions turn repetitive work into assisted workflows and surface the right information faster.',metric:'AI integration · workflow intelligence · product experience',shows:'Existing product × AI layer / smarter workflows'},
 {name:'RAKSHA',url:'https://rakshak-sand.vercel.app/',host:'rakshak-sand.vercel.app',tag:'DELHI POLICE / RAKSHA',desc:'A Delhi Police project presented as a focused digital interface for public-facing safety and operational use.',metric:'Delhi Police project · digital safety interface · live build',shows:'Public-facing digital experience / safety interface'},
 {name:'ECOKADAI',url:'https://ecokadai.vercel.app/#product',host:'ecokadai.vercel.app/#product',tag:'ECOKADAI / PRODUCT',desc:'EcoKadai is a live project in the WHY Z? network, opening directly at its product section.',metric:'Live product experience · web build · direct product view',shows:'Product interface / live web experience'},
 {name:'Wanna Intern?',url:'https://sanghamitra-xi.vercel.app/',host:'sanghamitra-xi.vercel.app',tag:'WHY Z? / INTERNSHIPS',desc:'Want to build real things with WHY Z? Head to our internship hub. Applications are open for the November cohort.',metric:'November cohort · internships open · start here',shows:'Internship opportunities / application pathway',cta:'I WANNA INTERN',overlay:'WHY Z? — WANNA INTERN?'},
 {name:'RUNWAY',url:'https://runway-nine-green.vercel.app/',host:'runway-nine-green.vercel.app',tag:'RUNWAY / WEB PROJECT',desc:'Runway is part of the WHY Z? live project network. Open the deployed build to explore its interface and functionality.',metric:'Live deployment · interactive web experience',shows:'Product interface / live web build'},
 {name:'FRESHY',url:'https://freshy-alpha.vercel.app/',host:'freshy-alpha.vercel.app',tag:'FRESHY / INVENTORY INTELLIGENCE',desc:'A proactive grocery inventory and waste-prevention concept, using coordinated replenishment decisions across a simulated multi-store network.',metric:'Perishable inventory · replenishment planning · waste prevention',shows:'Grocery inventory / multi-store coordination'}
];

const PORTFOLIOS = [
 {name:'APR',url:'https://aprportfolio.vercel.app/',host:'aprportfolio.vercel.app',tag:'APR / LIVE',desc:'Portfolio website build included in the WHY Z? portfolio archive, with the live experience embedded directly into the site.',metric:'Live portfolio · web experience · direct build access',shows:'Portfolio design / personal web presence'},
 {name:"SHINE'S",url:'https://shine-sportfolio.vercel.app/',host:'shine-sportfolio.vercel.app',tag:'SHINE / LIVE',desc:"Sayantani's personal developer portfolio, featuring a game-gated profile experience and direct links to her projects, GitHub, LinkedIn and LeetCode.",metric:'Interactive profile · Flappy Bird entry · developer work showcase',shows:'Personal brand / interactive portfolio'},
 {name:"AKSHAY'S",url:'https://akshay-portfolio-gray.vercel.app/#bay-formula-kart',host:'akshay-portfolio-gray.vercel.app/#bay-formula-kart',tag:'AKSHAY / AUTOMOTIVE ENGINEERING',desc:'Personal portfolio of Akshay P. Raj, a mechanical engineer and automotive enthusiast, including his Formula Kart design and development work with Team Falcon Racing.',metric:'Mechanical engineering · Formula Kart development · automotive R&D',shows:'Formula Kart project study / engineering portfolio'}
];

const GH = 'https://raw.githubusercontent.com/Sayantani9/YZ-/main/assets/';
const TEAM = [
 {name:'G. Sayantani M.B.',role:'Founding Member',li:'https://www.linkedin.com/in/g-sayantani-mb-65337230/',img:GH+'sayantani_prf.png'},
 {name:'Akshay Perumal Raj',role:'Team Member',li:'https://www.linkedin.com/in/akshay-p-raj/',img:'https://unavatar.io/linkedin/akshay-p-raj'},
 {name:'Sarvajeeth T',role:'Team Member',li:'https://www.linkedin.com/in/sarvajeeth-t-a60b1a331/',img:GH+'sarvajeeth_prf.jpeg'},
 {name:'Sanjhana Selvakumar',role:'Team Member',li:'https://www.linkedin.com/in/sanjhana-selvakumar-3bb3a9327/',img:GH+'sanjhana_prf.jpeg'},
 {name:'Sanjay Shriram N',role:'Team Member',li:'https://www.linkedin.com/in/sanjay-shriram-n-736620327/',img:'https://unavatar.io/linkedin/sanjay-shriram-n-736620327'},
 {name:'Benishaaloysius Pros',role:'Team Member',li:'https://www.linkedin.com/in/benishaaloysius-pros-1ba125395/',img:'https://unavatar.io/linkedin/benishaaloysius-pros-1ba125395'}
];
