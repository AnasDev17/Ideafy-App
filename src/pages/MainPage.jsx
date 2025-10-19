import React, { useState } from "react";
import { Form, Input, Button, Card, Select } from "antd";
import { Snackbar, Alert, CircularProgress } from "@mui/material";
import {
  FaStar,
  FaLightbulb,
  FaCopy,
  FaDownload,
  FaRedo,
} from "react-icons/fa";
import { BsStars } from "react-icons/bs";
import Header from "../components/Header";
import { GoogleGenerativeAI } from "@google/generative-ai";

const { TextArea } = Input;
const { Option } = Select;

// ✅ Gemini AI Setup (from .env)
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const MODEL_NAME = import.meta.env.VITE_GEMINI_MODEL || "gemini-2.0-flash-exp";

console.log("Loaded Gemini API Key:", GEMINI_API_KEY);
console.log("Using Gemini Model:", MODEL_NAME);

const ai = new GoogleGenerativeAI(GEMINI_API_KEY);

const PitchGenerator = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [generatedPitch, setGeneratedPitch] = useState(null);
  const [open, setOpen] = useState(false);
  const [alertData, setAlertData] = useState({ type: "success", message: "" });

  // ✅ Gemini AI Function
  async function askGemini(prompt) {
    try {
      const model = ai.getGenerativeModel({ model: MODEL_NAME });
      const result = await model.generateContent(prompt);
      return result.response.text().trim();
    } catch (err) {
      console.error("Gemini API Error:", err);
      throw new Error("Gemini request failed. Check API key or model name.");
    }
  }

  const onFinish = async (values) => {
    setLoading(true);

    try {
      const prompt = `
You are a professional startup pitch generator AI.

Generate a complete startup pitch based on this information:
- Startup Name: ${values.startupName || "Not provided"}
- Idea Description: ${values.idea}
- Industry: ${values.industry}
- Tone: ${values.tone}

Return ONLY valid JSON (no markdown, no code blocks) in this exact format:
{
  "startupName": "Creative startup name (if not provided)",
  "tagline": "Catchy tagline",
  "pitch": "2-3 sentence elevator pitch",
  "problem": "Problem statement",
  "solution": "Solution statement",
  "targetAudience": "Target audience description",
  "valueProposition": "Unique value proposition",
  "heroSection": {
    "headline": "Landing page headline",
    "subheadline": "Landing page subheadline",
    "cta": "Call to action button text"
  },
  "colorPalette": ["#color1", "#color2", "#color3", "#color4"],
  "logoIdea": "Logo concept description"
}

Make it professional, creative, and investor-ready.
`;

      let response = await askGemini(prompt);
      response = response.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      const parsedPitch = JSON.parse(response);

      if (values.startupName) parsedPitch.startupName = values.startupName;

      setGeneratedPitch(parsedPitch);
      setAlertData({ type: "success", message: "Pitch generated successfully!" });
      setOpen(true);
    } catch (error) {
      console.error("Error generating pitch:", error);
      setAlertData({
        type: "error",
        message:
          "Failed to generate pitch. Please check your API key and try again!",
      });
      setOpen(true);
    } finally {
      setLoading(false);
    }
  };

  const handleRegenerate = () => {
    setGeneratedPitch(null);
    form.submit();
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setAlertData({ type: "success", message: "Copied to clipboard!" });
    setOpen(true);
  };

  const handleDownload = () => {
    if (!generatedPitch) return;

    const content = `
${generatedPitch.startupName}
${generatedPitch.tagline}

ELEVATOR PITCH:
${generatedPitch.pitch}

PROBLEM:
${generatedPitch.problem}

SOLUTION:
${generatedPitch.solution}

TARGET AUDIENCE:
${generatedPitch.targetAudience}

VALUE PROPOSITION:
${generatedPitch.valueProposition}

HERO SECTION:
Headline: ${generatedPitch.heroSection.headline}
Subheadline: ${generatedPitch.heroSection.subheadline}
CTA: ${generatedPitch.heroSection.cta}

COLOR PALETTE:
${generatedPitch.colorPalette.join(", ")}

LOGO IDEA:
${generatedPitch.logoIdea}
`;

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${generatedPitch.startupName.replace(/\s+/g, "_")}_Pitch.txt`;
    a.click();

    setAlertData({ type: "success", message: "Pitch downloaded!" });
    setOpen(true);
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-2">
              <BsStars className="text-indigo-600" size={36} /> AI Pitch Generator
            </h1>
            <p className="text-gray-600 text-lg">
              Transform your startup idea into a winning pitch
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Input Form Section */}
            <Card className="shadow-lg rounded-2xl border-0 h-fit sticky top-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FaLightbulb className="text-yellow-500" size={24} />
                Your Startup Idea
              </h2>

              <Form form={form} layout="vertical" onFinish={onFinish}>
                <Form.Item
                  label={<span className="text-gray-900 font-semibold">Startup Name (Optional)</span>}
                  name="startupName"
                >
                  <Input placeholder="e.g., MentorMate" className="h-10 rounded-lg" />
                </Form.Item>

                <Form.Item
                  label={<span className="text-gray-900 font-semibold">Describe Your Idea</span>}
                  name="idea"
                  rules={[{ required: true, message: "Please describe your startup idea!" }]}
                >
                  <TextArea
                    placeholder="e.g., An app that connects students with industry mentors for career guidance..."
                    rows={5}
                    className="rounded-lg"
                  />
                </Form.Item>

                <Form.Item
                  label={<span className="text-gray-900 font-semibold">Industry</span>}
                  name="industry"
                  rules={[{ required: true, message: "Please select an industry!" }]}
                >
                  <Select placeholder="Select industry" className="rounded-lg">
                    <Option value="education">Education</Option>
                    <Option value="healthcare">Healthcare</Option>
                    <Option value="fintech">FinTech</Option>
                    <Option value="ecommerce">E-commerce</Option>
                    <Option value="saas">SaaS</Option>
                    <Option value="social">Social Media</Option>
                    <Option value="other">Other</Option>
                  </Select>
                </Form.Item>

                <Form.Item
                  label={<span className="text-gray-900 font-semibold">Tone</span>}
                  name="tone"
                  initialValue="professional"
                >
                  <Select className="rounded-lg">
                    <Option value="professional">Professional</Option>
                    <Option value="casual">Casual</Option>
                    <Option value="innovative">Innovative</Option>
                    <Option value="bold">Bold</Option>
                  </Select>
                </Form.Item>

                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  disabled={loading}
                  className="w-full h-11 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-semibold text-base flex items-center justify-center gap-2"
                >
                  <BsStars size={18} />
                  {loading ? "Generating Your Pitch..." : "Generate Pitch"}
                </Button>
              </Form>
            </Card>

            {/* ✅ AI Response Section */}
            <div className="space-y-4">
              {loading && (
                <Card className="shadow-lg rounded-2xl border-0 p-8 text-center">
                  <CircularProgress size={60} sx={{ color: "#4F46E5" }} />
                  <p className="mt-4 text-gray-600 font-medium">
                    AI is crafting your perfect pitch...
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    This may take 10–20 seconds
                  </p>
                </Card>
              )}

              {!loading && !generatedPitch && (
                <Card className="shadow-lg rounded-2xl border-0 p-12 text-center bg-gradient-to-br from-indigo-50 to-purple-50">
                  <BsStars className="mx-auto text-indigo-600 mb-4" size={48} />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Ready to Create Magic?
                  </h3>
                  <p className="text-gray-600">
                    Fill in your startup details and let AI generate an amazing pitch for you!
                  </p>
                </Card>
              )}

              {!loading && generatedPitch && (
                <Card className="shadow-lg rounded-2xl border-0 p-6 bg-white">
                  <h2 className="text-2xl font-bold text-indigo-700 mb-4 flex items-center gap-2">
                    <FaStar className="text-yellow-500" /> {generatedPitch.startupName}
                  </h2>

                  <p className="text-lg font-semibold italic text-gray-700 mb-4">
                    "{generatedPitch.tagline}"
                  </p>

                  <div className="space-y-3 text-gray-800">
                    <p><strong>🎯 Elevator Pitch:</strong> {generatedPitch.pitch}</p>
                    <p><strong>🚩 Problem:</strong> {generatedPitch.problem}</p>
                    <p><strong>💡 Solution:</strong> {generatedPitch.solution}</p>
                    <p><strong>👥 Target Audience:</strong> {generatedPitch.targetAudience}</p>
                    <p><strong>💎 Value Proposition:</strong> {generatedPitch.valueProposition}</p>

                    <div className="mt-4">
                      <h3 className="font-semibold text-indigo-600 mb-2">🦸 Hero Section</h3>
                      <p><strong>Headline:</strong> {generatedPitch.heroSection.headline}</p>
                      <p><strong>Subheadline:</strong> {generatedPitch.heroSection.subheadline}</p>
                      <p><strong>CTA:</strong> {generatedPitch.heroSection.cta}</p>
                    </div>

                    <div className="mt-4">
                      <h3 className="font-semibold text-indigo-600 mb-2">🎨 Color Palette</h3>
                      <div className="flex gap-3">
                        {generatedPitch.colorPalette.map((color, idx) => (
                          <div key={idx} className="w-10 h-10 rounded-full shadow" style={{ backgroundColor: color }}></div>
                        ))}
                      </div>
                    </div>

                    <p className="mt-4">
                      <strong>🧠 Logo Idea:</strong> {generatedPitch.logoIdea}
                    </p>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <Button icon={<FaCopy />} onClick={() => handleCopy(JSON.stringify(generatedPitch, null, 2))}>
                      Copy Pitch
                    </Button>
                    <Button icon={<FaDownload />} onClick={handleDownload}>
                      Download
                    </Button>
                    <Button icon={<FaRedo />} onClick={handleRegenerate}>
                      Regenerate
                    </Button>
                  </div>
                </Card>
              )}
            </div>
          </div>
        </div>

        {/* Snackbar Alert */}
        <Snackbar
          open={open}
          autoHideDuration={3000}
          onClose={() => setOpen(false)}
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
          sx={{ top: "80px !important" }}
        >
          <Alert
            severity={alertData.type}
            onClose={() => setOpen(false)}
            variant="filled"
            sx={{
              fontWeight: 600,
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              borderRadius: "8px",
            }}
          >
            {alertData.message}
          </Alert>
        </Snackbar>
      </div>
    </>
  );
};

export default PitchGenerator;
