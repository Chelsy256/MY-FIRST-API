document.getElementById('projectForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('projectName').value;
  document.getElementById('message').textContent = `Project "${name}" created! (You can now connect this to your Node.js backend.)`;
  document.getElementById('projectForm').reset();
}); 

console.log("Node.js is working inside VS Code!");
