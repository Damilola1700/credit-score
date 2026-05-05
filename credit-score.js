let form = document.querySelector("#myForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let scoreInput = form["creditScore"].value;
  let inputAmount = form["Amount"].value;

  // let output = document.querySelector("#displayMessage");
  let output2 = document.querySelector("#displayMessage2");

  output2.classList.remove("text-red-400");
  output2.classList.remove("text-[#02532E]");

  if (scoreInput === "" || inputAmount === "") {
    output2.innerHTML = "Enter your credit score and your amount";
    output2.classList.add("text-red-400");
  } else if (scoreInput >= 0 && scoreInput <= 3) {
    output2.innerHTML = "Not Eligible";
    output2.classList.add("text-[#02532E]");
  } else if (scoreInput >= 4 && scoreInput <= 7 && inputAmount <= 5000) {
    output2.innerHTML = "successful";
    output2.classList.add("text-[#02532E]");}
    else if (scoreInput >= 4 && scoreInput <= 7 && inputAmount > 5000) {
    output2.innerHTML = "Eligible but cap at N5000";
    output2.classList.add("text-[#02532E]");

  } else if (scoreInput >= 8 && scoreInput <= 9 && inputAmount <= 10000) {
    output2.innerHTML = "Succesfull";
    output2.classList.add("text-[#02532E]");

  } else if (scoreInput >= 8 && scoreInput <= 9 && inputAmount > 10000) {
    output2.innerHTML = "Eligible but cap at N5000";
    output2.classList.add("text-[#02532E]");
  }
   else if (scoreInput = 10 && inputAmount >1000) {
    output2.innerHTML = "successfull";
    output2.classList.add("text-[#02532E]");
  }

//   if (scoreInput && inputAmount === "") {
//     output2.innerHTML = "Enter your credit score";
//   }
//   output2.classList.add("text-red-400");

//   if (scoreInput >= 0 && scoreInput <= 3) {
//     output2.innerHTML = "Not Eligible";
//   }
//   output2.classList.add("text-[#02532E]");

  
//   if (
//     scoreInput >= 4 &&
//     scoreInput <= 7 &&
//     inputAmount >= 1000 &&
//     inputAmount <= 5000
//   ) {
//     output2.innerHTML = "successful";
//   } else {
//     output2.innerHTML =
//       "Not successful,you are only eligible to withdraw between 1000-5000";
//   }

//   output2.classList.add("text-[#02532E]");

//   if (scoreInput >= 8 && scoreInput <= 9 && inputAmount <= 10000) {
//     output2.innerHTML = "successful";
//   } else {
//     output2.innerHTML =
//       "Not successful,you are only eligible to withdraw between 1000-10000";
//   }
//   output2.classList.add("text-[#02532E]");

//   if (scoreInput === 10 && inputAmount >= 1000) {
//     output2.innerHTML = "successful";
//   }
//   output2.classList.add("text-[#02532E]");
});
