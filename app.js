const stepBtn = document.querySelectorAll(".step-btn");
const nextStepBtn = document.querySelector(".submit-btn");

let currentStep = 1;

// SIDEBAR BTN CHANGE FUNCTION
function stepsChange(currentStep) {
  stepBtn.forEach((btn, index) => {
    btn.classList.remove("active");

    if (currentStep === index + 1) {
      btn.classList.add("active");
    }
  });
}

stepsChange(currentStep);

// FUNCTION: GOING TO PREV STEP
function previousStep() {
  if (currentStep > 1) {
    currentStep--
    stepsChange(currentStep)

    // Hiding all steps
    stepOne.style.display = 'none'
    stepTwo.style.display = 'none'
    stepThree.style.display = 'none'
    stepFour.style.display = 'none'

    if (currentStep === 1) {
      stepOne.style.display = 'flex'
      h1.textContent = 'Personal info'
      p.textContent = 'Please provide your name, email address, and phone number.'
    } else if (currentStep === 2) {
      stepTwo.style.display = 'flex'
      h1.textContent = 'Select your plan'
      p.textContent = 'You have the option of monthly of yearly billing.'
    } else if (currentStep === 3) {
      stepThree.style.display = 'flex'
      h1.textContent = 'Pick add-ons'
      p.textContent = 'Add-ons help enhance your gaming experience.'
    }
  }
}

// Handles all Go Back btns
const backBtn = document.querySelectorAll('.back-btn')
backBtn.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault()
    previousStep()
  })
})

// STEP: 1
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("step-one-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (validateStepOne()) {
      currentStep++;
      stepsChange(currentStep);
    }
  });
});

const nameInput = document.getElementById("name");

// Removes everything except letters and spaces from the name input
if (nameInput) {
  nameInput.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(
      /[^a-zA-ZąćęłńóśźżĄĆĘŁŃÓŚŹŻ\s]/g,
      ""
    );
  });
}

// EMAIL VALIDATION FUNCTION
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// PHONE NUM VALIDATION FUNCTION
function validatePhone(phone) {
  // This accepts minimum 9 digits phone nums with '+', ' ', '-', '()'
  const phoneRegex = /^\+?[\d\s\-()]{9,}$/;
  return phoneRegex.test(phone);
}

const phoneInput = document.getElementById("phone");

phoneInput.addEventListener("input", (e) => {
  let cleaned = e.target.value.replace(/\D/g, "");
  let formatted = cleaned.match(/.{1,3}/g)?.join(" ") || cleaned;

  e.target.value = formatted;
});

const stepOne = document.querySelector(".step-one");
const stepTwo = document.querySelector(".step-two");
const inputs = stepOne.querySelectorAll(
  'input[type="text"], input[type="email"]'
);
const errors = document.querySelectorAll(".error-msg");

const headline = document.querySelector(".card-headline");
const [h1, p] = [headline.querySelector("h1"), headline.querySelector("p")];

// STEP 1: BASIC INPUTS VALIDATION
function validateStepOne() {
  let isValid = true;

  inputs.forEach((input, index) => {
    const error = errors[index];

    if (!error) return;

    if (input.value.trim() === "") {
      error.textContent = "This field is required";
      input.classList.add("error");
      isValid = false;
    } else if (input.type === "email" && !validateEmail(input.value.trim())) {
      error.textContent = "Please enter a valid email address";
      input.classList.add("error");
      isValid = false;
    } else if (input.id === "phone" && !validatePhone(input.value.trim())) {
      error.textContent = "Please enter a valid phone number";
      input.classList.add("error");
      isValid = false;
    } else {
      error.textContent = "";
      input.classList.remove("error");
    }
  });

  if (isValid) {
    stepOne.style.display = "none";
    stepTwo.style.display = "flex";
    h1.textContent = "Select your plan";
    p.textContent = "You have the option of monthly or yearly billing.";
  } else {
    h1.textContent = "Personal info";
    p.textContent =
      "Please provide your name, email address, and phone number.";
  }

  return isValid;
}

// Clears error states when input has content
inputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    const error = errors[index];

    if (!error) return;

    if (input.value.trim() !== "") {
      error.textContent = "";
      input.classList.remove("error");
    }
  });
});

const addOnPrices = {
  service: { monthly: 1, yearly: 10 },
  storage: { monthly: 2, yearly: 20 },
  custom: { monthly: 2, yearly: 20 },
};

// STEP: 2
const switchInput = document.getElementById("switch-input");
const discounts = document.querySelectorAll(".discount");
const prices = document.querySelectorAll(".price");
const planRadios = document.querySelectorAll(
  '.cards-container input[type="radio"]'
);

let arcadeVal = 9;
let advancedVal = 12;
let proVal = 15;

function updatePlanPrices() {
  discounts.forEach((discount) => {
    discount.style.display = switchInput.checked ? "block" : "none";
  });

  prices.forEach((price, index) => {
    if (index === 0) {
      if (switchInput.checked) {
        price.textContent = `$${arcadeVal * 10}/yr`;
      } else {
        price.textContent = `$${arcadeVal}/mo`;
      }
    } else if (index === 1) {
      if (switchInput.checked) {
        price.textContent = `$${advancedVal * 10}/yr`;
      } else {
        price.textContent = `$${advancedVal}/mo`;
      }
    } else {
      if (switchInput.checked) {
        price.textContent = `$${proVal * 10}/yr`;
      } else {
        price.textContent = `$${proVal}/mo`;
      }
    }
  });
}

if (currentStep >= 3) {
  updateAddOnPrices();
}

switchInput.addEventListener("change", updatePlanPrices);

