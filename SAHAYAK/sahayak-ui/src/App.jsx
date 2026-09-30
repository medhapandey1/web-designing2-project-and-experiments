import { useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import AssistCards from "./components/AssistCards.jsx";
import SourceCited from "./components/SourceCited.jsx";
import Footer from "./components/Footer.jsx";
import ChatSidebar from "./components/ChatSidebar.jsx";

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);

  function handleUserId() {
    // TODO: wire this up to your real authentication flow.
    alert("User ID clicked — wire this up to your authentication flow.");
  }

  return (
    <div className="app">
      <Header onUserId={handleUserId} />
      <Hero onAskQuestion={() => setChatOpen(true)} />
      <AssistCards />
      <SourceCited />
      <Footer />
      <ChatSidebar
        open={chatOpen}
        onOpen={() => setChatOpen(true)}
        onClose={() => setChatOpen(false)}
      />
    </div>
  );
}
