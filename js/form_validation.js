function setError(element, message) {
    const inputControl = element.closest(".input-control");
    const errorDisplay = inputControl.querySelector(".error");
    errorDisplay.innerText = message;
    inputControl.classList.add("error");
    inputControl.classList.remove("success");
}

function setSuccess(element) {
    const inputControl = element.closest(".input-control");
    const errorDisplay = inputControl.querySelector(".error");
    errorDisplay.innerText = "";
    inputControl.classList.add("success");
    inputControl.classList.remove("error");
}

function clearSuccessClasses() {
    const inputControls = document.querySelectorAll(".input-control");
    inputControls.forEach((control) => {
        control.classList.remove("success");
        control.classList.remove("error");
        const errorDisplay = control.querySelector(".error");
        if (errorDisplay) errorDisplay.innerText = "";
    });
}

function validateForm(username, age, salary, department) {
    let isValid = true;

    const usernameValue = username.value.trim();
    const ageValue = age.value.trim();
    const salaryValue = salary.value.trim();
    const departmentValue = department.value;

    if (usernameValue === "") {
        setError(username, "Username is required");
        isValid = false;
    } else if (usernameValue.length < 3) {
        setError(username, "Username must be at least 3 characters");
        isValid = false;
    } else {
        setSuccess(username);
    }

    if (ageValue === "") {
        setError(age, "Age is required");
        isValid = false;
    } else if (isNaN(ageValue)) {
        setError(age, "Age must be a number");
        isValid = false;
    } else if (Number(ageValue) < 25 || Number(ageValue) > 60) {
        setError(age, "Age must be between 25 and 60");
        isValid = false;
    } else {
        setSuccess(age);
    }

    if (salaryValue === "") {
        setError(salary, "Salary is required");
        isValid = false;
    } else if (isNaN(salaryValue) || Number(salaryValue) <= 0) {
        setError(salary, "Please enter a valid positive salary");
        isValid = false;
    } else {
        setSuccess(salary);
    }

    if (departmentValue === "Default") {
        setError(department, "Please choose a department");
        isValid = false;
    } else {
        setSuccess(department);
    }

    return isValid;
}