planRadios.forEach((plan) => {
  plan.addEventListener("change", () => {
    if (plan.checked) {
      planRadios.forEach((otherPlan) => {
        if (otherPlan !== plan) {
          otherPlan.checked = false;
        }
      });
    }
  });
});

const stepThree = document.querySelector(".step-three");
const nextStepBtn2 = stepTwo.querySelector(".submit-btn");

nextStepBtn2.disabled = true;

planRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    nextStepBtn2.disabled = false;
  });
});

nextStepBtn2.addEventListener("click", (e) => {
  e.preventDefault();

  let selectedPlan = null;
  planRadios.forEach((radio) => {
    if (radio.checked) {
      selectedPlan = radio;
    }
  });

  if (selectedPlan) {
    const planCard = selectedPlan.closest(".card");
    const planName = planCard.querySelector("h2").textContent;
    const planPrice = planCard.querySelector(".price").textContent;

    const billingType = switchInput.checked ? "Yearly" : "Monthly";

    window.selectedPlanName = planName;
    window.selectedPlanPrice = planPrice;
    window.selectedBillingType = billingType;
  }

  currentStep++;
  stepsChange(currentStep);

  h1.textContent = "Pick add-ons";
  p.textContent = "Add-ons help enhance your gaming experience.";

  updateAddOnPrices();

  stepTwo.style.display = "none";
  stepThree.style.display = "flex";
});

// STEP: 3
const stepFour = document.querySelector(".step-four");
const addOnCheckboxes = document.querySelectorAll(
  '.add-ons-container input[type="checkbox"]'
);

const nextStepBtn3 = stepThree.querySelector(".submit-btn");

nextStepBtn3.disabled = true;

function updateAddOnPrices() {
  const isYearly = switchInput.checked;

  addOnCheckboxes.forEach((checkbox) => {
    const addOnId = checkbox.id;
    const prices = addOnPrices[addOnId];

    if (prices) {
      const priceSpan = checkbox.closest(".add-on-el").querySelector(".price");
      let priceValue;
      let priceSuffix;

      if (isYearly) {
        priceValue = prices.yearly;
        priceSuffix = "/yr";
      } else {
        priceValue = prices.monthly;
        priceSuffix = "/mo";
      }

      priceSpan.textContent = `+$${priceValue}${priceSuffix}`
    }
  });
}

addOnCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    let anyChecked = false;

    addOnCheckboxes.forEach((cb) => {
      if (cb.checked) {
        anyChecked = true;
      }
    });
    nextStepBtn3.disabled = !anyChecked;
  });
});

nextStepBtn3.addEventListener("click", (e) => {
  e.preventDefault();

  window.selectedAddOns = [];

  addOnCheckboxes.forEach((checkbox) => {
    if (checkbox.checked) {
      const addOnEl = checkbox.closest(".add-on-el");
      const addOnName = addOnEl.querySelector("h2").textContent;
      const addOnPrice = addOnEl.querySelector(".price").textContent;

      window.selectedAddOns.push({
        name: addOnName,
        price: addOnPrice,
      });
    }
  });

  currentStep++;
  stepsChange(currentStep);

  h1.textContent = "Finishing up";
  p.textContent = "Double-check everything looks OK before confirming.";
  showSummary();
  stepThree.style.display = "none";
  stepFour.style.display = "flex";
});

// STEP: 4
function showSummary() {
  const summaryPlanName = document.querySelector(".plan-type");
  const summaryPlanPrice = document.querySelector(".plan-price");

  summaryPlanName.textContent = `${window.selectedPlanName} (${window.selectedBillingType})`;
  summaryPlanPrice.textContent = window.selectedPlanPrice;

  const summaryContainer = document.querySelector(".summary");

  const oldAddOns = summaryContainer.querySelectorAll('.add-on-el')
  oldAddOns.forEach(el => el.remove())

  let totalPrice = parseFloat(window.selectedPlanPrice.replace(/[^0-9.]/g, ""));

  window.selectedAddOns.forEach((addOn) => {
    const addOnEl = document.createElement("div");
    addOnEl.className = "add-on-el";
    addOnEl.innerHTML = `
      <div class="add-on">
        <p class="add-on-name">${addOn.name}</p>
        <p class="add-on-price">${addOn.price}</p>
      </div>
    `;
    summaryContainer.appendChild(addOnEl);

    totalPrice += parseFloat(addOn.price.replace(/[^0-9.]/g, ""));

  });
  const totalPriceEl = document.querySelector(".total-price");

  const billingTypeShort =
    window.selectedBillingType === "Yearly" ? "/yr" : "/mo";
  totalPriceEl.textContent = `$${totalPrice}${billingTypeShort}`;

  const totalText = document.querySelector(".total-container p");
  totalText.textContent =
    window.selectedBillingType === "Yearly"
      ? "Total (per year)"
      : "Total (per month)";
}

const stepFive = document.querySelector(".step-five");
const mainHeadline = document.querySelector(".card-headline");
const confirmBtn = document.querySelector(".confirm-btn");

confirmBtn.addEventListener("click", (e) => {
  e.preventDefault();

  stepFour.style.display = "none";
  mainHeadline.style.display = "none";
  stepFive.style.display = "flex";
});

const changeBtn = document.querySelector('.change-btn')

if (changeBtn) {
  changeBtn.addEventListener('click', (e) => {
    e.preventDefault()

    currentStep = 2
    stepsChange(currentStep)

    stepOne.style.display = 'none'
    stepTwo.style.display = 'flex'
    stepThree.style.display = 'none'
    stepFour.style.display = 'none'

    h1.textContent = 'Select your plan'
    p.textContent = "You have the option of monthly or yearly billing."
  })
}
