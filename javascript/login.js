var username = document.querySelector("#username")
var password = document.querySelector("#password")
var loginbtn = document.querySelector("#sign-in")

var getusername = localStorage.getItem("username")
var getpassword = localStorage.getItem("password")


loginbtn.addEventListener("click" , function(e){
    e.preventDefault()
    if(username.value=="" || password.value==""){
        alert("please fill data")
    } else{
        if(getusername && getusername.trim() ==username.value .trim() && getpassword &&getpassword.trim ()==password.value){
            setTimeout( ()=> {
      window.location ="index.html"
    } , 1000)
        } else{
            alert("username or password is wrong")
        }
    }
})
//رصة محفوظة لازم تكتبها فى اللوجين
// اللوجين بيحطلك البيانات فى اللوكال استوردجر
