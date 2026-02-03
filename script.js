// Step 2: If-else Condition
let number = 5;

if (number > 0) {
  console.log("Positive number");
} else if (number < 0) {
  console.log("Negative number");
} else {
  console.log("Zero");
}


// Step 3: Switch Statement
let day = 3;

switch (day) {
  case 1:
    console.log("Sunday");
    break;
  case 2:
    console.log("Monday");
    break;
  case 3:
    console.log("Tuesday");
    break;
  case 4:
    console.log("Wednesday");
    break;
  case 5:
    console.log("Thursday");
    break;
  case 6:
    console.log("Friday");
    break;
  case 7:
    console.log("Saturday");
    break;
  default:
    console.log("Invalid day");
}


// Step 4: Loops

// For loop
for (let i = 1; i <= 5; i++) {
  console.log("For loop:", i);
}

// While loop
let i = 1;
while (i <= 5) {
  console.log("While loop:", i);
  i++;
}

// Do...while loop
let j = 1;
do {
  console.log("Do...while loop:", j);
  j++;
} while (j <= 5);


// Step 5: Break and Continue

// Break example
for (let k = 1; k <= 5; k++) {
  if (k === 3) {
    break;
  }
  console.log("Break loop:", k);
}

// Continue example
for (let k = 1; k <= 5; k++) {
  if (k === 3) {
    continue;
  }
  console.log("Continue loop:", k);
}


// Step 6: Scope
let globalVar = "I'm global!";

function scopeExample() {
  let localVar = "I'm local!";
  console.log(globalVar);
  console.log(localVar);
}

scopeExample();


