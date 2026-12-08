import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

const INITIAL_FORM = { name: "", email: "", message: "" };

export function useContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status === "error" || status === "success") {
      setStatus("idle");
      setErrorMessage("");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      if (!supabase) {
        throw new Error("Database connection is not configured yet.");
      }

      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
      };

      const { error } = await supabase.from("messages").insert([payload]);
      if (error) throw error;

      setStatus("success");
      setFormData(INITIAL_FORM);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err.message || "Failed to send message. Please try again.",
      );
    }
  }

  return { formData, status, errorMessage, handleChange, handleSubmit };
}
