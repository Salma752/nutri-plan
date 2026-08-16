function displayMeals(meals, type = "", value = "") {
  let meal = "";
  for (let i = 0; i < meals.length; i++) {
    meal += `
        <div
            class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group" onclick="getMealDetails('${meals[i].id}')">
            <div class="relative h-48 overflow-hidden">
              <img class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                src="${meals[i].thumbnail}" alt="..."
                loading="lazy" />
              <div class="absolute bottom-3 left-3 flex gap-2">
                <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                  ${meals[i].category}
                </span>
                ${
                  meals[i].area
                    ? `
                <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                 ${meals[i].area}
                </span>
                `
                    : ""
                }
              </div>
            </div>
            <div class="p-4">
              <h3
                class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
                ${meals[i].name}
              </h3>
              <p class="text-xs text-gray-600 mb-3 line-clamp-2">
               ${meals[i].instructions[0]}
              </p>
              <div class="flex items-center justify-between text-xs">
                <span class="font-semibold text-gray-900">
                  <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                  ${meals[i].category}
                </span>
                ${
                  meals[i].area
                    ? `
                <span class="font-semibold text-gray-500">
                <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                ${meals[i].area}
                </span>
                `
                    : ""
                }
              </div>
            </div>
          </div>
        
        `;
  }
  document.getElementById("recipes-grid").innerHTML = meal;
  if (type === "search") {
    document.getElementById("recipes-count").textContent =
      `Showing ${meals.length} recipes for "${value}"`;
  } else if (type === "area") {
    document.getElementById("recipes-count").textContent =
      `Showing ${meals.length} ${value} recipes`;
  } else if (type === "category") {
    document.getElementById("recipes-count").textContent =
      `Showing ${meals.length} ${value} recipes`;
  } else {
    document.getElementById("recipes-count").textContent =
      `Showing ${meals.length} recipes`;
  }
}
document
  .getElementById("search-input")
  .addEventListener("input", async function () {
    let query = this.value;
    let response = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/search?q=${query}&page=1&limit=25`,
    );
    let data = await response.json();
    displayMeals(data.results, "search", query);
    // console.log(data.results)
  });
async function getAllMeals() {
  let response = await fetch(
    "https://nutriplan-api.vercel.app/api/meals/search?q=chicken&page=1&limit=25",
  );
  let data = await response.json();
  displayMeals(data.results);
}
getAllMeals();
document.getElementById("allMeals").addEventListener("click", getAllMeals);
async function displayAreas() {
  let response = await fetch(
    "https://nutriplan-api.vercel.app/api/meals/areas",
  );
  let data = await response.json();
  let area = "";
  for (let i = 0; i < 10; i++) {
    area += `
            <button class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all" onclick="filterByArea('${data.results[i].name}')" >
                ${data.results[i].name}
            </button>
        `;
  }
  document.getElementById("areas-container").innerHTML = area;
}
displayAreas();
async function filterByArea(area) {
  let response = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/filter?area=${area}&page=1&limit=25`,
  );
  let data = await response.json();
  displayMeals(data.results, "area", area);
}
const icons = {
  Beef: {
    color: "from-red-400 to-rose-500",
    icon: "fa-drumstick-bite",
  },
  Chicken: {
    color: "from-amber-400 to-orange-500",
    icon: "fa-drumstick-bite",
  },
  Dessert: {
    color: "from-pink-400 to-rose-500",
    icon: "fa-cake-candles",
  },
  Lamb: {
    color: "from-orange-400 to-amber-500",
    icon: "fa-drumstick-bite",
  },
  Miscellaneous: {
    color: "from-slate-400 to-gray-500",
    icon: "fa-bowl-rice",
  },
  Pasta: {
    color: "from-yellow-400 to-amber-500",
    icon: "fa-bowl-food",
  },
  Pork: {
    color: "from-rose-400 to-red-500",
    icon: "fa-bacon",
  },
  Seafood: {
    color: "from-cyan-400 to-blue-500",
    icon: "fa-fish",
  },
  Side: {
    color: "from-green-400 to-emerald-500",
    icon: "fa-plate-wheat",
  },
  Starter: {
    color: "from-teal-400 to-cyan-500",
    icon: "fa-utensils",
  },
  Vegan: {
    color: "from-emerald-400 to-green-500",
    icon: "fa-leaf",
  },
  Vegetarian: {
    color: "from-lime-400 to-green-500",
    icon: "fa-seedling",
  },
};
async function displayCategories() {
  let response = await fetch(
    "https://nutriplan-api.vercel.app/api/meals/categories",
  );
  let data = await response.json();
  let category = "";
  for (let i = 0; i < 12; i++) {
    category += `
            <div
                class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group" onclick="filterByCategory('${data.results[i].name}')">
                <div class="flex items-center gap-2.5">
                    <div
                        class="text-white w-9 h-9 bg-gradient-to-br ${icons[data.results[i].name].color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm">
                        <i class="fa-solid ${icons[data.results[i].name].icon}"></i>
                    </div>
                    <div>
                        <h3 class="text-sm font-bold text-gray-900">
                            ${data.results[i].name}
                        </h3>
                    </div>
                </div>
            </div>
        `;
  }

  document.getElementById("categories-grid").innerHTML = category;
}
displayCategories();
async function filterByCategory(category) {
  let response = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/filter?category=${category}&page=1&limit=20`,
  );
  let data = await response.json();
  displayMeals(data.results, "category", category);
}
async function getMealDetails(id) {
  showMealDetails();
  document.getElementById("hero-calories").textContent = "Calculating...";
  let response = await fetch(
    `https://nutriplan-api.vercel.app/api/meals/${id}`,
  );
  let data = await response.json();
  document.getElementById("ingredients-count").textContent =
    `${data.result.ingredients.length} items`;
  // console.log(data)
  document.getElementById("mealImage").src = data.result.thumbnail;
  document.getElementById("mealCategory").textContent = data.result.category;
  document.getElementById("mealArea").textContent = data.result.area;
  document.getElementById("mealName").textContent = data.result.name;
  let ingredients = "";
  for (let i = 0; i < data.result.ingredients.length; i++) {
    ingredients += `
        <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
            <input
                type="checkbox"
                class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300" />
            <span class="text-gray-700">
                <span class="font-medium text-gray-900">
                    ${data.result.ingredients[i].measure}
                </span>
                ${data.result.ingredients[i].ingredient}
            </span>
        </div>
    `;
  }
  document.getElementById("ingredientsContainer").innerHTML = ingredients;
  let instructions = "";
  for (let i = 0; i < data.result.instructions.length; i++) {
    instructions += `
        <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
            <div
                class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
                ${i + 1}
            </div>
            <p class="text-gray-700 leading-relaxed pt-2">
                ${data.result.instructions[i]}
            </p>
        </div>
    `;
  }
  document.getElementById("instructionsContainer").innerHTML = instructions;
  let ingredientsArr = data.result.ingredients.map(
    (item) => `${item.measure} ${item.ingredient}`,
  );
  document.getElementById("btn-actions").innerHTML = `
        <button
            class="flex items-center gap-2 px-6 py-3 bg-gray-300 text-gray-500 rounded-xl font-semibold cursor-not-allowed"
            disabled>
            <i class="fa-solid fa-spinner fa-spin"></i>
            <span>Calculating...</span>
        </button>
`;
  document.getElementById("nutrition-loading").classList.remove("hidden");
  document.getElementById("nutrition-facts-container").classList.add("hidden");
  let nutritionResponse = await fetch(
    "https://nutriplan-api.vercel.app/api/nutrition/analyze",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "Ri1P4aI3rhIG38c1cX9YZAt27HTUImIwpGT1PnN1",
      },
      body: JSON.stringify({
        recipeName: data.result.name,
        ingredients: ingredientsArr,
      }),
    },
  );
  let nutritionData = await nutritionResponse.json();
  //   console.log(nutritionData);
  nutritionBars(nutritionData);
  document.getElementById("nutrition-loading").classList.add("hidden");
  document
    .getElementById("nutrition-facts-container")
    .classList.remove("hidden");
  document.getElementById("btn-actions").innerHTML = `
        <button
            id="log-meal-btn"
            class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
            data-meal-id="${data.result.id}">
            <i class="fa-solid fa-clipboard-list"></i>
            <span>Log This Meal</span>
        </button>
`;
  document.getElementById("log-meal-btn").onclick = function () {
    document.getElementById("log-meal-modal").classList.remove("hidden");
  };
  showModalData(data, nutritionData);
  document.getElementById("calories").textContent =
    nutritionData.data.perServing.calories;
  document.getElementById("total").textContent =
    `Total: ${nutritionData.data.totals.calories} cal`;
  document.getElementById("protein").textContent =
    nutritionData.data.perServing.protein + "g";
  document.getElementById("carb").textContent =
    nutritionData.data.perServing.carbs + "g";
  document.getElementById("fat").textContent =
    nutritionData.data.perServing.fat + "g";
  document.getElementById("fiber").textContent =
    nutritionData.data.perServing.fiber + "g";
  document.getElementById("sugar").textContent =
    nutritionData.data.perServing.sugar + "g";
  document.getElementById("cholesterol").textContent =
    nutritionData.data.perServing.cholesterol + "mg";
  document.getElementById("sodium").textContent =
    nutritionData.data.perServing.sodium + "mg";
  document.getElementById("mealVideo").src = data.result.youtube.replace(
    "watch?v=",
    "embed/",
  );
  document.getElementById("confirm-log-meal").onclick = function () {
    logMeal(data, nutritionData);
    document.getElementById("log-meal-modal").classList.add("hidden");
    Swal.fire({
      icon: "success",
      title: "Meal Logged!",
      showConfirmButton: false,
      timer: 1500,
    });
  };
  document.getElementById("hero-calories").textContent =
    `${nutritionData.data.perServing.calories} cal/serving`;
}
function showMealDetails() {
  document.getElementById("search-filters-section").classList.add("hidden");
  document.getElementById("meal-categories-section").classList.add("hidden");
  document.getElementById("all-recipes-section").classList.add("hidden");
  document.getElementById("meal-details").classList.remove("hidden");
}
document.getElementById("back-to-meals-btn").onclick = function () {
  document.getElementById("meal-details").classList.add("hidden");
  document.getElementById("search-filters-section").classList.remove("hidden");
  document.getElementById("meal-categories-section").classList.remove("hidden");
  document.getElementById("all-recipes-section").classList.remove("hidden");
};
let allCurrentProducts = [];
let currentProducts = [];
let selectedProduct;
function displayProduct(products, type = "", value = "") {
  if (type === "search") {
    allCurrentProducts = products;
    currentProducts = products;
  }
  if (products.length === 0) {
    document.getElementById("empty-products").classList.remove("hidden");
    document.getElementById("products-grid").innerHTML = "";
    if (type === "search") {
      document.getElementById("products-count").textContent =
        `No products found for "${value}"`;
    } else {
      document.getElementById("products-count").textContent = "";
    }
    return;
  }
  document.getElementById("empty-products").classList.add("hidden");
  let product = "";
  for (let i = 0; i < products.length; i++) {
    product += `
        <div
              class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-barcode="${products[i].barcode}">
              <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
                <img class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                  src="${products[i].image}"
                  alt="Product Name" loading="lazy" />
                <!-- Nutri-Score Badge -->
                ${
                  products[i].nutritionGrade === "unknown" ||
                  products[i].nutritionGrade === "not-applicable"
                    ? ""
                    : `
                <div
                class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
                Nutri-Score ${products[i].nutritionGrade}
                </div>
                `
                }
                <!-- NOVA Badge -->
                ${
                  products[i].novaGroup
                    ? `
                <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA ${products[i].novaGroup}">
                    ${products[i].novaGroup}
                </div>
                   `
                    : ""
                }
              </div>
              <div class="p-4">
                <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">
                  ${products[i].brand}
                </p>
               <h3 class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                ${products[i].name === "Unknown" ? "Unknown Name" : products[i].name}
                </h3>
                <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
                  <span><i class="fa-solid fa-fire mr-1"></i>${products[i].nutrients.calories.toFixed(1)} kcal/100g</span>
                </div>
                <!-- Mini Nutrition -->
                <div class="grid grid-cols-4 gap-1 text-center">
                  <div class="bg-emerald-50 rounded p-1.5">
                    <p class="text-xs font-bold text-emerald-700">${products[i].nutrients.protein.toFixed(1)}g</p>
                    <p class="text-[10px] text-gray-500">Protein</p>
                  </div>
                  <div class="bg-blue-50 rounded p-1.5">
                    <p class="text-xs font-bold text-blue-700">${products[i].nutrients.carbs.toFixed(1)}g</p>
                    <p class="text-[10px] text-gray-500">Carbs</p>
                  </div>
                  <div class="bg-purple-50 rounded p-1.5">
                    <p class="text-xs font-bold text-purple-700">${products[i].nutrients.fat.toFixed(1)}g</p>
                    <p class="text-[10px] text-gray-500">Fat</p>
                  </div>
                  <div class="bg-orange-50 rounded p-1.5">
                    <p class="text-xs font-bold text-orange-700">${products[i].nutrients.sugar.toFixed(1)}g</p>
                    <p class="text-[10px] text-gray-500">Sugar</p>
                  </div>
                </div>
              </div>
            </div>
        `;
  }
  document.getElementById("products-grid").innerHTML = product;
  if (type === "search") {
    document.getElementById("products-count").textContent =
      `Found ${products.length} products for "${value}"`;
  }
  document.querySelectorAll(".product-card").forEach(function (card) {
    card.addEventListener("click", function () {
      let barcode = card.dataset.barcode;
      selectedProduct = products.find(function (product) {
        return product.barcode === barcode;
      });
      document.getElementById("modal-product-image").src =
        selectedProduct.image;
      document.getElementById("modal-product-brand").textContent =
        selectedProduct.brand || "-";
      document.getElementById("modal-product-name").textContent =
        selectedProduct.name === "Unknown" ? "-" : selectedProduct.name;
      document.getElementById("modal-nutri-score").textContent =
        selectedProduct.nutritionGrade === "unknown" ||
        selectedProduct.nutritionGrade === "not-applicable"
          ? "-"
          : selectedProduct.nutritionGrade.toUpperCase();
      document.getElementById("modal-nova").textContent =
        selectedProduct.novaGroup || "-";
      document.getElementById("modal-calories").textContent =
        selectedProduct.nutrients.calories.toFixed(1);
      document.getElementById("modal-protein").textContent =
        selectedProduct.nutrients.protein.toFixed(1) + "g";
      document.getElementById("modal-carbs").textContent =
        selectedProduct.nutrients.carbs.toFixed(1) + "g";
      document.getElementById("modal-fat").textContent =
        selectedProduct.nutrients.fat.toFixed(1) + "g";
      document.getElementById("modal-sugar").textContent =
        selectedProduct.nutrients.sugar.toFixed(1) + "g";
      document.getElementById("modal-fiber").textContent =
        selectedProduct.nutrients.fiber.toFixed(1) + "g";
      document.getElementById("modal-sodium").textContent =
        selectedProduct.nutrients.sodium.toFixed(1);
      console.log(selectedProduct);
      document.getElementById("product-modal").classList.remove("hidden");
    });
  });
}
document.querySelectorAll(".nutri-score-filter").forEach(function (button) {
  button.addEventListener("click", function () {
    let grade = button.getAttribute("data-grade");
    if (grade === "") {
      currentProducts = allCurrentProducts;
    } else {
      currentProducts = allCurrentProducts.filter(function (product) {
        return product.nutritionGrade === grade;
      });
    }
    displayProduct(currentProducts);
  });
});
document
  .getElementById("search-product-btn")
  .addEventListener("click", async function () {
    let productName = document.getElementById("product-search-input").value;
    if (productName === "") {
      return;
    }
    let response = await fetch(
      `https://nutriplan-api.vercel.app/api/products/search?q=${productName}&page=1&limit=24`,
    );
    let data = await response.json();
    displayProduct(data.results, "search", productName);
    // console.log(data);
  });
