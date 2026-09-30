import { useEffect, useRef, useState } from "react";
import "./ChatSidebar.css";

const INITIAL_MESSAGES = [
  {
    role: "bot",
    text: "Namaste 🙏 I'm Sahayak. Ask me about Ayurvedic IP, patents or regulations.",
  },
];

type ChatSidebarProps = { open: boolean; onOpen: () => void; onClose: () => void };

export default function ChatSidebar({ open, onOpen, onClose }: ChatSidebarProps) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [expanded, setExpanded] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, open]);

  // reset to the docked sidebar size whenever the panel is closed,
  // so it doesn't reopen full-screen next time
  useEffect(() => {
    if (!open) setExpanded(false);
  }, [open]);

  function sendMessage() {
    const text = input.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    // Static demo reply — swap this for a real API call to your backend.
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "Thanks for your question. This is a static demo reply — connect a backend to return real, source-cited answers.",
        },
      ]);
    }, 400);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") sendMessage();
  }

  return (
    <>
      {!open && (
        <button className="chat-launcher" onClick={onOpen}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
          Chat with IPSakti
        </button>
      )}

      {/* touching anywhere outside the panel returns the page to normal */}
      <div className={`overlay ${open ? "open" : ""}`} onClick={onClose} />

      <aside
        className={`chat-panel ${open ? "open" : ""} ${expanded ? "expanded" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="chat-head">
          <div className="title">
            <svg width="20" height="20" viewBox="0 0 64 64" aria-hidden="true">
              <path d="M32 40 C26 26 12 22 4 30 C12 34 22 36 32 40 Z" fill="#e2a13d" />
              <path d="M32 40 C38 26 52 22 60 30 C52 34 42 36 32 40 Z" fill="#e2a13d" />
            </svg>
            Ask Sahayak
          </div>
          <div className="chat-head-actions">
            <button
              className="expand-btn"
              onClick={() => setExpanded((v) => !v)}
              aria-label={expanded ? "Collapse chat" : "Expand chat to full screen"}
              title={expanded ? "Collapse" : "Expand to full screen"}
            >
              {expanded ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="4 14 10 14 10 20" />
                  <polyline points="20 10 14 10 14 4" />
                  <line x1="14" y1="10" x2="21" y2="3" />
                  <line x1="3" y1="21" x2="10" y2="14" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 3 21 3 21 9" />
                  <polyline points="9 21 3 21 3 15" />
                  <line x1="21" y1="3" x2="14" y2="10" />
                  <line x1="3" y1="21" x2="10" y2="14" />
                </svg>
              )}
            </button>
            <button onClick={onClose} aria-label="Close chat">
              &times;
            </button>
          </div>
        </div>

        <div className="chat-body" ref={bodyRef}>
          {messages.map((m, i) => (
            <div className={`msg ${m.role}`} key={i}>
              {m.text}
            </div>
          ))}
        </div>

        <div className="chat-input-row">
          <input
            type="text"
            placeholder="Type your question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="send-btn" onClick={sendMessage} aria-label="Send">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
      </aside>
    </>
  );
}