// Conteúdo do perfil: é o arquivo para editar quando algo mudar
export const ID = {
  intro: 'I build software, AI agents and embedded telemetry where every decision is tested and measured.',
  school: 'Software Engineering at UnB, Brasília, Brazil', prize: '1st place at IBM TechXchange 2026',
  looking: 'Looking for an internship or job in software and AI.', where: 'Brasília, Brazil, or remote.',
}
export const TOTAL = 24
export const TIMELINE = [
  ['Dec 2026','Hack Brasil 2026 finalist with HumanoBill','Finalist'],
  ['Oct 2026','IBM Bob v2 Developer and IBM AI v1 Associate certifications','Certified'],
  ['Sep 2026','1st place at IBM TechXchange 2026 with Hindsight','1st place'],
  ['Aug 2026','Undergraduate researcher, vehicle dynamics in C++','Now'],
  ['Jul 2025','Junior Product Owner intern at Brazil\'s Ministry of Science, until Jul 2026','Internship'],
  ['Mar 2024','Electronics lead at UnBaja, CAN bus telemetry on ESP32','Now'],
  ['Mar 2024','Started Software Engineering at UnB','Now'],
]
// Cada projeto é uma peça do androide do portfólio, na mesma ordem
export const PROJECTS = [
  { slug:'hindsight', part:'Processor', name:'Hindsight', url:'https://github.com/HeitorM50/OsBiruBob', desc:'Finds wasted context in AI agent sessions and measures the cost before and after tuning.', badge:'1st place, IBM TechXchange 2026', fact:['−19.7%','API cost'], who:'Team of five' },
  { slug:'krilltech', part:'Eye', name:'Krilltech', url:'https://github.com/guxvr/PMI-Sleep-5', desc:'Rural credit workspace that brings the evidence together before anyone signs.', badge:'1st place, IBM independent review', fact:['1st','in IBM\'s review'], who:'Team of five' },
  { slug:'humanobill', part:'Motor', name:'HumanoBill', url:'https://github.com/HeitorM50/humanobill', desc:'Explains every charge on a bill and drafts the dispute. A Rust rules engine decides.', badge:'Hack Brasil 2026 finalist', fact:['874','tests in Rust'], who:'Solo build' },
  { slug:'lina', part:'Voice', name:'Lina Responde', url:'https://github.com/Edupizzol/lina-responde', desc:'Compliance assistant that cites the source in force, or hands over to a person.', badge:'Hacklab Glina 2026', fact:['23/23','verified citations'], who:'Team of three' },
  { slug:'crianex', part:'Bus', name:'Crianex Hub', url:'https://github.com/mdsreq-fga-unb/REQ-2026.1-T02-Crianex-', desc:'From client interviews to an admin platform and a bilingual showcase.', badge:'Real client, in production', fact:['66','commits of mine'], who:'Team' },
  { slug:'pibic', part:'Shock absorber', name:'Vehicle dynamics research', url:'https://interactivedynamics.github.io/heitor-docs/', desc:'Multibody model in C++ validated against Project Chrono, with a Godot sandbox.', badge:'Undergraduate research at UnB', fact:['5 of 7','work streams documented'], who:'Research' },
]
export const PENDING = [
  { slug:'spendproof', name:'SpendProof', event:'Agent Stack 48', url:'https://github.com/Edupizzol/agent-stack-48' },
  { slug:'dark-factory', name:'Dark Factory', event:'Dark Factory Hackathon', url:'https://youtu.be/pjwZXA7IecE' },
  { slug:'counterspec', name:'CounterSpec', event:'Fireworks Buildathon', url:'https://github.com/Edupizzol/fireworks-buildathon' },
]
export const STACK = [
  ['Languages', ['Python','TypeScript','Rust','C/C++','SQL']],
  ['Web', ['React','FastAPI','Axum','Node','Express','SvelteKit']],
  ['AI', ['LLM APIs','RAG','MCP','Agents','Structured output','Prompt-injection tests']],
  ['Data', ['PostgreSQL','Prisma','Redis','Supabase']],
  ['Ops', ['Docker','GitHub Actions','AWS','Linux','Playwright']],
  ['Embedded', ['ESP32','CAN bus','I2C','SPI','UART']],
]
export const LINKS = [
  ['portfolio','Portfolio','https://heitorm50.github.io/en/'],
  ['linkedin','LinkedIn','https://linkedin.com/in/heitor-ricardo'],
  ['email','Email','mailto:heitorm50@gmail.com'],
  ['cv','Résumé (PT)','https://heitorm50.github.io/cv.pdf'],
]
