const users = [
  { name: "Hugo Andersson", username: "hugo", password: "1234", balance: 1000 },
  { name: "Sara Eriksson", username: "sara", password: "5678", balance: 1000 },
];

let currentUser = null;
let input = "";
let operation = "";

// DOM-element
const displayElement = document.getElementById("display");
const inputElement = document.getElementById("input");
const loginSection = document.getElementById("loginSection");
const functionButtons = document.getElementById("functionButtons");
const numberGrid = document.getElementById("numberGrid");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");


function updateDisplay(message) {
  displayElement.textContent = message;
}


function updateInput() {
  inputElement.value = input;
}


function showNotification(message, type = "info") {
  console.log(`${type.toUpperCase()}: ${message}`);

}

// Inloggningsfunktion
function login() {
  const username = usernameInput.value;
  const password = passwordInput.value;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    currentUser = user;
    updateDisplay(`Välkommen ${user.name}!\nDu är nu inloggad.`);
    usernameInput.value = "";
    passwordInput.value = "";
    loginSection.style.display = "none";
    functionButtons.style.display = "grid";
    numberGrid.style.display = "grid";
    inputElement.style.display = "block";
    showNotification("Inloggning lyckades!", "success");
  } else {
    showNotification("Fel användarnamn eller lösenord!", "error");
    updateDisplay("Fel inloggningsuppgifter!\nFörsök igen.");
  }
}

// Utloggningsfunktion
function logout() {
  currentUser = null;
  updateDisplay("Välkommen!\nLogga in för att börja.");
  input = "";
  operation = "";
  usernameInput.value = "";
  passwordInput.value = "";
  updateInput();
  loginSection.style.display = "block";
  functionButtons.style.display = "none";
  numberGrid.style.display = "none";
  inputElement.style.display = "none";
  showNotification("Du har loggats ut!", "success");
}

// Saldo
function showBalance() {
  if (!currentUser) {
    showNotification("Du måste logga in först!", "error");
    updateDisplay("Fel!\nDu måste logga in först.");
    return;
  }
  updateDisplay(`Ditt saldo:\n${currentUser.balance} kr`);
}

// Hanterar insättning
function deposit() {
  if (!currentUser) {
    showNotification("Du måste logga in först!", "error");
    updateDisplay("Fel!\nDu måste logga in först.");
    return;
  }

  if (!input) {
    updateDisplay("Ange belopp för insättning:");
    operation = "deposit";
    return;
  }

  const amount = parseFloat(input);

  // Kontrollerar felinmatning
  if (isNaN(amount)) {
    showNotification("Felinmatning! Ange endast siffror.", "error");
    updateDisplay("Felinmatning!\nAnge endast siffror.");
    input = "";
    updateInput();
    return;
  }

  // Kontrollerar negativa tal
  if (amount < 0) {
    showNotification(
      "Felinmatning! Insättningar måste vara positiva tal.",
      "error"
    );
    updateDisplay("Felinmatning!\nInsättningar måste vara positiva tal.");
    input = "";
    updateInput();
    return;
  }

  // Rundar neråt om decimaler
  const roundedAmount = Math.floor(amount);

  // Uppdaterar saldo
  const userIndex = users.findIndex((u) => u.username === currentUser.username);
  users[userIndex].balance += roundedAmount;
  currentUser = users[userIndex];

  updateDisplay(
    `Insättning lyckades!\nNytt saldo: ${users[userIndex].balance} kr`
  );
  input = "";
  operation = "";
  updateInput();
  showNotification(`${roundedAmount} kr har satts in!`, "success");
}

// Hanterar uttag
function withdraw() {
  if (!currentUser) {
    showNotification("Du måste logga in först!", "error");
    updateDisplay("Fel!\nDu måste logga in först.");
    return;
  }

  if (!input) {
    updateDisplay("Ange belopp för uttag:");
    operation = "withdraw";
    return;
  }

  const amount = parseFloat(input);

  // Kontrollerar felinmatning
  if (isNaN(amount)) {
    showNotification("Felinmatning! Ange endast siffror.", "error");
    updateDisplay("Felinmatning!\nAnge endast siffror.");
    input = "";
    updateInput();
    return;
  }

  // Kontrollerar negativa tal
  if (amount < 0) {
    showNotification("Felinmatning! Uttag måste vara positiva tal.", "error");
    updateDisplay("Felinmatning!\nUttag måste vara positiva tal.");
    input = "";
    updateInput();
    return;
  }

  // Runda neråt om decimaler
  const roundedAmount = Math.floor(amount);

  // Kontrollerar om tillräckligt saldo finns
  if (roundedAmount > currentUser.balance) {
    showNotification("Otillräckligt saldo!", "error");
    updateDisplay("Fel!\nOtillräckligt saldo på kontot.");
    input = "";
    updateInput();
    return;
  }

  // Uppdatera saldo
  const userIndex = users.findIndex((u) => u.username === currentUser.username);
  users[userIndex].balance -= roundedAmount;
  currentUser = users[userIndex];

  updateDisplay(`Uttag lyckades!\nNytt saldo: ${users[userIndex].balance} kr`);
  input = "";
  operation = "";
  updateInput();
  showNotification(`${roundedAmount} kr har tagits ut!`, "success");
}

// Hantera inmatning av siffror
function handleNumberClick(num) {
  input += num;
  updateInput();
}

// Rensa inloggningsuppgifter
function clearLogin() {
  usernameInput.value = "";
  passwordInput.value = "";
  updateDisplay("Välkommen!\nLogga in för att börja.");
  showNotification("Inloggningsuppgifter rensade!", "info");
}

// Rensa inmatning
function clearInput() {
  input = "";
  updateInput();
}

// Hanterar enter-knapp
function handleEnter() {
  if (operation === "deposit") {
    deposit();
  } else if (operation === "withdraw") {
    withdraw();
  }
}


document.addEventListener("keydown", function (event) {
  // Siffror 0-9
  if (currentUser && event.key >= "0" && event.key <= "9") {
    handleNumberClick(event.key);
  }
  // Enter
  else if (event.key === "Enter") {
    if (currentUser && (operation === "deposit" || operation === "withdraw")) {
      handleEnter();
    } else if (!currentUser) {
      login();
    }
  }
  // För att rensa
  else if (event.key === "Escape") {
    clearInput();
  }
});


updateInput();
