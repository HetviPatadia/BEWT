// Function using rest parameter
function display(...numbers) {

    // Displaying all received arguments
    console.log("Received numbers: " + numbers);
}

// Calling function with multiple arguments
display(10, 20, 30, 40, 50);