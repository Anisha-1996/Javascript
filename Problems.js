
functioCalculateElectricityBill()
    const customerId = prompt("Enter Customer ID:");
  const firstNameInitial = prompt("Enter initial of first name:");
  const unitsConsumed = parseFloat(prompt("Enter units consumed:"));

let billAmount = 0;
if (unitsConsumed <= 199) {
    billAmount = unitsConsumed * 1.20;
  } else if (unitsConsumed < 400) {
    billAmount = (199 * 1.20) + ((unitsConsumed - 199) * 1.50);
  } else if (unitsConsumed < 600) {
    billAmount = (199 * 1.20) + (200 * 1.50) + ((unitsConsumed - 399) * 1.80);
  } else {
    billAmount = (199 * 1.20) + (200 * 1.50) + (200 * 1.80) + ((unitsConsumed - 599) * 2.00);
  }
   if (billAmount > 400) {
    billAmount += billAmount * 0.15;
   }
   if (billAmount < 100) {
    billAmount = 100;
  }
console.log("--- Electricity Bill ---");
  console.log(`Customer ID: ${customerId}`);
  console.log(`Customer Initial: ${firstNameInitial}`);
  console.log(`Units Consumed: ${unitsConsumed}`);
  console.log(`Total Amount to Pay: Rs. ${billAmount.toFixed(2)}`);


  function showInputs() {
    const shape = document.getElementById('shapeSelect').value;
    document.getElementById('circleInputs').style.display = 'none';
    document.getElementById('squareInputs').style.display = 'none';
    document.getElementById('rectangleInputs').style.display = 'none';

    if (shape === 'circle') {
        document.getElementById('circleInputs').style.display = 'block';
    } else if (shape === 'square') {
        document.getElementById('squareInputs').style.display = 'block';
    } else if (shape === 'rectangle') {
        document.getElementById('rectangleInputs').style.display = 'block';
    }
}

function calculateArea() {
    const shape = document.getElementById('shapeSelect').value;
    let area = 0;
    let errorMessage = '';

    if (shape === 'circle') {
        const radius = (document.getElementById('radius').value);
        if ((radius) || radius <= 0) {
            errorMessage = 'Please enter a valid positive radius.';
        } else {
            area = Math.PI * radius * radius;
        }
    } else if (shape === 'square') {
        const side = (document.getElementById('side').value);
        if ((side) || side <= 0) {
            errorMessage = 'Please enter a valid positive side length.';
        } else {
            area = side * side;
        }
    } else if (shape === 'rectangle') {
        const length = parseFloat(document.getElementById('length').value);
        const width = parseFloat(document.getElementById('width').value);
        if ((length) || length <= 0 || (width) || width <= 0) {
        } else {
            area = length * width;
        }
    } else {
        errorMessage = 'Please select a shape.';
    }

    if (errorMessage) {
        document.getElementById('result').textContent = errorMessage;
    } else {
        document.getElementById('result').textContent = area.toFixed(2);
    }
}

const inputArray = ["Hello World", "welcome to javascript.","have a nice day!"];
  const capitalizedArray = inputArray.map(sentence => {
    

}