function showSection(sectionId, hash) {
  document.getElementById("section1").classList.add("hidden");
  document.getElementById("foodlog-section").classList.add("hidden");
  document.getElementById("products-section").classList.add("hidden");
  document.getElementById(sectionId).classList.remove("hidden");
  window.location.hash = hash;
}
function setActiveLink(linkId) {
  document.querySelectorAll(".nav-link").forEach(function (link) {
    link.classList.remove("text-emerald-700");
    link.classList.add("text-gray-600");
  });
  document.getElementById(linkId).classList.remove("text-gray-600");
  document.getElementById(linkId).classList.add("text-emerald-700");
}
document.getElementById("homeBtn").addEventListener("click", function (e) {
  e.preventDefault();
  showSection("section1", "home");
  setActiveLink("homeBtn");
});
document.getElementById("productsBtn").addEventListener("click", function (e) {
  e.preventDefault();
  showSection("products-section", "products");
  setActiveLink("productsBtn");
});
document.getElementById("foodLogBtn").addEventListener("click", function (e) {
  e.preventDefault();
  showSection("foodlog-section", "foodlog");
  setActiveLink("foodLogBtn");
});
setActiveLink("homeBtn");
showSection("section1", "home");
document
  .getElementById("lookup-barcode-btn")
  .addEventListener("click", async function () {
    let barcode = document.getElementById("barcode-input").value;
    let response = await fetch(
      `https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`,
    );
    let data = await response.json();
    if (!data.result) {
      Swal.fire({
        toast: true,
        position: "bottom-end",
        title: "Product not found in database",
        showConfirmButton: false,
        timer: 3000,
        background: "#dc2626",
        color: "#fff",
        width: "320px",
      });
      return;
    }
    displayProduct([data.result]);
    // console.log(data);
  });
