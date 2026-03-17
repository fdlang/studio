"use server";

import { leadQualificationSuggestion } from "@/ai/flows/lead-qualification-suggestion-flow";
import { LeadQualificationSuggestionInput } from "@/ai/flows/lead-qualification-suggestion-flow";

export async function submitLeadAction(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  const message = formData.get("message") as string;

  const leadInput: LeadQualificationSuggestionInput = {
    name,
    email,
    phone,
    message,
    source: "Website Landing Page",
  };

  try {
    const aiSuggestion = await leadQualificationSuggestion(leadInput);
    
    // In a real app, we would save to DB here
    console.log("Lead captured:", { ...leadInput, aiSuggestion });

    return {
      success: true,
      message: "¡Gracias! Nos pondremos en contacto contigo pronto.",
      aiSuggestion,
    };
  } catch (error) {
    console.error("Error processing lead:", error);
    return {
      success: false,
      message: "Hubo un error al enviar tu solicitud. Inténtalo de nuevo.",
    };
  }
}