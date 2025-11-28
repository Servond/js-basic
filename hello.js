/*
  Interactive Hello program using prompt-sync.
  Prompts for a name and prints a personalized greeting with basic validation.
*/

let prompt;
try {
  prompt = require("prompt-sync")({ sigint: true });
} catch (err) {
  console.error(
    'Dependency "prompt-sync" is required. Install it with: npm i prompt-sync'
  );
  process.exit(1);
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function askName() {
  for (let attempts = 0; attempts < 3; attempts += 1) {
    const input = prompt("What is your name? ").trim();
    if (isNonEmptyString(input)) return input;
    console.log("Name cannot be empty. Please try again.");
  }
  console.log('No valid name provided. Using "World".');
  return "World";
}

function main() {
  const name = askName();
  console.log(`Hello, ${name}!`);
}

if (require.main === module) {
  main();
}
