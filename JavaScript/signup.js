let username = document.getElementById("name")
let userEmail = document.getElementById("email")
let userPass = document.getElementById("password")
let userNum = document.getElementById("number")


function submitHandler(){

    if(!username.value || !userEmail.value || !userPass.value || !userNum.value) {
        return alert("all fields are required, Please re-enter all information again")
    }else {
        return alert("Signup Sucessfull, please enter your credentials at login page")
    }

}
let loginEmail = document.getElementById("loginEmail")
let loginPass = document.getElementById("loginPass")

let userCorrEmail = "Ali122"
let userCorrPass = "Ali122"

function loginHandler() {
    if (
        loginEmail.value.trim() === userCorrEmail &&
        loginPass.value.trim() === userCorrPass
    ) {
        alert("Login Successful")
        window.location.href = "Pages/index.html"
    } else {
        alert("Please enter correct information")
    }
}

console.log(userCorrEmail + " " + userCorrPass);
