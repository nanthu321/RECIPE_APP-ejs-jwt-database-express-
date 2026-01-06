const searchInp = document.getElementById("searchInput");
const resultContainer = document.getElementById("result-container");
const loadingAnimation = document.getElementById("loading-animation");
const wrapper = document.getElementById("result-container-wrapper");

const userId = 1;



document.getElementById("searchBtn")?.addEventListener("click",async()=>{
    resultContainer.innerText = "";
    
    const recipeName =await searchInp.value.trim();
    if(!recipeName) return alert("Enter the recipe name")
   
    loadingAnimation.style.display = "flex";
    const result = await searchRecipe(recipeName);
    if(result.length < 1){
        loadingAnimation.style.display = "none";
        
        alert("No recipe found");
    }
        
    else{   
        const response = await fetch("/insertUserSearches", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({  recipeName })
        });

        const data = await response.json();
        printResult(result[0]);
    }
    searchInp.value = '';
})

async function searchRecipe(recipeName){
    const apiKey = "82EHsRBZ4Or656Icn767oQ==UoHTAYirm5TuJhT4";
    const url = `https://api.api-ninjas.com/v2/recipe?title=${recipeName}`;

    const response = await fetch(url, {
        method: "GET",
        headers: {
            "X-API-KEY": apiKey,
            "Content-Type": "application/json"
        }
    });

    return await response.json(); 
}


function printResult(recipeDetails){
    loadingAnimation.style.display = "none";
    resultContainer.innerText = "";
    const header = document.createElement("div");
    header.setAttribute("class","result-header");

    const title = document.createElement('h2');
    title.innerText = recipeDetails.title;

    const closeBtn = document.createElement("button");
    closeBtn.innerText = "x";
    closeBtn.setAttribute("class", "btnClose");
    header.append(title,closeBtn);
    const ingredientsContainer = document.createElement("div");

    const ingredientsHeading = document.createElement("h3");
    ingredientsHeading.innerText = "Ingredients";

    for(let i=0;i<recipeDetails.ingredients.length;i++){
        const ingrets = document.createElement("p");
        ingrets.innerText = (i+1)+") "+recipeDetails.ingredients[i];
        ingredientsContainer.append(ingrets,document.createElement("hr"));
    }
  
    const instructionsHeading = document.createElement("h3");
    instructionsHeading.innerText = "Instructions";

    const instructions =  document.createElement('p');
    instructions.innerText = recipeDetails.instructions;
    resultContainer.append(header,ingredientsHeading,ingredientsContainer,instructionsHeading,instructions);
    wrapper.style.display = "flex";
}



document.getElementById("loginForm")?.addEventListener("submit",async function(e){
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const response = await fetch('/login',{
        method :'POST',
        headers : {"Content-Type":"application/json"},
        body:JSON.stringify({ email,password })
    });

    const result = (await response.json()).status;
    if(result == 1){
        console.log("Login successfully");
    }
    else{
        console.log("Invalid user")
    }
});


document.getElementById("signupForm")?.addEventListener("submit",async function(e){
    
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    
    const response = await fetch('/signup',{
        method :'POST',
        headers : {"Content-Type":"application/json"},
        body:JSON.stringify({ name, email,password })
    });

    const result = (await response.json()).status;

    if(result == 1){
        alert("The accout created successfully");
    }
    else{
        alert("The user name already exist")
    }
})

document.addEventListener("click", (e) => {
    if (e.target.classList.contains("btnClose")) {
        if (wrapper) {
            wrapper.style.display = "none";
        }
    }
});