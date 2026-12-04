async function pageJump(){
  const insert = localStorage.getItem('information');
  if (insert === null){
    window.location.href = "Login.html";
  }else{
    const log_list = insert.split(",");
    const user_id = log_list[0]
    console.log(user_id)
    if (user_id != 'None'){
      window.location.href = "MyPage.html";
    }else{
      window.location.href = "Login.html";
    }
  }

}

window.addEventListener('DOMContentLoaded', () => {
  const insert = localStorage.getItem('information')
  if (insert === null){
    const element1 = document.querySelector('.login_icon');
    const element2 = document.querySelector('.login_text');
    const element3 = document.querySelector('.icon-button');
    element1.classList.add('testtt');
    element2.classList.remove('testtt');
    element3.classList.add('icon_blue');
  }else{
    const log_list = insert.split(",");
    const user_id = log_list[0]
    const element1 = document.querySelector('.login_icon');
    const element2 = document.querySelector('.login_text');
    const element3 = document.querySelector('.icon-button');
    if (user_id === 'None'){
      element1.classList.add('testtt');
      element2.classList.remove('testtt');
      element3.classList.add('icon_blue');
    }else{
      element1.classList.remove('testtt');
      element2.classList.add('testtt');
      element3.classList.remove('icon_blue');
    }
  }  
});