var cardImg = document.getElementById("meal-image");
var ratingQuantity = document.getElementById("rating-quantity");
var ratingAverage = document.getElementById("rating-average");
var categoryBadge = document.getElementById("category-badge");
var difficultyBadge = document.getElementById("difficulty-badge");
var servingsDisplay = document.getElementById("servings-display");
var prepTimeDisplay = document.getElementById("prep-time-display");
var cookTimeDisplay = document.getElementById("cook-time-display");
var recipeDescription = document.getElementById("recipe-description");
var recipeName = document.getElementById("recipe-name");
var calories = document.getElementById("calories-value");
var protein = document.getElementById("protein-value");
var carbohydrates = document.getElementById("carbohydrates-value");
var fat = document.getElementById("fat-value");
var fiber = document.getElementById("fiber-value");
var sodium = document.getElementById("sodium-value");
var timeWarning = document.getElementById("time-warning");
var ingredients = document.getElementById("ingredients-list");
var instructions = document.getElementById("instructions-list");
var tips = document.getElementById("tips");

var meals = [
  {
    mealImg: "images/Creamy-Spaghetti-Carbonara.jpg",
    ratingAverage: 4.8,
    ratingQuantity: "(234 reviews)",
    prepTimeDisplay: "15 min",
    cookTimeDisplay: "20 min",
    servingsDisplay: "4 people",
    difficultyBadge: "Easy",
    categoryBadge: "Italian",
    recipeName: "Creamy Spaghetti Carbonara",
    recipeDescription:
      "A classic Italian pasta dish with eggs, cheese, and pancetta",
    timeWarning: false,

    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta or guanciale, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "50g Parmesan cheese, grated",
      "Freshly ground black pepper",
      "Salt for pasta water",
    ],

    instructions: [
      "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
      "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
      "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
      "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
      "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
      "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!",
    ],

    nutrition: {
      calories: "520 kcal",
      protein: "28g",
      carbohydrates: "62g",
      fat: "18g",
      fiber: "3g",
      sodium: "680mg",
    },

    tips: [
      "Use room temperature eggs for a smoother sauce consistency",
      "Work quickly when mixing eggs with hot pasta to avoid scrambling",
      "Reserve extra pasta water - it's the secret to perfect creaminess",
      "Freshly grated cheese makes all the difference in flavor",
      "Never add cream - authentic carbonara is made with eggs only",
    ],
  },

  {
    mealImg: "images/Honey-Garlic-Salmon.jpg",
    ratingAverage: 4.9,
    ratingQuantity: "(187 reviews)",
    prepTimeDisplay: "10 min",
    cookTimeDisplay: "15 min",
    servingsDisplay: "2 people",
    difficultyBadge: "Easy",
    categoryBadge: "Seafood",
    recipeName: "Honey Garlic Salmon",
    recipeDescription: "Pan-seared salmon with a sweet and savory glaze",
    timeWarning: false,

    ingredients: [
      "2 salmon fillets (6oz each)",
      "3 tablespoons honey",
      "2 tablespoons soy sauce",
      "4 cloves garlic, minced",
      "1 tablespoon olive oil",
      "1 teaspoon fresh ginger, grated",
      "Sesame seeds for garnish",
      "Green onions, sliced",
    ],

    instructions: [
      "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
      "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
      "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
      "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
      "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
      "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!",
    ],

    nutrition: {
      calories: "380 kcal",
      protein: "35g",
      carbohydrates: "28g",
      fat: "14g",
      fiber: "0g",
      sodium: "720mg",
    },

    tips: [
      "Don't overcook salmon - it should be slightly pink in the center",
      "Use wild-caught salmon for best flavor and nutrition",
      "Let the sauce caramelize slightly for deeper flavor",
      "Pair with steamed broccoli or asparagus for a complete meal",
    ],
  },

  {
    mealImg: "images/Thai-Green-Curry.jpg",
    ratingAverage: 4.7,
    ratingQuantity: "(312 reviews)",
    prepTimeDisplay: "15 min",
    cookTimeDisplay: "25 min",
    servingsDisplay: "4 people",
    difficultyBadge: "Intermediate",
    categoryBadge: "Asian",
    recipeName: "Thai Green Curry",
    recipeDescription:
      "Vibrant and aromatic curry with vegetables and coconut milk",
    timeWarning: false,

    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves",
    ],

    instructions: [
      "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
      "Add half the coconut milk and stir to combine with the curry paste.",
      "Add sliced chicken and cook until no longer pink, about 5 minutes.",
      "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
      "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
      "Stir in fresh Thai basil leaves. Serve hot with jasmine rice.",
    ],
    nutrition: {
      calories: "420 kcal",
      protein: "26g",
      carbohydrates: "22g",
      fat: "26g",
      fiber: "5g",
      sodium: "890mg",
    },
    tips: [
      "Adjust spice level by using more or less curry paste",
      "Add vegetables in stages based on cooking time needed",
      "Fresh Thai basil is essential for authentic flavor",
      "Use full-fat coconut milk for richest, creamiest sauce",
    ],
  },

  {
    mealImg: "images/Classic-Beef-Burger.jpg",
    ratingAverage: 4.6,
    ratingQuantity: "(421 reviews)",
    prepTimeDisplay: "15 min",
    cookTimeDisplay: "25 min",
    servingsDisplay: "4 people",
    difficultyBadge: "Easy",
    categoryBadge: "American",
    recipeName: "Classic Beef Burger",
    recipeDescription: "Juicy homemade burger with all the fixings",
    timeWarning: false,

    ingredients: [
      "500g ground beef (80/20)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce leaves",
      "Tomato slices",
      "Red onion, sliced",
      "Pickles",
      "Burger sauce or condiments",
    ],
    instructions: [
      "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
      "Season patties generously with salt and pepper on both sides.",
      "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
      "Add cheese slices in the last minute of cooking and cover to melt.",
      "Toast burger buns lightly on the grill or in a pan.",
      "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce.",
    ],
    nutrition: {
      calories: "650 kcal",
      protein: "38g",
      carbohydrates: "42g",
      fat: "35g",
      fiber: "2g",
      sodium: "920mg",
    },
    tips: [
      "Don't press down on burgers while cooking - keeps them juicy",
      "Make indent in center to prevent burger from puffing up",
      "Let patties rest for 2-3 minutes before serving",
      "Toast buns for better texture and flavor",
    ],
  },

  {
    mealImg: "images/Mediterranean-Quinoa-Bowl.jpg",
    ratingAverage: 4.5,
    ratingQuantity: "(156 reviews)",
    prepTimeDisplay: "20 min",
    cookTimeDisplay: "35 min",
    servingsDisplay: "2 people",
    difficultyBadge: "Easy",
    categoryBadge: "Mediterranean",
    recipeName: "Mediterranean Quinoa Bowl",
    recipeDescription: "Pan-seared salmon with a sweet and savory glaze",
    timeWarning: true,

    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing",
    ],
    instructions: [
      "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
      "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing.",
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "18g",
      carbohydrates: "58g",
      fat: "20g",
      fiber: "10g",
      sodium: "540mg",
    },
    tips: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein",
    ],
  },

  {
    mealImg: "images/Chicken-Tikka-Masala.jpg",
    ratingAverage: 4.7,
    ratingQuantity: "(389 reviews)",
    prepTimeDisplay: "20 min",
    cookTimeDisplay: "30 min",
    servingsDisplay: "4 people",
    difficultyBadge: "Intermediate",
    categoryBadge: "Asian",
    recipeName: "Chicken Tikka Masala",
    recipeDescription:
      "Rich and creamy Indian curry with tender chicken pieces",
    timeWarning: true,

    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish",
    ],
    instructions: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
    ],
    nutrition: {
      calories: "450 kcal",
      protein: "38g",
      carbohydrates: "24g",
      fat: "22g",
      fiber: "4g",
      sodium: "760mg",
    },
    tips: [
      "Marinate chicken overnight for deeper flavor",
      "Use full-fat coconut cream for richest sauce",
      "Adjust spice level by varying the tikka paste amount",
      "Serve with naan bread and basmati rice",
    ],
  },

  {
    mealImg: "images/Margherita-Pizza.jpg",
    ratingAverage: 4.9,
    ratingQuantity: "(215 reviews)",
    prepTimeDisplay: "90 min",
    cookTimeDisplay: "12 min",
    servingsDisplay: "2 people",
    difficultyBadge: "Intermediate",
    categoryBadge: "Seafood",
    recipeName: "Margherita Pizza",
    recipeDescription: "Classic Italian pizza with fresh mozzarella and basil",
    timeWarning: true,

    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping",
    ],
    instructions: [
      "Let pizza dough come to room temperature and rest for 1 hour.",
      "Preheat oven to maximum temperature (usually 250°C/480°F).",
      "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
      "Roll out dough on a floured surface to desired thickness.",
      "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
      "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan.",
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "24g",
      carbohydrates: "68g",
      fat: "22g",
      fiber: "4g",
      sodium: "920mg",
    },
    tips: [
      "Use a pizza stone for crispier crust",
      "Don't overload with toppings - less is more",
      "Add basil after baking to keep it fresh",
      "Let dough rest properly for best texture",
    ],
  },

  {
    mealImg: "images/Beef-Tacos.jpg",
    ratingAverage: 4.6,
    ratingQuantity: "(278 reviews)",
    prepTimeDisplay: "15 min",
    cookTimeDisplay: "20 min",
    servingsDisplay: "4 people",
    difficultyBadge: "Easy",
    categoryBadge: "American",
    recipeName: "Beef Tacos",
    recipeDescription: "Flavorful Mexican tacos with seasoned ground beef",
    timeWarning: false,

    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheddar cheese",
      "Sour cream",
      "Salsa",
    ],
    instructions: [
      "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
      "Add diced onion and cook until softened, about 5 minutes.",
      "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
      "Warm taco shells according to package directions.",
      "Fill each shell with seasoned beef.",
      "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately.",
    ],
    nutrition: {
      calories: "420 kcal",
      protein: "26g",
      carbohydrates: "32g",
      fat: "20g",
      fiber: "4g",
      sodium: "780mg",
    },
    tips: [
      "Drain excess fat from beef for healthier tacos",
      "Warm shells in oven for better texture",
      "Prepare all toppings before cooking beef",
      "Use ground turkey for a lighter option",
    ],
  },

  {
    mealImg: "images/Caesar-Salad.jpg",
    ratingAverage: 4.4,
    ratingQuantity: "(194 reviews)",
    prepTimeDisplay: "15 min",
    cookTimeDisplay: "0 min",
    servingsDisplay: "2 people",
    difficultyBadge: "Easy",
    categoryBadge: "Mediterranean",
    recipeName: "Caesar Salad",
    recipeDescription: "Classic salad with crispy romaine and creamy dressing",
    timeWarning: false,

    ingredients: [
      "1 large romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup parmesan cheese, shaved",
      "1 cup croutons",
      "2 anchovy fillets (optional)",
      "Lemon wedges",
      "Black pepper",
    ],
    instructions: [
      "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
      "Place lettuce in a large salad bowl.",
      "Add Caesar dressing and toss until evenly coated.",
      "Add croutons and half the parmesan cheese. Toss gently.",
      "Top with remaining parmesan shavings and anchovies if using.",
      "Serve immediately with lemon wedges and fresh black pepper.",
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "12g",
      carbohydrates: "18g",
      fat: "22g",
      fiber: "3g",
      sodium: "680mg",
    },
    tips: [
      "Use cold, crisp lettuce for best texture",
      "Make homemade croutons for better flavor",
      "Add grilled chicken for a complete meal",
      "Don't dress salad until ready to serve",
    ],
  },

  {
    mealImg: "images/Pad-Thai.jpg",
    ratingAverage: 4.8,
    ratingQuantity: "(187 reviews)",
    prepTimeDisplay: "20 min",
    cookTimeDisplay: "15 min",
    servingsDisplay: "2 people",
    difficultyBadge: "Intermediate",
    categoryBadge: "Asian",
    recipeName: "Pad Thai",
    recipeDescription:
      "Popular Thai stir-fried noodles with shrimp and peanuts",
    timeWarning: false,

    ingredients: [
      "200g rice noodles",
      "200g shrimp, peeled",
      "2 eggs",
      "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Bean sprouts",
      "Crushed peanuts",
      "Lime wedges and cilantro",
    ],
    instructions: [
      "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
      "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
      "Heat wok over high heat. Scramble eggs and set aside.",
      "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
      "Add scrambled eggs and bean sprouts. Toss everything together.",
      "Serve topped with crushed peanuts, lime wedges, and cilantro.",
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "32g",
      carbohydrates: "62g",
      fat: "16g",
      fiber: "4g",
      sodium: "1120mg",
    },
    tips: [
      "Don't oversoak noodles or they'll be mushy",
      "Cook on high heat for authentic wok flavor",
      "Balance sweet, sour, and salty flavors",
      "Prepare all ingredients before starting to cook",
    ],
  },

  {
    mealImg: "images/French-Onion-Soup.jpg",
    ratingAverage: 4.7,
    ratingQuantity: "(267 reviews)",
    prepTimeDisplay: "15 min",
    cookTimeDisplay: "60 min",
    servingsDisplay: "4 people",
    difficultyBadge: "Intermediate",
    categoryBadge: "mediterranean",
    recipeName: "French Onion Soup",
    recipeDescription:
      "Rich beef broth with caramelized onions and melted cheese",
    timeWarning: true,

    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyère cheese, grated",
    ],
    instructions: [
      "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
      "Add white wine and deglaze the pot, scraping up brown bits.",
      "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
      "Meanwhile, toast baguette slices until golden.",
      "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
      "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot.",
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "18g",
      carbohydrates: "36g",
      fat: "18g",
      fiber: "4g",
      sodium: "980mg",
    },
    tips: [
      "Patience is key - don't rush the onion caramelization",
      "Use good quality beef broth for best flavor",
      "Gruyère can be substituted with Swiss cheese",
      "Watch carefully when broiling to avoid burning",
    ],
  },

  {
    mealImg: "images/Chicken-Stir-Fry.jpg",
    ratingAverage: 4.4,
    ratingQuantity: "(324 reviews)",
    prepTimeDisplay: "15 min",
    cookTimeDisplay: "15 min",
    servingsDisplay: "4 people",
    difficultyBadge: "Easy",
    categoryBadge: "Asian",
    recipeName: "Chicken Stir-Fry",
    recipeDescription: "Quick and healthy stir-fry with colorful vegetables",
    timeWarning: false,

    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head, florets",
      "2 carrots, julienned",
      "3 tablespoons soy sauce",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated",
    ],
    instructions: [
      "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
      "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
      "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
      "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
      "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
      "Serve immediately over steamed rice or noodles.",
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "34g",
      carbohydrates: "18g",
      fat: "12g",
      fiber: "5g",
      sodium: "840mg",
    },
    tips: [
      "Cut all ingredients before starting to cook",
      "Keep heat high for authentic stir-fry texture",
      "Don't overcrowd the wok or vegetables will steam",
      "Add cashews or peanuts for extra crunch",
    ],
  },

  {
    mealImg: "images/Lasagna-Bolognese.jpg",
    ratingAverage: 4.9,
    ratingQuantity: "(478 reviews)",
    prepTimeDisplay: "30 min",
    cookTimeDisplay: "90 min",
    servingsDisplay: "4 people",
    difficultyBadge: "intermediate",
    categoryBadge: "italian",
    recipeName: "Lasagna Bolognese",
    recipeDescription:
      "Layered Italian pasta with rich meat sauce and béchamel",
    timeWarning: true,

    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "400g canned tomatoes",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml béchamel sauce",
      "200g mozzarella, grated",
      "100g parmesan cheese",
      "Fresh basil",
    ],
    instructions: [
      "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
      "Cook lasagna sheets according to package directions. Drain and set aside.",
      "Preheat oven to 180°C (350°F).",
      "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
      "Top final layer with béchamel, mozzarella, and parmesan cheese.",
      "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving.",
    ],
    nutrition: {
      calories: "680 kcal",
      protein: "42g",
      carbohydrates: "58g",
      fat: "28g",
      fiber: "6g",
      sodium: "920mg",
    },
    tips: [
      "Make bolognese sauce a day ahead for better flavor",
      "Don't skip the resting time after baking",
      "Use fresh pasta sheets for best texture",
      "Freeze leftovers in individual portions",
    ],
  },

  {
    mealImg: "images/Shrimp-Scampi.jpg",
    ratingAverage: 4.8,
    ratingQuantity: "(356 reviews)",
    prepTimeDisplay: "10 min",
    cookTimeDisplay: "15 min",
    servingsDisplay: "2 people",
    difficultyBadge: "Easy",
    categoryBadge: "Seafood",
    recipeName: "Shrimp Scampi",
    recipeDescription: "Garlicky shrimp in white wine butter sauce",
    timeWarning: false,

    ingredients: [
      "400g large shrimp, peeled",
      "300g linguine pasta",
      "6 cloves garlic, minced",
      "1/2 cup white wine",
      "4 tablespoons butter",
      "2 tablespoons olive oil",
      "Fresh parsley, chopped",
      "Lemon juice and zest",
      "Red pepper flakes",
    ],
    instructions: [
      "Cook linguine according to package directions. Reserve 1 cup pasta water.",
      "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
      "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
      "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
      "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
      "Garnish with parsley, lemon zest, and serve immediately.",
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "36g",
      carbohydrates: "54g",
      fat: "18g",
      fiber: "3g",
      sodium: "620mg",
    },
    tips: [
      "Don't overcook shrimp - they cook very quickly",
      "Use good quality white wine for best flavor",
      "Toss pasta in sauce for maximum flavor absorption",
      "Add extra lemon for bright, fresh taste",
    ],
  },

  {
    mealImg: "images/Vegetable-Curry.jpg",
    ratingAverage: 4.6,
    ratingQuantity: "(289 reviews)",
    prepTimeDisplay: "20 min",
    cookTimeDisplay: "30 min",
    servingsDisplay: "4 people",
    difficultyBadge: "Easy",
    categoryBadge: "Asian",
    recipeName: "Vegetable Curry",
    recipeDescription: "Hearty vegetarian curry with coconut milk",
    timeWarning: false,

    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach",
    ],
    instructions: [
      "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
      "Add potatoes and carrots, cook for 5 minutes.",
      "Pour in coconut milk and 1 cup water. Bring to simmer.",
      "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
      "Stir in fresh spinach and cook until wilted.",
      "Serve hot over basmati rice or with naan bread.",
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "14g",
      carbohydrates: "48g",
      fat: "16g",
      fiber: "12g",
      sodium: "480mg",
    },
    tips: [
      "Add vegetables in order of cooking time needed",
      "Adjust curry powder amount to taste",
      "Use full-fat coconut milk for creamier curry",
      "Add protein like tofu or paneer if desired",
    ],
  },

  {
    mealImg: "images/BBQ-Pulled-Pork.jpg",
    ratingAverage: 4.7,
    ratingQuantity: "(412 reviews)",
    prepTimeDisplay: "15 min",
    cookTimeDisplay: "240 min",
    servingsDisplay: "4 people",
    difficultyBadge: "Easy",
    categoryBadge: "American",
    recipeName: "BBQ Pulled Pork",
    recipeDescription:
      "bbq pulled pork sandwich, american food, food photography",
    timeWarning: true,

    ingredients: [
      "1kg pork shoulder",
      "1 cup BBQ sauce",
      "1/2 cup apple cider vinegar",
      "2 tablespoons brown sugar",
      "1 tablespoon paprika",
      "1 tablespoon garlic powder",
      "Burger buns",
      "Coleslaw for serving",
    ],
    instructions: [
      "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
      "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
      "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
      "Remove pork and shred with two forks. Discard excess fat.",
      "Return shredded pork to slow cooker, mix with BBQ sauce.",
      "Serve on toasted buns with coleslaw on top.",
    ],
    nutrition: {
      calories: "620 kcal",
      protein: "48g",
      carbohydrates: "52g",
      fat: "22g",
      fiber: "3g",
      sodium: "1180mg",
    },
    tips: [
      "Use pork shoulder for best results - it stays moist",
      "Let pork rest before shredding for juicier meat",
      "Make your own BBQ sauce for better flavor",
      "Leftovers freeze well for up to 3 months",
    ],
  },

  {
    mealImg: "images/Greek-Moussaka.jpg",
    ratingAverage: 4.8,
    ratingQuantity: "(234 reviews)",
    prepTimeDisplay: "30 min",
    cookTimeDisplay: "60 min",
    servingsDisplay: "4 people",
    difficultyBadge: "intermediate",
    categoryBadge: "mediterranean",
    recipeName: "Greek Moussaka",
    recipeDescription: "Traditional layered eggplant casserole with lamb",
    timeWarning: true,

    ingredients: [
      "3 large eggplants, sliced",
      "500g ground lamb",
      "400g canned tomatoes",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "500ml béchamel sauce",
      "100g parmesan cheese",
      "Cinnamon and oregano",
      "Olive oil",
    ],
    instructions: [
      "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
      "Brush eggplant slices with olive oil, grill or bake until softened.",
      "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
      "Preheat oven to 180°C (350°F).",
      "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.",
      "Bake for 45 minutes until golden. Let rest 15 minutes before serving.",
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "36g",
      carbohydrates: "32g",
      fat: "32g",
      fiber: "8g",
      sodium: "820mg",
    },
    tips: [
      "Salt eggplant to remove bitterness",
      "Don't skip the resting time - it helps set the layers",
      "Use ground beef if lamb is unavailable",
      "Make ahead and reheat for easier serving",
    ],
  },

  {
    mealImg: "images/Teriyaki-Chicken-Bowl.jpg",
    ratingAverage: 4.7,
    ratingQuantity: "(367 reviews)",
    prepTimeDisplay: "15 min",
    cookTimeDisplay: "20 min",
    servingsDisplay: "2 people",
    difficultyBadge: "Easy",
    categoryBadge: "Asian",
    recipeName: "Teriyaki Chicken Bowl",
    recipeDescription: "Sweet and savory chicken over rice with vegetables",
    timeWarning: false,

    ingredients: [
      "400g chicken thighs, sliced",
      "1/2 cup teriyaki sauce",
      "2 cups cooked rice",
      "1 broccoli head, florets",
      "1 carrot, julienned",
      "Sesame seeds",
      "Green onions, sliced",
      "1 tablespoon sesame oil",
    ],
    instructions: [
      "Heat sesame oil in a pan. Cook chicken until browned on all sides.",
      "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
      "Meanwhile, steam broccoli and carrots until tender-crisp.",
      "Divide rice between bowls.",
      "Top with teriyaki chicken and steamed vegetables.",
      "Garnish with sesame seeds and green onions. Serve hot.",
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "42g",
      carbohydrates: "58g",
      fat: "14g",
      fiber: "4g",
      sodium: "1240mg",
    },
    tips: [
      "Use chicken thighs for juicier meat",
      "Make homemade teriyaki sauce for better flavor control",
      "Add edamame for extra protein",
      "Meal prep by cooking rice and chicken ahead",
    ],
  },

  {
    mealImg: "images/Caprese-Sandwich.jpg",
    ratingAverage: 4.5,
    ratingQuantity: "(189 reviews)",
    prepTimeDisplay: "10 min",
    cookTimeDisplay: "5 min",
    servingsDisplay: "2 people",
    difficultyBadge: "Easy",
    categoryBadge: "Italian",
    recipeName: "Caprese Sandwich",
    recipeDescription:
      "Fresh Italian sandwich with mozzarella, tomato, and basil",
    timeWarning: false,

    ingredients: [
      "1 ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper",
    ],
    instructions: [
      "Slice ciabatta bread in half horizontally.",
      "Toast bread lightly until just crispy.",
      "Spread pesto on both sides of bread.",
      "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
      "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.",
      "Close sandwich, cut in half, and serve immediately.",
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "22g",
      carbohydrates: "48g",
      fat: "22g",
      fiber: "3g",
      sodium: "680mg",
    },
    tips: [
      "Use ripe, in-season tomatoes for best flavor",
      "Buffalo mozzarella is traditional but harder to slice",
      "Toast bread lightly - not too crispy",
      "Add prosciutto or salami for a heartier sandwich",
    ],
  },
];

