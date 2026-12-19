// Conteúdo do perfil: é o arquivo para editar quando algo mudar
export const ID = {
  name: 'Heitor Ricardo', eyebrow: 'FULL STACK // TOWARDS AI ENGINEER',
  intro: 'Full-stack developer and Software Engineering student at UnB. I build end to end with Python, TypeScript and React, and I am deepening my skills to work as an AI Engineer.',
}
export const TIMELINE = [
  ['Dec 2026','Hack Brasil 2026 finalist with HumanoBill','FINALIST'],
  ['Oct 2026','IBM Bob v2 Developer and IBM AI Associate certifications','CERT'],
  ['Sep 2026','1st place at IBM TechXchange 2026 with Hindsight','1ST PLACE'],
  ['Aug 2026','Undergraduate researcher (PIBIC), vehicle dynamics in C++','RESEARCH'],
  ['Jul 2025','Product Owner Jr. intern at MCTI, shipped ExtracaoRDA','INTERN'],
  ['Mar 2024','Electronics lead at UnBaja, CAN bus telemetry on ESP32','LEAD'],
  ['Mar 2024','Started Software Engineering at UnB','INIT'],
]
export const PROJECTS = [
  { slug:'humanobill', name:'HumanoBill', url:'https://github.com/HeitorM50/humanobill', img:'humanobill.jpg', desc:'Reads bills and flags improper charges with their legal basis. Gemini extracts, a Rust rules engine decides.', tags:['Rust','React','Gemini'], badge:'HACK BRASIL 2026 FINALIST', hot:true, who:'SOLO BUILD' },
  { slug:'hindsight', name:'Hindsight', url:'https://github.com/HeitorM50/OsBiruBob', img:'hindsight.jpg', desc:'Finds context waste in AI agent sessions. Team-measured: -19.7% API cost.', tags:['TypeScript','React','Vitest'], badge:'1ST · IBM TECHXCHANGE 2026', hot:true, who:'TEAM' },
  { slug:'lina-responde', name:'Lina Responde', url:'https://github.com/Edupizzol/lina-responde', img:'lina.jpg', desc:'Compliance assistant that answers only from documents in force and cites the source.', tags:['Python','FastAPI','BM25'], badge:'HACKLAB GLINA 2026', who:'TEAM OF 3' },
  { slug:'spendproof', name:'SpendProof', url:'https://github.com/Edupizzol/agent-stack-48', img:'spendproof.jpg', desc:'MCP agent over public-spending data. Every number ships with a verifiable receipt.', tags:['Python','MCP','Gemini'], badge:'AGENT STACK 48', who:'PAIR' },
  { slug:'logos', name:'Logos', url:'https://github.com/HeitorM50/logos-incidentes', img:'logos.jpg', desc:'Incident control room for a 5,000-truck fleet. 512 automated tests.', tags:['FastAPI','PostgreSQL','React'], badge:'TECHNICAL CASE', who:'SOLO' },
  { slug:'loja-dev', name:'Loja Dev', url:'https://github.com/HeitorM50/loja-dev-juntosefaz', img:'lojadev.jpg', desc:'Pix store with HMAC-signed, idempotent webhooks. Deployed on AWS.', tags:['Node','Prisma','Docker'], badge:'TECHNICAL CHALLENGE', who:'SOLO' },
]
export const STACK = [
  ['LANG', ['Python','TypeScript','Rust','C/C++','SQL']],
  ['WEB', ['React','FastAPI','Axum','Node','Express','SvelteKit']],
  ['AI', ['LLM APIs','RAG','MCP','Agents','Structured output','Prompt-injection tests']],
  ['DATA', ['PostgreSQL','Prisma','Redis','Supabase']],
  ['OPS', ['Docker','GitHub Actions','AWS','Linux','Playwright']],
  ['HW', ['ESP32','CAN bus','I2C','SPI','UART']],
]
export const LINKS = [
  ['portfolio','PORTFOLIO','https://heitorm50.github.io/en/'],
  ['linkedin','LINKEDIN','https://linkedin.com/in/heitor-ricardo'],
  ['email','EMAIL','mailto:heitorm50@gmail.com'],
  ['cv','RÉSUMÉ','https://heitorm50.github.io/cv.pdf'],
]

