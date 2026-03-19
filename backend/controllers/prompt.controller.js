import { asyncHandler } from "../middlewares/errorMiddleware.js";
import Prompt from "../models/prompt.model.js";
import { generateUI, promptSchema } from "../services/genai.js";

/*
@name    createPrompt
@desc    Create a new AI UI prompt
@access  Private
*/
export const createPrompt = asyncHandler(async (req, res) => {
  const userId = req.user?._id;

  // ✅ Validate input safely (no crash)
  const result = promptSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: result.error.errors[0].message,
    });
  }

  const { prompt } = result.data;

  // ✅ Call Gemini safely
  let aiResponse;
  try {
    aiResponse = await generateUI(prompt);
  } catch (error) {
    console.error("Gemini Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "AI generation failed",
    });
  }

  // ✅ Save in DB
  const newPrompt = await Prompt.create({
    user: userId,
    prompt,
    response: aiResponse,
  });

  // ✅ Clean response format
  return res.status(201).json({
    success: true,
    message: "Prompt created successfully",
    data: newPrompt,
  });
});

/*
@name    getPrompt
@desc    Get all user prompts
@access  Private
*/
export const getPrompt = asyncHandler(async (req, res) => {
  const userId = req.user?._id;

  const prompts = await Prompt.find({ user: userId }).sort({
    createdAt: -1,
  });

  return res.status(200).json({
    success: true,
    count: prompts.length,
    data: prompts,
  });
});
