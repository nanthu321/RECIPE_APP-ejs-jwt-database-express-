document.getElementById("loginForm")?.addEventListener("submit",async function(e){
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    console.log(email,password);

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