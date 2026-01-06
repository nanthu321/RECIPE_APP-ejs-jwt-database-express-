document.getElementById("signupForm")?.addEventListener("submit",async function(e){
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    
    console.log(name,password,email);

    const response = await fetch('/signup',{
        method :'POST',
        headers : {"Content-Type":"application/json"},
        body:JSON.stringify({ name, email,password })
    });

    const result = (await response.json()).status;
    if(result == 1){
        console.log("The accout created successfully");
    }
    else{
        console.log("The user name already exist")
    }
})