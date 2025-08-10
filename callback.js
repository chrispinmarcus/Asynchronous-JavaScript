function greet(name) {
    console.log(`Hello, ${name}!`);
}

function processUserInput(callback) {
    let name = "Marcus";
    callback(name); // calling the function passed in
}

processUserInput(greet);