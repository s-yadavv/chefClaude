//import Anthropic from "@anthropic-ai/sdk"
// 🚨👉 ALERT: Read message below! You've been warned! 👈🚨
// If you're following along on your local machine instead of
// here on Scrimba, make sure you don't commit your API keys
// to any repositories and don't deploy your project anywhere
// live online. Otherwise, anyone could inspect your source
// and find your API keys/tokens. If you want to deploy
// this project, you'll need to create a backend of some kind,
// either your own or using some serverless architecture where
// your API calls can be made. Doing so will keep your
// API keys private.

// const anthropic = new Anthropic({
//     // Make sure you set an environment variable in Scrimba 
//     // for ANTHROPIC_API_KEY
//     apiKey: process.env.ANTHROPIC_API_KEY,
//     dangerouslyAllowBrowser: true,
// })

// export async function getRecipeFromChefClaude(ingredientsArr) {
//     const ingredientsString = ingredientsArr.join(", ")

//     const msg = await anthropic.messages.create({
//         model: "claude-3-haiku-20240307",
//         max_tokens: 1024,
//         system: SYSTEM_PROMPT,
//         messages: [
//             { role: "user", content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!` },
//         ],
//     });
//     return msg.content[0].text
// }

// Make sure you set an environment variable in Scrimba 
// for HF_ACCESS_TOKEN
//import { HfInference } from '@huggingface/inference'



//const hf = new HfInference(process.env.HF_ACCESS_TOKEN)

//fetch(`${API_URL}/api/recipe`, /* your existing options */);
export async function getRecipeFromMistral(ingredientsArr) {

    console.log("calling Backend...")
    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";
    const res = await fetch(`${API_URL}/api/recipe`,{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            ingredients: ingredientsArr
        })
    });
    if(!res.ok) throw new Error(`Request failed: ${res.status}`);
    const data  = await res.json()
    return data.recipe;
}

