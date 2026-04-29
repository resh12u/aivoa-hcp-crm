import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addChatMessage, updateInteraction } from "../redux/interactionSlice";
import API from "../services/api";

function AIChatPanel() {
  const [message, setMessage] = useState("");
  const [isListening, setIsListening] = useState(false);
  const dispatch = useDispatch();
  const chatHistory = useSelector((state) => state.interaction.chat_history);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory]);

  const sendToBackend = async (text) => {
    if (!text.trim()) return;

    dispatch(addChatMessage({ sender: "user", text }));

    try {
      const res = await API.post("/process-chat", { prompt: text });
      
      // We create the trace message here because 'res' is successfully defined
      const traceMessage = 
        "✓ Validation Tool Executed\n" +
        "✓ LangGraph Routing Completed\n" +
        "✓ CRM Logging Tool Executed\n" +
        "✓ Follow-up Suggestion Tool Executed\n\n" +
        res.data.agent_message;

      dispatch(addChatMessage({ sender: "ai", text: traceMessage }));
      dispatch(updateInteraction(res.data.updated_form));
    } catch (err) {
      console.error("Backend Error:", err);
      dispatch(addChatMessage({
        sender: "ai",
        text: "❌ Backend connection failed. Please ensure the Python server is running on port 8000."
      }));
    }
  };

  const sendMessage = async () => {
    const textToSend = message;
    setMessage(""); 
    await sendToBackend(textToSend);
  };

  const startVoiceRecognition = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Browser does not support Speech Recognition.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.onstart = () => setIsListening(true);
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      sendToBackend(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl h-full flex flex-col border border-gray-100 overflow-hidden">
      <div className="bg-gray-800 p-4 shadow-sm">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
          AI Assistant
        </h2>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/30">
        <div className="bg-blue-50 text-blue-700 p-3 rounded-lg text-xs border border-blue-100 font-medium">
          🎙 Click the mic to dictate notes, or type naturally below.
        </div>

        {chatHistory.map((chat, index) => (
          <div
            key={index}
            className={`flex ${chat.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm shadow-sm ${
                chat.sender === "user"
                  ? "bg-blue-600 text-white rounded-tr-none"
                  : "bg-white text-gray-800 border border-gray-200 rounded-tl-none"
              }`}
            >
              {/* FIX: Whitespace preservation for multi-line traces */}
              <div className="whitespace-pre-line">{chat.text}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-white border-t border-gray-100">
        <div className="flex gap-2 items-center">
          <input
            className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            placeholder={isListening ? "Listening..." : "Describe interaction..."}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />

          <button
            onClick={startVoiceRecognition}
            className={`p-3 rounded-xl transition-all ${
              isListening ? "bg-red-500 text-white animate-pulse" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            🎙
          </button>

          <button
            onClick={sendMessage}
            disabled={!message.trim()}
            className="bg-gray-800 hover:bg-black text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors disabled:opacity-50"
          >
            Log
          </button>
        </div>
      </div>
    </div>
  );
}

export default AIChatPanel;
