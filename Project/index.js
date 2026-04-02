const data = JSON.parse(localStorage.getItem('data')) || [];
function addTodo() {
    const todo = document.getElementById("inp").value;
    if (todo.trim() === "") {
        alert("Enter Todo");
        return;
    }
    data.push(todo);
    localStorage.setItem("data", JSON.stringify(data));
    document.getElementById("inp").value = "";
    displayTodo()
}

function displayTodo() {
    const pE = document.getElementById('ul')
    pE.innerHTML = ""


    data.forEach((arr, index) => {

        const checkbox = document.createElement('input')
        checkbox.type = 'checkbox'
        const li = document.createElement("li")
        const span = document.createElement("span")
        span.textContent = arr

        const editBtn = document.createElement('button')
        editBtn.textContent = 'Edit'
        editBtn.onclick = function () {
            const newData = prompt("Enter New Data", data[index])
            if (newData !== "") {
                data[index] = newData
                localStorage.setItem('data', JSON.stringify(data))
                displayTodo()
            } else {
                alert('Empty Task Not Accepted')
            }

        }

        const delBtn = document.createElement('button')
        delBtn.textContent = 'Delete'
        delBtn.onclick = function () {
            data.splice(index, 1)
            localStorage.setItem("data", JSON.stringify(data))
            displayTodo()
        }


        li.appendChild(checkbox)
        li.appendChild(span)
        li.appendChild(editBtn)
        li.appendChild(delBtn)
        pE.appendChild(li)

    })

}

window.onload = displayTodo;