var lastRandomNumber = generateUniqueRandomNumber(0, meals.length - 1);
function generateUniqueRandomNumber(min, max) {
  var newRandomNumber;
  do {
    newRandomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
  } while (newRandomNumber === lastRandomNumber);

  lastRandomNumber = newRandomNumber;
  return newRandomNumber;
}

function randomMeal(meal) {
  cardImg.src = `${meals[meal].mealImg}`;
  ratingAverage.innerHTML = meals[meal].ratingAverage;
  ratingQuantity.innerHTML = meals[meal].ratingQuantity;
  prepTimeDisplay.innerHTML = meals[meal].prepTimeDisplay;
  cookTimeDisplay.innerHTML = meals[meal].cookTimeDisplay;
  servingsDisplay.innerHTML = meals[meal].servingsDisplay;
  difficultyBadge.innerHTML = meals[meal].difficultyBadge;
  categoryBadge.innerHTML = meals[meal].categoryBadge;
  recipeName.innerHTML = meals[meal].recipeName;
  recipeDescription.innerHTML = meals[meal].recipeDescription;
  meals[meal].timeWarning == false
    ? timeWarning.classList.add("d-none")
    : timeWarning.classList.remove("d-none");

  ingredients.innerHTML = ` `;
  for (var i = 0; i < meals[meal].ingredients.length; i++) {
    ingredients.innerHTML += `
        
        <li class="d-flex align-items-start">
            <div
                class="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold mt-0.5 me-3 flex-shrink-0">
                ${i + 1}
            </div>
            <span class="text-gray-700">${meals[meal].ingredients[i]}</span>
        </li>
        `;
  }

  instructions.innerHTML = ` `;
  for (var i = 0; i < meals[meal].instructions.length; i++) {
    instructions.innerHTML += `
        
        <div class="Instructions-content  d-flex align-items-start">
            <div
                class="num d-flex align-items-center justify-content-center text-white fw-bold me-3 flex-shrink-0">
                ${i + 1}
            </div>
            <div class="tx flex-1 pt-2">
                <p>${meals[meal].instructions[i]}</p>
            </div>
        </div>
        `;
  }

  calories.innerHTML = meals[meal].nutrition.calories;
  protein.innerHTML = meals[meal].nutrition.protein;
  carbohydrates.innerHTML = meals[meal].nutrition.carbohydrates;
  fat.innerHTML = meals[meal].nutrition.fat;
  fiber.innerHTML = meals[meal].nutrition.fiber;
  sodium.innerHTML = meals[meal].nutrition.sodium;

  tips.innerHTML = ` `;
  for (var i = 0; i < meals[meal].tips.length; i++) {
    tips.innerHTML += `
            <div class="Chef-content d-flex align-items-start">
                <i class="fa-solid fa-check-circle me-3 mt-1"></i>
                <p>
                    ${meals[meal].tips[i]}
                </p>
            </div>
        `;
  }
}

randomMeal(lastRandomNumber);

function showRandomMeal() {
  lastRandomNumber = generateUniqueRandomNumber(0, meals.length - 1);
  randomMeal(lastRandomNumber);
}
