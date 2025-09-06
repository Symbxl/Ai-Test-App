import React, { useState } from "react";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: "AIzaSyAeUulC2CONqw3EFcB-e1KlW3N-dfu7Gmc",
});

const NanoTest = () => {
  const [image, setImage] = useState(null);
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [prompt, setPrompt] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
    }
  };

  const handlePromptChange = (e) => setPrompt(e.target.value);

  const handleSubmit = async () => {
    if (!image || !prompt) return;
    setLoading(true);
    setOutput("");
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64Image = reader.result.split(",")[1];

        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: [
            {
              parts: [
                {
                  inlineData: {
                    mimeType: image.type,
                    data: base64Image,
                  },
                },
                {
                  text: prompt,
                },
              ],
            },
          ],
        });

        console.log("Gemini response:", response);

        // Try to extract the text from the response
        let text = "";
        if (response.text) {
          text = response.text;
        } else if (
          response.candidates &&
          response.candidates[0] &&
          response.candidates[0].content &&
          response.candidates[0].content.parts &&
          response.candidates[0].content.parts[0] &&
          response.candidates[0].content.parts[0].text
        ) {
          text = response.candidates[0].content.parts[0].text;
        } else {
          text = "No output.";
        }

        setOutput(text);
        setLoading(false);
      };
      reader.readAsDataURL(image);
    } catch (err) {
      setOutput("Error: " + err.message);
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Gemini Image Describer - convert any image to text</h2>
      <input type="file" accept="image/*" onChange={handleImageChange} disabled={loading} />
      <input
        type="text"
        value={prompt}
        onChange={handlePromptChange}
        placeholder="Describe how to change the image"
        style={{ width: "300px", marginLeft: "10px" }}
        disabled={loading}
      />
      <button
        onClick={handleSubmit}
        disabled={loading || !image || !prompt.trim()}
        style={{ marginLeft: "10px" }}
      >
        {loading ? "Processing..." : "Submit"}
      </button>
      <div style={{ marginTop: "20px" }}>
        {output && <div>{output}</div>}
      </div>
    </div>
  );
};

export default NanoTest;