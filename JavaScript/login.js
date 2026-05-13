let email = document.getElementById("loginEmail")
let password = document.getElementById("loginPass")

let dummyUsers = [
    {
        fullName: "Huzaifa",
        email: "huzaifa@gmail.com",
        password: "Huzaifa123"
    },
    {
        fullName: "Raheel",
        email: "Raheel@gmail.com",
        password: "Raheel123"
    },
    {
        fullName: "Ali",
        email: "mali@gmail.com",
        password: "Ali122"
    },
]

function loginHandler() {

    let emailExist = null
    let userExist = null
    if (!email.value.trim() || !password.value.trim()) {
        return sweetAlert("error", "Oops", "Please enter all credentials correctly")
    }
    for (let i = 0; i < dummyUsers.length; i++) {

        // console.log(dummyUsers[i].email == email.value);
        if (dummyUsers[i].email == email.value) {
            emailExist = true

            if (emailExist && dummyUsers[i].password == password.value) {
                userExist = dummyUsers[i]
                break;
            }
        }
    }
    if (!emailExist || !userExist) {
    sweetAlert("error","Error","Please enter correct email or password ")
}

if (userExist) {
    sweetAlert("success","Welcome","User login successful")
}
}

let passShown = false

function showPass() {
    
    if (password.type === "password"  ) {
        password.type = "text"
        
    }else {
        password.type = "password"
        
    }
}



    function sweetAlert(icon, title, text) {
        return Swal.fire({
            icon,
            title,
            text,
        })
    }
