
let formData = [];

let form = document.getElementById("myForm");

form.addEventListener("submit", function(event) {
  event.preventDefault(); 
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  let entry = {
    name: name,
    email: email
  };

  formData.push(entry);

  console.log("New Entry:", entry);
  console.log("All Data:", formData);

  form.reset();
});