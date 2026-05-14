import React from "react";
import ClaudeRecipe from "../components/ClaudeRecipe";
import IngredientsList from "../components/IngredientsList";
import { getRecipeFromMistral } from "./ai";
import ErrorBoundary from "../components/ErrorBoundary";

export default function MainBody(){
    let [ingredients, setIngredients] = React.useState([]);
    // const ingredients = ["a", "v", "d", "jdg", "sbjk"];
    const [recipeShown, setRecipeShown] = React.useState(false);
    const [recipe, setRecipe] = React.useState("");

    async function getRecipe(){
        const recipeMarkdown = await getRecipeFromMistral(ingredients);
        setRecipe(recipeMarkdown);
        setRecipeShown(true);
        console.log(recipe)
    }

    function addIngerdient(event){
        event.preventDefault()
        //console.log("form !")
        const formData = new FormData(event.currentTarget);
        const newIngredient = formData.get("ingredient")
        // console.log(newIngredient)
        // ingredients.push(newIngredient);
        // console.log(ingredients)

        setIngredients((prevItems) => [...prevItems, newIngredient]);
        event.target.reset();
    }
    return (
        <main>
            <form
                onSubmit={addIngerdient} className="add-ingrediant">
                <input
                    type = "text"
                    aria-label="Add items"
                    placeholder="e.g orange"
                    name="ingredient"
                />
                <button> + Add Ingredient</button>
            </form>
            {ingredients.length > 0 &&
                <IngredientsList ingredients={ingredients} getRecipe={getRecipe}/>
            }
    {
    recipeShown && 
    (<ErrorBoundary>
        <ClaudeRecipe recipe={recipe}/>
    </ErrorBoundary>
    )}
            
        </main>
    )
}