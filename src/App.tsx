import { useState } from 'react'
import './App.css'

function App() {
  const [input, setInput] = useState('')
  const [isWorking, setIsWorking] = useState(false)
  const [messages, setMessages] = useState<
    Array<{ id: string; role: 'user' | 'agent'; content: string }>
  >([
    {
      id: crypto.randomUUID(),
      role: 'agent',
      content:
        "Hi — I'm Toolrai. Tell me what you want to build, and I’ll break it into steps and run “tools” to help.",
    },
  ])

  const [toolLog, setToolLog] = useState<
    Array<{ id: string; title: string; status: 'queued' | 'running' | 'done' }>
  >([
    { id: crypto.randomUUID(), title: 'web.search (disabled by default)', status: 'done' },
    { id: crypto.randomUUID(), title: 'filesystem.write (simulated)', status: 'done' },
  ])

  async function runAgent(prompt: string) {
    setIsWorking(true)
    const userMsg = { id: crypto.randomUUID(), role: 'user' as const, content: prompt }
    setMessages((m) => [...m, userMsg])
    setInput('')

    const toolId = crypto.randomUUID()
    setToolLog((t) => [{ id: toolId, title: 'agent.plan', status: 'running' }, ...t])

    await new Promise((r) => setTimeout(r, 450))
    setToolLog((t) => t.map((x) => (x.id === toolId ? { ...x, status: 'done' } : x)))

    const response = makeMockAgentReply(prompt)
    const agentMsg = { id: crypto.randomUUID(), role: 'agent' as const, content: response }
    setMessages((m) => [...m, agentMsg])
    setIsWorking(false)
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true" />
          <div className="brand-text">
            <div className="brand-name">Toolrai</div>
            <div className="brand-subtitle">AI agent workspace</div>
          </div>
        </div>
        <div className="topbar-actions">
          <span className={`status ${isWorking ? 'busy' : 'ready'}`}>
            {isWorking ? 'Working…' : 'Ready'}
          </span>
        </div>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <div className="panel">
            <div className="panel-title">Tools</div>
            <div className="panel-subtitle">What the agent is doing</div>
            <div className="tool-list" role="list">
              {toolLog.map((t) => (
                <div key={t.id} className="tool-item" role="listitem">
                  <span className={`dot ${t.status}`} aria-hidden="true" />
                  <span className="tool-title">{t.title}</span>
                  <span className={`tool-status ${t.status}`}>{t.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="panel">
            <div className="panel-title">Quick prompts</div>
            <div className="quick-grid">
              {[
                'Build me a landing page for Toolrai',
                'Add login + saved chats',
                'Make this look more futuristic',
                'Connect to a real AI API later',
              ].map((p) => (
                <button
                  key={p}
                  className="quick"
                  onClick={() => void runAgent(p)}
                  disabled={isWorking}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <main className="main">
          <div className="chat">
            <div className="chat-header">
              <div className="chat-title">Agent chat</div>
              <div className="chat-hint">
                Tip: start with “Build a …” and include what you want it to do.
              </div>
            </div>

            <div className="messages" aria-live="polite">
              {messages.map((m) => (
                <div key={m.id} className={`msg ${m.role}`}>
                  <div className="avatar" aria-hidden="true">
                    {m.role === 'user' ? 'You' : 'TR'}
                  </div>
                  <div className="bubble">{m.content}</div>
                </div>
              ))}
            </div>

            <form
              className="composer"
              onSubmit={(e) => {
                e.preventDefault()
                if (!input.trim() || isWorking) return
                void runAgent(input.trim())
              }}
            >
              <input
                className="composer-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Message Toolrai…"
                disabled={isWorking}
              />
              <button className="composer-send" type="submit" disabled={!input.trim() || isWorking}>
                Send
              </button>
            </form>
          </div>
        </main>
      </div>
    </div>
  )
}

export default App

function makeMockAgentReply(prompt: string) {
  const lower = prompt.toLowerCase()
  const wantsLanding = lower.includes('landing')
  const wantsLogin = lower.includes('login')
  const wantsFuturistic = lower.includes('futur') || lower.includes('cyber') || lower.includes('sci')
  const wantsRealApi = lower.includes('api') || lower.includes('openai') || lower.includes('anthropic')

  const steps: string[] = []
  if (wantsLanding) steps.push('Draft a hero section, feature cards, and CTA.')
  if (wantsLogin) steps.push('Add auth (email+password) and persist chats per user.')
  if (wantsFuturistic) steps.push('Adjust theme: darker surfaces, neon accents, subtle gradients.')
  if (wantsRealApi) steps.push('Add a small server endpoint to proxy to an AI provider safely.')

  if (steps.length === 0) {
    steps.push('Clarify the goal and success criteria.')
    steps.push('Break it into small tasks.')
    steps.push('Implement one piece at a time.')
  }

  return [
    'Here’s a beginner-friendly plan:',
    ...steps.map((s, i) => `${i + 1}. ${s}`),
    '',
    'If you want, tell me: what should Toolrai help users do (chat only, or also run tasks like “summarize PDFs”, “generate code”, etc.)?',
  ].join('\n')
}
