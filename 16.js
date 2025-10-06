let input = document.querySelector(".input");
let button = document.querySelector(".submit");
let del_icon = document.querySelector(".delete");
let store_section = document.querySelector(".store-data");
let list;

function update() {
  const listItems = localStorage.getItem("list");
  list = listItems ? JSON.parse(listItems) : [];
  let str = "";
  list.forEach((text, i) => {
    str += `<div class="data item${i}">
    <p class="text">${text}</p>
    <input class="newInpt" type="text">
    <img class="delete" onclick="deleteItem(${i})" src="Images/delete.png" alt="">
    </div>`;
  });
  store_section.innerHTML = str;
}
update();

const add_item = () => {
  if (input.value != "") {
    list.push(input.value);
    localStorage.setItem("list", JSON.stringify(list));
    update();
    input.value = "";
  } else {
    alert("Input is empty");
  }
};

function deleteItem(index) {
  document.querySelector(".item" + index).remove();

  const item = list[index];
  list = list.filter((l) => l !== item);
  localStorage.setItem("list", JSON.stringify(list));
}

button.addEventListener("click", () => {
  add_item();
  input.value = "";
});