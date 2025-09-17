let form = document.getElementById("form");

let users = [{firstName:"korosh" , lastName:"soltani" , age:16 , password:1234}];

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let newuser = {
    firstNameNew: e.target.elements.userFirstNamel.value,
    lastNameNew: e.target.elements.userLastNamel.value,
    ageNew: +(e.target.elements.userAgel.value),
    passwordNew: +(e.target.elements.userPasswordl.value)
  };
  users.push({
    firstName: newuser.firstNameNew,
    lastName: newuser.lastNameNew,
    age: newuser.ageNew,
    password: newuser.passwordNew
  });
  console.log(users);
});