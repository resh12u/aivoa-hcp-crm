from tools import (
    log_interaction_tool,
    edit_interaction_tool,
    summarize_interaction_tool,
    suggest_followup_tool,
    validate_interaction_tool,
    topic_summary_tool
    
)

def run_hcp_agent(user_prompt: str, current_form: dict):
    lower_prompt = user_prompt.lower()

    # ---------- EDIT ROUTE ----------
    if any(word in lower_prompt for word in ["sorry", "change", "actually", "update", "correct"]):
        # Step 1: Update specific fields
        updated = edit_interaction_tool.invoke({
            "current_data": str(current_form),
            "user_prompt": user_prompt
        })

        # Step 2: Refresh all dependent AI fields based on the new data
        refreshed_topic = topic_summary_tool.invoke({
            "user_prompt": str(updated)
        })

        refreshed_summary = summarize_interaction_tool.invoke({
            "user_prompt": str(updated)
        })

        refreshed_suggestions = suggest_followup_tool.invoke({
            "user_prompt": str(updated)
        })

        # Step 3: Assign refreshed values
        updated["topics_discussed"] = refreshed_topic
        updated["outcomes"] = refreshed_summary
        updated["ai_suggestions"] = refreshed_suggestions

        return {
            "updated_form": updated,
            "agent_message": "Edit Interaction Tool executed successfully. Requested fields and dependent records have been updated."
        }

    # ---------- VALIDATION GATE ----------
    validation = validate_interaction_tool.invoke({
        "user_prompt": user_prompt
    })

    # Note: Using INCOMPLETE or INVALID based on your specific tool logic
    if "INVALID" in validation.upper() or "INCOMPLETE" in validation.upper():
        return {
            "updated_form": current_form,
            "agent_message": "Validation Tool Alert: Please provide a valid HCP interaction note including doctor/HCP name, discussion details, and meeting context."
        }

    # ---------- LOG ROUTE ----------
    # Step 1: Extract basic structure
    structured = log_interaction_tool.invoke({
        "user_prompt": user_prompt
    })

    # Step 2: Generate rich AI content
    topic_summary = topic_summary_tool.invoke({
        "user_prompt": user_prompt
    })

    summary = summarize_interaction_tool.invoke({
        "user_prompt": user_prompt
    })

    suggestions = suggest_followup_tool.invoke({
        "user_prompt": user_prompt
    })

    # Step 3: Map AI content to the final form
    structured["topics_discussed"] = topic_summary
    structured["outcomes"] = summary
    structured["ai_suggestions"] = suggestions

    return {
        "updated_form": structured,
        "agent_message": "Interaction logged successfully using Log Interaction Tool."
    }
