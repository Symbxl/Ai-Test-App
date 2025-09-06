import React, { useState } from "react";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: "AIzaSyAeUulC2CONqw3EFcB-e1KlW3N-dfu7Gmc",
});

const GeminiTest = () => {
  const [prompt, setPrompt] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setPrompt(e.target.value);

  const handleSubmit = async () => {
    setLoading(true);
    setOutput("");
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });
      setOutput(response.text);
    } catch (err) {
      setOutput("Error: " + err.message);
    }
    setLoading(false);
  };

  return (
    <div>
      <h2>Gemini Normal Ai-Prompt Tester</h2>
      <input
        type="text"
        value={prompt}
        onChange={handleChange}
        placeholder="Enter your prompt"
        style={{ width: "300px", height: "30px" }}
        disabled={loading}
      />
      <button
        onClick={handleSubmit}
        disabled={loading || !prompt.trim()}
        style={{ marginLeft: "10px", height: "36px" }}
      >
        {loading ? "Loading..." : "Submit"}
      </button>
      <div style={{ marginTop: "20px" }}>
        <strong>Gemini Output:</strong>
        <div>{output}</div>
      </div>
    </div>
  );
};

export default GeminiTest;