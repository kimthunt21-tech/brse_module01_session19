let users = JSON.parse(localStorage.getItem("users")) || [];

let form = document.getElementById("form");

let errorEmail = document.querySelector(".error-email");
let errorPassword = document.querySelector(".error-password");
let errorConfirmPassword = document.querySelector(".error-confirm-password");

form.onsubmit = function (e) {
  e.preventDefault();
  if (validateData(form)) {
    
    const newUser = {
      email: form.email.value,
      password: form.password.value,
    };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Đăng ký thành công")
    form.reset()
  }
};

function validateData(form) {
  let check = true;

  // validate email
  if (form.email.value === "") {
    errorEmail.innerText = "Email không được để trống";
    check = false;
  } else {
    const isExist = users.some(
      (user) => user.email === form.email.value
    );
    if (isExist) {
      errorEmail.innerText = "Email này đã tồn tại, vui lòng nhập email khác";
      check = false;
    } else {
      errorEmail.innerText = "";
    }
  }
  // validate password
  if (form.password.value === "") {
    errorPassword.innerText = "Password không được để trống";
    check = false;
  } else {
    errorPassword.innerText = "";
  }
  // validate xác nhận password
  if (form.confirmPassword.value === "") {
    errorConfirmPassword.innerText = "Xác nhận mật khẩu không được để trống";
    check = false;
  } else if (form.password.value !== form.confirmPassword.value) {
    errorConfirmPassword.innerText = "Xác nhận mật khẩu không trùng khớp";
    check = false;
  } else {
    errorConfirmPassword.innerText = "";
  }
  return check;
}