let categoryIcon = {
  snacks: {
    icon: "fa-cookie",
  },
  beverages: {
    icon: "fa-bottle-water",
  },
  dairies: {
    icon: "fa-cheese",
  },
  cheeses: {
    icon: "fa-cheese",
  },
  yogurts: {
    icon: "fa-jar",
  },
  chocolates: {
    icon: "fa-mug-hot",
  },
  biscuits: {
    icon: "fa-cookie-bite",
  },
  "ice-creams": {
    icon: "fa-ice-cream",
  },
  "breakfast-cereals": {
    icon: "fa-wheat-awn",
  },
  breads: {
    icon: "fa-bread-slice",
  },
};
async function getCategories() {
  let response = await fetch(
    "https://nutriplan-api.vercel.app/api/products/categories",
  );
  let data = await response.json();
  let category = "";
  for (let i = 0; i < 10; i++) {
    category += `
            <button class="product-category-btn px-4 py-2 rounded-lg bg-emerald-500 text-white text-sm font-medium whitespace-nowrap hover:bg-emerald-700 transition-all" data-category="${data.results[i].id}">
                 <i class="fa-solid ${categoryIcon[data.results[i].id].icon} mr-1.5"></i>
                ${data.results[i].name}
            </button>
        `;
  }
  document.getElementById("product-categories").innerHTML = category;
  document.querySelectorAll(".product-category-btn").forEach(function (button) {
    button.addEventListener("click", async function () {
      let category = button.getAttribute("data-category");
      let response = await fetch(
        `https://nutriplan-api.vercel.app/api/products/category/${category}`,
      );
      let data = await response.json();
      displayProduct(data.results);
    });
  });
  //   console.log(data);
}
getCategories();
let today = new Date();
document.getElementById("foodlog-date").innerHTML = today.toDateString();
function showModalData(data, nutritionData) {
  document.getElementById("log-meal-image").src = data.result.thumbnail;
  document.getElementById("log-meal-name").textContent = data.result.name;
  document.getElementById("log-calories").textContent =
    nutritionData.data.perServing.calories;
  document.getElementById("log-protein").textContent =
    nutritionData.data.perServing.protein + "g";
  document.getElementById("log-carbs").textContent =
    nutritionData.data.perServing.carbs + "g";
  document.getElementById("log-fat").textContent =
    nutritionData.data.perServing.fat + "g";
}
document.getElementById("cancel-log-meal").onclick = function () {
  document.getElementById("log-meal-modal").classList.add("hidden");
};
let servingCount = 1;
document.getElementById("increase-serving").onclick = function () {
  servingCount += 0.5;
  console.log(servingCount);
  document.getElementById("serving-count").textContent = servingCount;
};
document.getElementById("decrease-serving").onclick = function () {
  if (servingCount > 0.5) {
    servingCount -= 0.5;
    document.getElementById("serving-count").textContent = servingCount;
  }
};
let foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];
function updateFoodLogProgress() {
  let totalCalories = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFat = 0;
  for (let i = 0; i < foodLog.length; i++) {
    totalCalories += foodLog[i].calories;
    totalProtein += foodLog[i].protein;
    totalCarbs += foodLog[i].carbs;
    totalFat += foodLog[i].fat;
  }
  document.getElementById("total-calories").textContent =
    `${totalCalories.toFixed(1)} / 2000 kcal`;
  document.getElementById("calories-progress").style.width =
    Math.min((totalCalories / 2000) * 100, 100) + "%";
  document.getElementById("total-protein").textContent =
    `${totalProtein.toFixed(1)} / 50 g`;
  document.getElementById("protein-progress").style.width =
    Math.min((totalProtein / 50) * 100, 100) + "%";
  document.getElementById("total-carbs").textContent =
    `${totalCarbs.toFixed(1)} / 250 g`;
  document.getElementById("carbs-progress").style.width =
    Math.min((totalCarbs / 250) * 100, 100) + "%";
  document.getElementById("total-fat").textContent =
    `${totalFat.toFixed(1)} / 65 g`;
  document.getElementById("fat-progress").style.width =
    Math.min((totalFat / 65) * 100, 100) + "%";
}
function logMeal(data, nutritionData) {
  let meal = {
    id: data.result.id,
    name: data.result.name,
    image: data.result.thumbnail,
    servings: servingCount,
    type: "Recipe",
    calories: nutritionData.data.perServing.calories,
    protein: nutritionData.data.perServing.protein,
    carbs: nutritionData.data.perServing.carbs,
    fat: nutritionData.data.perServing.fat,
    time: new Date().toLocaleTimeString(),
    date: new Date().toLocaleDateString(),
  };
  foodLog.push(meal);
  localStorage.setItem("foodLog", JSON.stringify(foodLog));
  displayFoodLog();
  updateFoodLogProgress();
}
function logProduct(selectedProduct) {
  let product = {
    id: selectedProduct.barcode,
    name: selectedProduct.name,
    image: selectedProduct.image,
    servings: 1,
    type: "Product",
    calories: selectedProduct.nutrients.calories,
    protein: selectedProduct.nutrients.protein,
    carbs: selectedProduct.nutrients.carbs,
    fat: selectedProduct.nutrients.fat,
    time: new Date().toLocaleTimeString(),
    date: new Date().toLocaleDateString(),
  };
  foodLog.push(product);
  localStorage.setItem("foodLog", JSON.stringify(foodLog));
  updateFoodLogProgress();
}
function displayFoodLog() {
  let loggedItems = document.getElementById("logged-items-list");
  document.getElementById("logged-items-count").textContent =
    `Logged Items (${foodLog.length})`;
  let clearButton = document.getElementById("clear-foodlog");
  if (foodLog.length === 0) {
    clearButton.classList.add("hidden");
  } else {
    clearButton.classList.remove("hidden");
  }
  if (foodLog.length === 0) {
    loggedItems.innerHTML = `
      <div class="text-center py-8 text-gray-500">
        <i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i>
        <p class="font-medium">No meals logged today</p>
        <p class="text-sm">
          Add meals from the Meals page or scan products
        </p>
      </div>
    `;
  } else {
    let meals = "";
    for (let i = 0; i < foodLog.length; i++) {
      meals += `
        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
          <div class="flex items-center gap-4">
            <img
              src="${foodLog[i].image}"
              alt=""
              class="w-16 h-16 rounded-xl object-cover"
            >
            <div>
              <h4 class="font-medium text-gray-900">
                ${foodLog[i].name}
              </h4>
              <p class="text-sm text-gray-500">
                ${foodLog[i].servings} servings
                <span class="mx-1 text-emerald-500">•</span>
                <span class="text-emerald-600">${foodLog[i].type}</span>
              </p>
              <p class="text-xs text-gray-400">
                ${foodLog[i].time}
              </p>
            </div>
          </div>
          <div class="flex gap-4 items-center text-sm">
            <span>
              <span class="font-bold text-emerald-600 text-lg">
                ${(foodLog[i].calories * foodLog[i].servings).toFixed(1)}
              </span>
              <span class="text-gray-400">kcal</span>
            </span>
            <span>
              <span class="font-bold text-gray-900">
                ${(foodLog[i].protein * foodLog[i].servings).toFixed(1)}g
              </span>
              <span class="text-gray-400">P</span>
            </span>
            <span>
              <span class="font-bold text-gray-900">
                ${(foodLog[i].carbs * foodLog[i].servings).toFixed(1)}g
              </span>
              <span class="text-gray-400">C</span>
            </span>

            <span>
              <span class="font-bold text-gray-900">
                ${(foodLog[i].fat * foodLog[i].servings).toFixed(1)}g
              </span>
              <span class="text-gray-400">F</span>
            </span>
            <button
             class="text-red-500 hover:text-red-700" onclick="deleteFood(${i})">
             <i class="fa-solid fa-trash"></i>
            </button>

          </div>

        </div>
      `;
    }

    loggedItems.innerHTML = meals;
  }
}
displayFoodLog();
updateFoodLogProgress();
function deleteFood(index) {
  foodLog.splice(index, 1);
  localStorage.setItem("foodLog", JSON.stringify(foodLog));
  displayFoodLog();
  Swal.fire({
    toast: true,
    position: "top",
    width: "280px",
    title: "Item Removed from Log",
    showConfirmButton: false,
    timer: 1500,
    background: "#dc2626",
    color: "#fff",
  });
  updateFoodLogProgress();
}
document.getElementById("add-product-btn").onclick = function () {
  logProduct(selectedProduct);
  displayFoodLog();
  document.getElementById("product-modal").classList.add("hidden");
  swal.fire({
    icon: "success",
    title: "Product Added!",
    showConfirmButton: false,
    timer: 1500,
  });
  //   updateFoodLogProgress();
};
document.getElementById("clear-foodlog").onclick = function () {
  foodLog = [];
  localStorage.setItem("foodLog", JSON.stringify(foodLog));
  displayFoodLog();
  updateFoodLogProgress();
  Swal.fire({
    icon: "success",
    title: "Food Log Cleared",
    text: "All items have been removed successfully.",
    showConfirmButton: false,
    timer: 2000,
  });
};
document.getElementById("list-view-btn").onclick = function () {
  //   console.log("List View clicked");
  let recipesGrid = document.getElementById("recipes-grid");
  recipesGrid.classList.remove("grid-cols-4");
  recipesGrid.classList.add("grid-cols-2");
  document
    .getElementById("list-view-btn")
    .classList.add("rounded-md", "bg-white");
  document
    .getElementById("grid-view-btn")
    .classList.remove("rounded-md", "bg-white");
};
document.getElementById("grid-view-btn").onclick = function () {
  let recipesGrid = document.getElementById("recipes-grid");
  recipesGrid.classList.remove("grid-cols-2");
  recipesGrid.classList.add("grid-cols-4");
  document
    .getElementById("grid-view-btn")
    .classList.add("rounded-md", "bg-white");
  document
    .getElementById("list-view-btn")
    .classList.remove("rounded-md", "bg-white");
};
function nutritionBars(nutritionData) {
  let proteinPercent = (nutritionData.data.perServing.protein / 50) * 100;
  let carbPercent = (nutritionData.data.perServing.carbs / 275) * 100;
  let fatPercent = (nutritionData.data.perServing.fat / 78) * 100;
  let fiberPercent = (nutritionData.data.perServing.fiber / 28) * 100;
  let sugarPercent = (nutritionData.data.perServing.sugar / 50) * 100;
  document.getElementById("protein-bar").style.width =
    Math.min(proteinPercent, 100) + "%";
  document.getElementById("carb-bar").style.width =
    Math.min(carbPercent, 100) + "%";
  document.getElementById("fat-bar").style.width =
    Math.min(fatPercent, 100) + "%";
  document.getElementById("fiber-bar").style.width =
    Math.min(fiberPercent, 100) + "%";
  document.getElementById("sugar-bar").style.width =
    Math.min(sugarPercent, 100) + "%";
}
async function initializeApp() {
  await getAllMeals();
  await displayAreas();
  await displayCategories();
  document.getElementById("app-loading-overlay").style.display = "none";
}
initializeApp();
document
  .getElementById("close-product-modal")
  .addEventListener("click", function () {
    document.getElementById("product-modal").classList.add("hidden");
  });
