var employeeArray = [];
var username = document.getElementById("username");
var age = document.getElementById("age");
var salary = document.getElementById("salary");
var department = document.getElementById("department");
var submitBtn = document.getElementById("submitBtn");
var dropDown = document.getElementById("orderSelect");
var saveBtn = document.getElementById("saveBtn");

function Employee(_Name, _Age, _Department) {
    this.Name = _Name;
    this.Age = _Age;
    this.department = _Department;
    this.salary = 0;

    this.setSalary = function (_value) {
        salary = _value + _value * 0.1;
    };

    this.getSalary = function () {
        return salary.toFixed(2);
    };
}
//****************************************** */
function getInputsData() {
    var newEmp = new Employee(username.value, Number(age.value), department.value);
    newEmp.setSalary(Number(salary.value));
    newEmp.savedSalary = Number(salary.value);
    employeeArray.push(newEmp);
    return newEmp;
}


//******************************************** */

function createNewTR(emp) {
    var newTr = document.createElement("tr");

    for (var i in emp) {
        if (typeof emp[i] !== "function" && i !== "savedSalary") {
            var td = document.createElement("td");
            td.innerText = emp[i];
            newTr.appendChild(td);
        }
    }
    var salaryTD = document.createElement("td");
    salaryTD.innerText = emp.getSalary();
    newTr.appendChild(salaryTD);
    var removeTD = document.createElement("td");
    removeTD.appendChild(addDeleteIcon(emp));
    newTr.appendChild(removeTD);

    document.getElementById("tbody").appendChild(newTr);
}


//******************************************** */
function deleteObject(idOfObject) {
    employeeArray = employeeArray.filter(obj => obj.Name !== idOfObject);// mean take every obj from employeeArray and return every obj that not equal to idOfObject 
    displayEmployees();
}


//********************************************/
function displayEmployees() {
    var tbody = document.getElementById("tbody");
    tbody.innerHTML = "";

    for (var i = 0; i < employeeArray.length; i++) {
        createNewTR(employeeArray[i]);
    }
}


//*********************************************** */
function sortByDepartment(type) {
    employeeArray.sort(function (a, b) {
        return type === "asc"
            ? a.Name.localeCompare(b.Name)// localeCompare ==> for compare two String based 
            : b.Name.localeCompare(a.Name);
    });
    displayEmployees();
}
//********************************************** */
function loadEmployees() {
    var data = JSON.parse(localStorage.getItem("employeeArray"));
    employeeArray = restoreEmployeeObjects(data);
    displayEmployees();
}


//************************************************ */
window.addEventListener("load", function () {
    // Register service worker for PWA functionality
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Service Worker registered successfully:', registration);
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    }

    loadEmployees();
    submitBtn.addEventListener("click", function (e) {
        e.preventDefault();
        clearSuccessClasses();
        if (validateForm(username, age, salary, department)) {
            getInputsData();
            localStorage.setItem("employeeArray", JSON.stringify(employeeArray));
            displayEmployees();
            document.getElementById("form").reset();
            clearSuccessClasses();
        }
    });

    saveBtn.addEventListener("click", function () {
        localStorage.setItem("employeeArray", JSON.stringify(employeeArray));
    });

    dropDown.addEventListener("change", function () {
        var sortType = this.value;
        sortByDepartment(sortType);
    });

    sortByDepartment("asc");
});



function addDeleteIcon(emp) {
    var icon = document.createElement("span");
    icon.innerHTML = "🗑️";
    icon.style.cursor = "pointer";
    icon.style.color = "red";
    icon.onclick = function () {
        deleteObject(emp.Name);
        localStorage.setItem("employeeArray", JSON.stringify(employeeArray));
    };
    return icon;
}


//***********************************/function restoreEmployeeObjects(array) {
function restoreEmployeeObjects(array) {
    var restored = [];
    for (var element in array) {
        var obj = array[element];
        var emp = new Employee(obj.Name, Number(obj.Age), obj.department);
        emp.setSalary(parseFloat(obj.savedSalary || 0));
        emp.savedSalary = obj.savedSalary || 0;
        restored.push(emp);
    }
    return restored;
}


