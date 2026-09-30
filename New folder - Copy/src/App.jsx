import { useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import AssistCards from "./components/AssistCards.jsx";
import SourceCited from "./components/SourceCited.jsx";
import Footer from "./components/Footer.jsx";
import ChatSidebar from "./components/ChatSidebar.jsx";

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);

  function handleGetStarted() {
    // Scroll to guidance section or open chat
    const guidanceSection = document.getElementById("guidance");
    if (guidanceSection) {
      guidanceSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="app">
      <Header onGetStarted={handleGetStarted} />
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