import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  hcp_name: "",
  interaction_type: "Meeting",
  date: "",
  time: "",
  attendees: "",
  topics_discussed: "",
  materials_shared: "",
  samples_distributed: "",
  sentiment: "",
  outcomes: "",
  follow_up_actions: "",
  ai_suggestions: [],
  chat_history: []
};

const interactionSlice = createSlice({
  name: "interaction",
  initialState,
  reducers: {
    updateInteraction(state, action) {
  return {
    ...state,
    ...action.payload,
    ai_suggestions: Array.isArray(action.payload.ai_suggestions)
      ? action.payload.ai_suggestions
      : []
  };
},
    addChatMessage(state, action) {
      state.chat_history.push(action.payload);
    }
  }
});

export const { updateInteraction, addChatMessage } = interactionSlice.actions;
export default interactionSlice.reducer;