import { useSelector, useDispatch } from "react-redux";
import { updateInteraction } from "../redux/interactionSlice";
import API from "../services/api";

function InteractionForm() {
  const data = useSelector((state) => state.interaction);
  const dispatch = useDispatch();

  // Premium UI Classes
  const fieldClass =
    "w-full border border-slate-200 rounded-xl px-4 py-2 bg-slate-50/50 text-slate-800 text-sm transition-all duration-200 hover:bg-white focus:bg-white focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none cursor-default";

  const labelClass = "text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1 block";

  const suggestions = Array.isArray(data.ai_suggestions) ? data.ai_suggestions : [];

  // Function: Refine Text Summary
  const handleVoiceSummary = async () => {
    try {
      const res = await API.post("/voice-summary");
      dispatch(updateInteraction(res.data.updated_form));
    } catch (err) {
      console.error("Voice Summary Error:", err);
    }
  };

  // Function: Audio Readout (Instruction Step 3)
  const playAISummary = async () => {
    try {
      const res = await API.post("/generate-audio-summary");
      const spokenText = res.data.spoken_summary;

      const speech = new SpeechSynthesisUtterance(spokenText);
      speech.lang = "en-US";
      speech.rate = 0.95; // Professional pace
      window.speechSynthesis.speak(speech);

      alert("AI Summary Generated and Read Successfully");
    } catch (err) {
      console.error("Audio Summary Error:", err);
      alert("AI Audio Summary could not be generated. Ensure backend is running.");
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl h-full flex flex-col border border-slate-100 overflow-hidden font-sans">
      {/* Premium Header */}
      <div className="bg-slate-900 px-8 py-6 flex justify-between items-center shrink-0">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Interaction Record</h2>
          <p className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mt-1">Intelligent CRM Hub</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
          <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse"></span>
          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-tighter">AI Processing Active</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 lg:p-8 space-y-6 scrollbar-hide bg-slate-50/20">
        
        {/* HCP Identity & Logistics */}
        <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
          <div>
            <label className={labelClass}>HCP Full Name</label>
            <input className={`${fieldClass} font-semibold text-indigo-900`} value={data.hcp_name || ""} readOnly />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Type</label>
              <input className={fieldClass} value={data.interaction_type || ""} readOnly />
            </div>
            <div>
              <label className={labelClass}>Date</label>
              <input className={fieldClass} value={data.date || ""} readOnly />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Time</label>
              <input className={fieldClass} value={data.time || ""} readOnly />
            </div>
            <div>
              <label className={labelClass}>Attendees</label>
              <input className={fieldClass} value={data.attendees || ""} readOnly />
            </div>
          </div>
        </section>

        {/* Narrative & Voice Summary Tool */}
        <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <label className={labelClass}>Topics Discussed</label>
          <textarea className={`${fieldClass} min-h-[100px] leading-relaxed mb-3`} rows="3" value={data.topics_discussed || ""} readOnly />
          
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={handleVoiceSummary}
              className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-black text-white rounded-xl text-xs font-bold transition-all shadow-md active:scale-95"
            >
              🎙 Refine Topics with AI
            </button>
            <div className="text-[10px] text-slate-400 italic bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
              AI Voice Note Summary Generated
            </div>
          </div>
        </section>

        {/* Strategic Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
             <div>
                <label className={labelClass}>Materials Shared</label>
                <input className={fieldClass} value={data.materials_shared || ""} readOnly />
             </div>
             <div>
                <label className={labelClass}>Samples Distributed</label>
                <input className={fieldClass} value={data.samples_distributed || ""} readOnly />
             </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-center">
             <label className={`${labelClass} text-center mb-4`}>HCP Sentiment</label>
             <div className="flex justify-around items-center">
                {["Positive", "Neutral", "Negative"].map((s) => (
                  <div key={s} className="flex flex-col items-center gap-2">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] border-2 transition-all ${data.sentiment === s ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg font-bold' : 'bg-slate-50 border-slate-100 text-slate-300'}`}>
                      {s.charAt(0)}
                    </div>
                    <span className={`text-[9px] font-bold uppercase tracking-tighter ${data.sentiment === s ? 'text-indigo-600' : 'text-slate-400'}`}>{s}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* Outcomes & Audio Readout (Instruction Step 4) */}
        <section className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
          <div>
            <label className={labelClass}>Outcomes</label>
            <textarea className={fieldClass} rows="2" value={data.outcomes || ""} readOnly />
          </div>
          <div>
            <label className={labelClass}>Follow-up Actions</label>
            <textarea className={fieldClass} rows="2" value={data.follow_up_actions || ""} readOnly />
          </div>

          {/* AI Audio Readout Button */}
          <button
            onClick={playAISummary}
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold transition-all shadow-xl shadow-indigo-100 active:scale-[0.98]"
          >
            🔊 AI Summary Readout
          </button>
        </section>

        {/* AI Recommendations */}
        <section className="bg-gradient-to-br from-indigo-700 to-slate-900 p-8 rounded-[2rem] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
          <label className="text-indigo-200 text-[10px] font-black uppercase tracking-widest mb-5 block">AI Suggested Next Steps</label>
          <div className="space-y-3">
            {suggestions.map((item, index) => (
              <div key={index} className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/5 hover:bg-white/15 transition-all">
                <span className="flex-shrink-0 w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-lg">{index + 1}</span>
                <p className="text-sm font-medium text-indigo-50 leading-tight">{String(item)}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

export default InteractionForm;
