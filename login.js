let btnlogin = document.getElementById('btnlogin')
btnlogin.onclick= () => {
    let username = document.getElementById('username').value.trim()
    let password = document.getElementById('password').value.trim()

    console.log(username)
    console.log(password)
    let user =JSON.parse(localStorage.getItem("user register"))
    if(username !=user.username){
        alert('Sai username')
    }
    else if(password != user.password){
        alert('Sai password')
    }
    else{
        alert('dang nhap thanh cong')
    }
}