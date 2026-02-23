document.getElementById("myForm")
myForm.addEventListener("submit",function(e){
    e.preventDefault()


    let username=document.getElementById("username").value;
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;
    let gender=document.getElementById("gender").value;
    let mobile=document.getElementById("mobile").value;


    if(username===""){
    alert("Username required")
    return;
    }


   if(email===""){
    alert("Email required")
    return;
    }

    if(password.length<6 ||password.length>10){
    alert(" password 6-10 character ka hona chahiye")
    return;
    }

   if(gender===""){
    alert("Gender required")
    return;
    }

    if(mobile.length !==10){
    alert("Mobile Number 10 digit ka hona chahiye")
    return;
    }
    
    alert("form submitted successfully")



})