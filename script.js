let subjectInput = document.querySelector(".subjectInput");
let employeeInput = document.querySelector(".employeeInput");
let teamInput = document.querySelector(".teamInput");
let amountInput = document.querySelector(".amountInput");
let button = document.querySelector(".btnn");
button.addEventListener("click", function () {
  let table = document.querySelector(".table");
  let box = document.createElement("div");
  box.innerHTML = `<div class="line">
                <p class="subjectOutput">${subjectInput.value}</p>
                <p class="employeeOutput">${employeeInput.value}</p>
                <p class="taenOutput">${teamInput.value}</p>
                <p class="amountOutput">${amountInput.value}</p>
              </div>`;
  table.appendChild(box);
  subjectInput.value = "";
  employeeInput.value = "";
  teamInput.value = "";
  amountInput.value = "";
});

let btnnew = document.querySelector(".btnnew");
btnnew.addEventListener("click", function () {
  if (document.querySelector(".action-buttons.new")) return;
  let box = document.createElement("div");
  box.classList.add("action-buttons", "new");
  box.innerHTML = `  <div class="action-buttons">
            <button class="btn2">+</button>
            <input
              class="input1"
              type="number"
              placeholder="Pending Approvals"
            />
            <input
              class="input2"
              type="number"
              placeholder="New Trips Registered"
            />
            <input
              class="input3"
              type="number"
              placeholder="Unreported Expenses"
            />
            <input
              class="input4"
              type="number"
              placeholder="Upcoming Expenses"
            />
          </div>`;
  document.querySelector(".quick-access").appendChild(box);
  let input1 = box.querySelector(".input1");
  let input2 = box.querySelector(".input2");
  let input3 = box.querySelector(".input3");
  let input4 = box.querySelector(".input4");
  let button2 = box.querySelector(".btn2");

  let out1 = document.querySelector(".out1");
  let out2 = document.querySelector(".out2");
  let out3 = document.querySelector(".out3");
  let out4 = document.querySelector(".out4");

  button2.addEventListener("click", function () {
    out1.textContent = input1.value;
    out2.textContent = input2.value;
    out3.textContent = input3.value;
    out4.textContent = input4.value;
  });
});
