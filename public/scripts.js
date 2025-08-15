/* JavaScript */

function handleError(error) {
  console.error('An error occurred:', error);
  alert('An error occurred. Please try again later.');
}

function handleSuccess(message) {
  console.log('Success:', message);
  alert('Success: ' + message);
}

document.addEventListener('DOMContentLoaded', function() {
  const buttons = document.querySelectorAll('button');
  buttons.forEach(button => {
    button.addEventListener('click', function(event) {
      try {
        // Simulate some operation
        if (Math.random() > 0.5) {
          throw new Error('Random error for demonstration');
        }
        handleSuccess('Operation was successful');
      } catch (error) {
        handleError(error);
      }
    });
  });
});
