import { startTransition, useEffect, useRef, useState } from "react";
import { getBotReply, getQuickReply } from "../utils/chatbot";

function Chatbot({ isOpen, onToggle, onOpen, onNavigate, chatbot, services, contact }) {
  const messageId = useRef(1);
  const endRef = useRef(null);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "assistant",
      text: chatbot.greeting
    }
  ]);

  useEffect(() => {
    endRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end"
    });
  }, [messages, isOpen]);

  const createMessage = (sender, text, actions = []) => {
    messageId.current += 1;

    return {
      id: messageId.current,
      sender,
      text,
      actions
    };
  };

  const queueBotReply = (reply) => {
    window.setTimeout(() => {
      startTransition(() => {
        setMessages((current) => [...current, createMessage("assistant", reply.text, reply.actions || [])]);
      });
    }, 260);
  };

  const submitPrompt = (text, reply) => {
    startTransition(() => {
      setMessages((current) => [...current, createMessage("user", text)]);
    });
    queueBotReply(reply);
  };

  const handleQuickAction = (action) => {
    const reply = getQuickReply(action.key, services, contact);
    submitPrompt(action.label, reply);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const value = input.trim();
    if (!value) {
      return;
    }

    const reply = getBotReply(value, services, contact);
    submitPrompt(value, reply);
    setInput("");
  };

  const handleMessageAction = (action) => {
    if (action.type === "scroll") {
      onNavigate(action.target);
      onOpen();
      return;
    }

    window.open(action.href, "_blank", "noopener,noreferrer");
  };

  return (
    <div className={`chatbot ${isOpen ? "chatbot--open" : ""}`}>
      {isOpen ? (
        <div className="chatbot-panel">
          <div className="chatbot-header">
            <div>
              <strong>{chatbot.name}</strong>
              <small>Jawaban cepat untuk calon klien</small>
            </div>
            <button type="button" className="chatbot-close" onClick={onToggle} aria-label="Tutup chatbot">
              x
            </button>
          </div>

          <div className="chatbot-body">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`chatbot-message chatbot-message--${message.sender}`}
              >
                <p>{message.text}</p>
                {message.actions?.length ? (
                  <div className="chatbot-actions">
                    {message.actions.map((action) => (
                      <button
                        key={`${message.id}-${action.label}`}
                        type="button"
                        className="chatbot-chip"
                        onClick={() => handleMessageAction(action)}
                      >
                        {action.label}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="chatbot-quick-actions">
            {chatbot.quickActions.map((action) => (
              <button
                key={action.key}
                type="button"
                className="chatbot-chip"
                onClick={() => handleQuickAction(action)}
              >
                {action.label}
              </button>
            ))}
          </div>

          <form className="chatbot-form" onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Tulis kebutuhan Anda"
              aria-label="Tulis kebutuhan Anda"
            />
            <button type="submit">Kirim</button>
          </form>
        </div>
      ) : (
        <button type="button" className="chatbot-trigger" onClick={onToggle} aria-label={`Buka ${chatbot.name}`}>
          <span className="chatbot-trigger__dot" />
          <span>{chatbot.name}</span>
        </button>
      )}
    </div>
  );
}

export default Chatbot;
