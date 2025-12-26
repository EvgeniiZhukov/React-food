import {useState, useEffect} from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Preloader } from './Preloader';
import {getMealById} from '../api'

function MealRecipe () {
    const {idMeal} = useParams();
    const [recipe, setRecipe] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        getMealById(idMeal).then(data => setRecipe(data.meals[0]))
    }, [idMeal]);

    const {strMeal, strCategory, strArea, strInstructions, strMealThumb, strYoutube} = recipe;
    return <>
        {!recipe.idMeal ? <Preloader/> : (
            <div className="recipe">
                <img alt={strMeal} src={strMealThumb}/>
                <h1>{strMeal}</h1>
                <h6>Category: {strCategory}</h6>
                {strArea ? <h6>Area: {strArea}</h6> : null}
                <p>{strInstructions}</p>
                <table className="centered">
                    <thead>
                        <tr>
                            <th>Ingredient</th>
                            <th>Measure</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            Object.keys(recipe).map(key => {
                                if(key.includes('Ingredient') && recipe[key]){
                                    return(
                                        <tr key={key}>
                                            <td>{recipe[key]}</td>
                                            <td>{
                                                recipe[`strMeasure${key.slice(13)}`]    
                                            }</td>
                                        </tr>
                                    )
                                }
                                return null;
                            })
                        }
                    </tbody>    
                </table>             
                {strYoutube ? (
                    <div className="row">
                        <h5 sryle={{margin:'2rem 0 1.5rem'}}>Video Recipe</h5>
                        <iframe title ={idMeal} src={`https://www.youtube.com/embed/${strYoutube.slice(-11)}`} allowFullScreen/>
                    </div>
                    ) : null}
            </div>
        )}
        <button className="btn green darken-1" onClick={() => (navigate(-1))}>Go back</button>

    </>
}

export {MealRecipe}