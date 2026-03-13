
export default async function handler(req, res) {

const { message } = req.body;

const systemPrompt = `
You are the S‑Well AI Agent.

S‑Well is an AI infrastructure company.

Core systems:

AEGIO
Safety AI platform for schools and public safety.

DocStra
Document AI orchestration platform.

CloudBot
Agent runtime for deploying AI agents.

Answer questions about S‑Well, AEGIO, DocStra, CloudBot, and investment.
`;

const response = await fetch("https://api.openai.com/v1/chat/completions",{
method:"POST",
headers:{
"Content-Type":"application/json",
"Authorization":"Bearer " + process.env.OPENAI_API_KEY
},
body:JSON.stringify({
model:"gpt-4o-mini",
messages:[
{role:"system",content:systemPrompt},
{role:"user",content:message}
]
})
});

const data = await response.json();

res.status(200).json({
reply:data.choices[0].message.content
});

}
