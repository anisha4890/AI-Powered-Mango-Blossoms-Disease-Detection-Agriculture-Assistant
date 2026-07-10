import { useState } from "react";
import axios from "axios";
import { FaRobot, FaPaperPlane } from "react-icons/fa";

export default function Chat() {

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {

    if (!question.trim() || loading) return;

    const userQuestion = question;

    const userMessage = {
      sender: "user",
      text: userQuestion,
    };

    setMessages((prev) => [...prev, userMessage]);

    setQuestion("");

    const formData = new FormData();

    formData.append("question", userQuestion);
    formData.append("disease", "Blossom Blight");
    formData.append("severity", "Moderate");
    formData.append("language", "en");

    try {

      setLoading(true);

      const res = await axios.post(
        "http://127.0.0.1:8000/chat",
        formData
      );

      const botMessage = {
        sender: "bot",
        text: res.data.answer,
      };

      setMessages((prev) => [...prev, botMessage]);

    } catch {

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Unable to connect with AI Assistant.",
        },
      ]);

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="space-y-8">

      {/* Heading */}

      <div>

        <h1 className="text-4xl font-bold text-green-900">
          AI Agricultural Assistant
        </h1>

        <p className="text-gray-600 mt-2">
          Ask anything related to mango blossom diseases,
          treatment, prevention and farming.
        </p>

      </div>

      {/* Chat */}

      <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

        {/* Header */}

        <div className="bg-green-700 text-white p-6 flex items-center gap-4">

          <FaRobot className="text-3xl" />

          <div>

            <h2 className="font-bold text-xl">
              AgriMitra AI
            </h2>

            <p className="text-sm">
              Agricultural Assistant
            </p>

          </div>

        </div>

        {/* Messages */}

        <div className="h-[450px] overflow-y-auto p-6 bg-gray-50">

          {messages.length === 0 && (

            <div className="text-center text-gray-400 mt-32">

              Start chatting with the AI Assistant.

            </div>

          )}

          {messages.map((msg, index) => (

            <div
              key={index}
              className={`mb-5 flex ${
                msg.sender === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >

              <div
                className={`max-w-lg px-5 py-3 rounded-2xl ${
                  msg.sender === "user"
                    ? "bg-green-700 text-white"
                    : "bg-white shadow"
                }`}
              >

                {msg.text}

              </div>

            </div>

          ))}

          {loading && (

            <div className="flex justify-start">

              <div className="bg-white shadow px-5 py-3 rounded-2xl text-gray-500 animate-pulse">

                🤖 Thinking...

              </div>

            </div>

          )}

        </div>

        {/* Input */}

        <div className="border-t p-5 flex gap-4">

          <input
            type="text"
            placeholder="Ask your question..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
            className="flex-1 border rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-green-500"
          />

          <button
            onClick={sendMessage}
            disabled={loading}
            className={`px-6 rounded-xl text-white transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-700 hover:bg-green-800"
            }`}
          >

            {loading ? "Thinking..." : <FaPaperPlane />}

          </button>

        </div>

      </div>

      {/* Suggested Questions */}

      <div className="bg-white rounded-3xl shadow-lg p-8">

        <h2 className="text-2xl font-bold mb-6">

          Suggested Questions

        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <button
            onClick={() =>
              setQuestion(
                "How can I prevent Blossom Blight?"
              )
            }
            className="border rounded-xl p-4 hover:bg-green-50 text-left"
          >
            How can I prevent Blossom Blight?
          </button>

          <button
            onClick={() =>
              setQuestion(
                "Which fungicide should I use?"
              )
            }
            className="border rounded-xl p-4 hover:bg-green-50 text-left"
          >
            Which fungicide should I use?
          </button>

          <button
            onClick={() =>
              setQuestion(
                "What causes Powdery Mildew?"
              )
            }
            className="border rounded-xl p-4 hover:bg-green-50 text-left"
          >
            What causes Powdery Mildew?
          </button>

          <button
            onClick={() =>
              setQuestion(
                "How to improve mango blossom health?"
              )
            }
            className="border rounded-xl p-4 hover:bg-green-50 text-left"
          >
            How to improve mango blossom health?
          </button>

        </div>

      </div>

    </div>

  );

}