document
  .getElementById("quick-log-meal-btn")
  .addEventListener("click", function () {
    showSection("section1", "home");
  });
document
  .getElementById("quick-scan-btn")
  .addEventListener("click", function () {
    showSection("products-section", "products");
  });
document.getElementById("header-menu-btn").onclick = function () {
  document.getElementById("sidebar").classList.add("open");
};
document.querySelectorAll(".nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    document.getElementById("sidebar").classList.remove("open");
  });
});
function getWeeklyCalories() {
  let days = [];
  let calories = [];
  for (let i = 6; i >= 0; i--) {
    let date = new Date();
    date.setDate(date.getDate() - i);
    let dateString = date.toLocaleDateString();
    let totalCalories = 0;
    for (let j = 0; j < foodLog.length; j++) {
      if (foodLog[j].date === dateString) {
        totalCalories += foodLog[j].calories * (foodLog[j].servings || 1);
      }
    }
    days.push(
      date.toLocaleDateString("en-US", {
        weekday: "short",
        month: "numeric",
        day: "numeric",
      }),
    );
    calories.push(totalCalories);
  }
  Plotly.newPlot(
    "weekly-chart",
    [
      {
        x: days,
        y: calories,
        type: "scatter",
        mode: "lines+markers",
        line: {
          color: "#10b981",
          width: 3,
        },

        marker: {
          color: "#10b981",
          size: 7,
        },
      },
    ],
    {
      title: "Weekly Calories",
      margin: {
        t: 30,
        r: 20,
        l: 50,
        b: 40,
      },
      xaxis: {
        title: "",
      },
      yaxis: {
        title: "Calories",
      },
    },
  );
}
getWeeklyCalories();
