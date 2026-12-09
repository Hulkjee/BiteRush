// Get a random meal from TheMealDB
async function getRandomMeal(req, res) {
    try {
        const response = await fetch(
            "https://www.themealdb.com/api/json/v1/1/random.php",
            { signal: AbortSignal.timeout(10000) }
        );

        if (!response.ok) {
            throw new Error("Unable to fetch meal.");
        }

        const data = await response.json();
        const meal = data.meals?.[0];

        if (!meal) {
            return res.status(404).json({
                message: "No meal found."
            });
        }

        res.status(200).json({
            id: meal.idMeal,
            name: meal.strMeal,
            category: meal.strCategory,
            cuisine: meal.strArea,
            image: meal.strMealThumb
        });

    } catch (error) {
        console.error(error.message);

        res.status(502).json({
            message: "Unable to load meal information."
        });
    }
}

module.exports = { getRandomMeal };