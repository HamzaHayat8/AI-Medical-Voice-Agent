import mongoose from "mongoose";

const promptSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    prompt: {
      type: String,
      required: true,
      trim: true,
    },

    response: {
      html: String,
      css: String,
      js: String,
    },
  },
  {
    timestamps: true,
  },
);

const Prompt = mongoose.model("Prompt", promptSchema);

export default Prompt;
