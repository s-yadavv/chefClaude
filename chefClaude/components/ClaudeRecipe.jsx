//import IngredientsList from "./IngredientsList";
import ReactMarkdown from "react-markdown";

export default function ClaudeRecipe({recipe}){
    //console.log(recipe)
    return (
        <section>
            <div>
                <h2>Chef Claude Recommends:</h2>
                <ReactMarkdown>{recipe}</ReactMarkdown> 
            </div>
            
        </section>
    )
}