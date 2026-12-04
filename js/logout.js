function LogOut(){
    localStorage.setItem("information", 'None');
    alert("ログアウトしました");
    window.location.href = "Home.html";
}