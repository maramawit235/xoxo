// Step 1: Select all the cells
const cell = document.querySelectorAll('.cell');

// Step 2: Loop through each cell
cell.forEach((cell) => {
  // Step 3: Add click listener
  cell.addEventListener('click', () => {
    console.log('A cell was clicked!');
  });
});
let username;
document.getElementById("mySubmit").onclick = function() {
    username = document.getElementById("myName").value;
    console.log(username);
    document.getElementById("myH1").textContent = `hello ${username}`;
}

