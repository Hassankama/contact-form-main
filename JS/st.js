const form = document.querySelector(".contact-form");
const checkbox = document.getElementById('consentCheckbox');
const label = document.querySelector('label[for="consentCheckbox"]');
const radios = document.querySelectorAll('input[name="type"]');
const has = document.querySelector('.query');
const h = document.querySelectorAll('.has');



has
function addErrorAfter(element, message) {
  const p = document.createElement("p");
  p.classList.add("error-text");
  p.textContent = message;
  element.insertAdjacentElement("afterend", p);
  if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
    element.classList.add("error-border");
  }
}

function clearErrors() {
  form.querySelectorAll(".error-text").forEach(el => el.remove());
  form.querySelectorAll(".error-border").forEach(el => el.classList.remove("error-border"));
 
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  clearErrors();

  let isValid = true;

  const inputs = form.querySelectorAll('input[type="text"], input[type="email"], textarea');
  inputs.forEach(function (input) {
    if (input.value.trim() === "") {
      isValid = false;
      addErrorAfter(input, "This field is required");
    }
  });

  if (!checkbox.checked) {
    isValid = false;
    addErrorAfter(label, "This field is required");
  }

  let radioChecked = false;
  radios.forEach(r => {
    if (r.checked) radioChecked = true;
  });

  if (!radioChecked) {
    const lastRadio = radios[radios.length - 1];
    addErrorAfter(has, "Please select a query type");

    h.forEach(w => {
         w.classList.add("error-border");
    });
   

    isValid = false;
  }

 
});


has.addEventListener("change", function () {
      h.forEach(w => {
         w.classList.remove("error-border");
    });
    const errorP = has.nextElementSibling;

    if (errorP && errorP.classList.contains("error-text")) {
  errorP.remove();
}

})


checkbox.addEventListener("change", function () {
  if (this.checked) {
    const errorText = label.parentElement.querySelector(".error-text");
    if (errorText) {
      errorText.remove();
    }
  }
});


// form.addEventListener("submit", function (e) {
//  e.preventDefault(); 
// const inputs = form.querySelectorAll("input, textarea");
// inputs.forEach(function(input) {


// if (!checkbox.checked) {
//         const existingError = checkbox.parentElement.querySelector('.error-text');

//      if (!existingError) {
//         const p = document.createElement("p");
//         p.classList.add("error-text");
//         p.textContent = "This field is required";
//         label.insertAdjacentElement("afterend", p);
//     }
// }
// checkbox.addEventListener('change', function() {
//       if (this.checked) {
//         const errorText = this.parentElement.querySelector('.error-text');
//         if (errorText) {
//             errorText.remove();
//         }
//     }
// });
//     if (input.type === "submit") return;
//     const olderr=input.parentElement.querySelector(".error-text")
//      if(olderr){
//         olderr.remove();
//     }
// input.classList.remove("error-border");
//  if(input.value.trim()===""){
//          input.classList.add("error-border")
//          const p=document.createElement("p")
//          p.classList.add("error-text")
//         p.textContent = "This field is required";
//         input.insertAdjacentElement("afterend",p)
//     }
// });


// });




