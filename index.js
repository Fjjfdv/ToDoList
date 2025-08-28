let Root = document.getElementById("root");
let todo = [
    {
        id: 1,
        title: "html"
    },
    {
        id: 2,
        title: "css"
    },
    {
        id: 3,
        title: "javascript",
    }
];

function AddInTodo(Each) {
    let List = document.createElement("li");
    List.style.backgroundColor = "red";
    List.classList.add("list");

    let left = document.createElement("div");
    left.classList.add("left-part");

    let check = document.createElement("input");
    check.type = "checkbox";
    left.appendChild(check);

    let textNode = document.createElement("span");
    textNode.textContent = Each.title;

    check.onclick = () => {
        if (check.checked === true) {
            textNode.style.textDecoration = "line-through";
        }
        else {
            textNode.style.textDecoration = "none";
        }
    };

    textNode.classList.add("list-text");
    left.appendChild(textNode);

    List.appendChild(left)

    let right = document.createElement("div");
    right.classList.add("right-part");

    let i = document.createElement("i");
    i.classList.add("fa-solid", "fa-trash");
    right.appendChild(i);

    List.appendChild(right);
    Root.appendChild(List);
}

for (let each of todo) {
    AddInTodo(each);
}

function onAddBtnClick() {
    let Input = document.getElementById("input");
    let length = todo.length;

    let newtodo = {
        id: length + 1,
        title: Input.value
    };

    todo.push(newtodo);  //  console.log(todo);
    AddInTodo(newtodo);

    Input.value = "";

}