import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { HfInference } from "@huggingface/inference";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

//     const ingredientsString = ingredientsArr.join(", ")
//     try {
//         const response = await hf.chatCompletion({
//             model: "mistralai/Mixtral-8x7B-Instruct-v0.1",
//             messages: [
//                 { role: "system", content: SYSTEM_PROMPT },
//                 { role: "user", content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!` },
//             ],
//             max_tokens: 1024,
//         })
//         return response.choices[0].message.content
//     } catch (err) {
//         console.error(err.message)
//     }
// }

const hf = new HfInference(process.env.HF_ACCESS_TOKEN);
const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page
`
app.post("/api/recipe", async (req, res) => {
    try {
        console.log("Body:", req.body);

        const ingredientsArr = req.body.ingredients || [];
        const ingredients = ingredientsArr.join(", ");

        const response = await hf.chatCompletion({
            model: "meta-llama/Llama-3.1-8B-Instruct", //meta-llama/Llama-3.1-8B-Instruct

            messages: [
                {
                    role: "system",
                    content: SYSTEM_PROMPT
                },
                {
                    role: "user",
                    content: `I have ${ingredients}. Please give me a recipe you'd recommend I make!`
                }
            ],

            max_tokens: 300
        });

        res.json({
            recipe: response.choices[0].message.content
        });

    } catch (err) {
        console.error("FULL ERROR:", err);

        res.status(500).json({
            error: err.message
        });
    }
});

app.get("/", (req, res) => {
    res.send("Backend is Workung")
})

//app.listen(5000, () => {
//console.log("Server running on port 5000");
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Running on ${PORT}`));
});
