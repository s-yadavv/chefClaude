export default function IngredientsList(props){
    console.log(props)
    const ingredientsMp = props.ingredients.map((inc) => {
        return (
            <li key = {inc}> {inc} </li>
        )
    })
    return (
        <section>
                    <h2>Ingredienta on hand:</h2>
                    <ul>
                        { ingredientsMp}
                    </ul>
                    {ingredientsMp.length >= 4 && 
                        <div className="get-recipe-container">
                            <div>
                                <h3>Ready for recipe?</h3>
                                <p>Generate a recipe from your list.</p>
                            </div>
                            <div>
                                <button onClick={props.getRecipe}>Get a reipe</button>
                            </div>
                        </div>
                    }
                </section>
    )
}