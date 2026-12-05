
function calculateBMI() {

    let height = Number(document.getElementById("height").value);
    let weight = Number(document.getElementById("weight").value);

    if (!height || !weight || height <= 0 || weight <= 0) {
        alert("Please enter valid height and weight");
        return;
    }

    let heightMeter = height / 100;

    let bmi = weight / (heightMeter * heightMeter);

    document.getElementById("result").innerHTML =
        "Your BMI: " + bmi.toFixed(2);

    let category = "";

    if (bmi < 18.5) {
        category = "Underweight";
    }
    else if (bmi < 25) {
        category = "Normal";
    }
    else if (bmi < 30) {
        category = "Overweight";
    }
    else {
        category = "Obese";
    }

    document.getElementById("category").innerHTML =
        "Category: " + category;
}
