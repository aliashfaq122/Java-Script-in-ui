let firstName = document.getElementById("firstName")
let lastName = document.getElementById("lastName")
let email = document.getElementById("email")
let password = document.getElementById("password")
let date = document.getElementById("date")
let month = document.getElementById("month")
let year = document.getElementById("year")
let gender = document.getElementsByName("gender")

let allUsers = []
let user = {}

let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

function submitHandler(e) {

    user.firstName = firstName.value
    user.lastName = lastName.value
    user.dob = date.value + "-" + month.value + "-" + year.value
    user.email = email.value
    user.password = password.value

    for (let i = 0; i < gender.length; i++) {
        if (gender[i].checked) {
            user.gender = gender[i].value
        }
    }

    if (
        !user.firstName.trim() ||
        !user.lastName.trim() ||
        !user.email.trim() ||
        !user.password.trim() ||
        !user.dob.trim() ||
        !user.gender
    ) {
        return sweetAlert(
            "error",
            "Oops",
            "All fields are required"
        )
    }

    if (user.password.length < 8) {
        return sweetAlert(
            "error",
            "Oops",
            "Password must be at least 8 characters"
        )
    }

    if (!emailRegex.test(user.email)) {
        return sweetAlert(
            "error",
            "Error",
            "Please enter a correct email"
        )
    } else {
        allUsers.push(user)
        lastAlert()
        setTimeout(() => {

             window.location.href = "../index.html"
         }, 2000)
       
      }
    

    }


    function sweetAlert(icon, title, text) {
        return Swal.fire({
            icon,
            title,
            text,
        })
    }

    function lastAlert(params) {


        let timerInterval;
        Swal.fire({
            icon: "success",
            title: "Sign-Up Sucessfully!",
            timer: 2000,
            timerProgressBar: true,
            didOpen: () => {
                Swal.showLoading();
                const timer = Swal.getPopup().querySelector("b");
            },
            willClose: () => {
                clearInterval(timerInterval);
            }
        });
    }
