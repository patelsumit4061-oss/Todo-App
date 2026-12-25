let inp = document.querySelector("input");
let button = document.querySelector("button");
let ul = document.querySelector("ul");

button.addEventListener("click", function(){
    let item = document.createElement("li");
    item.innerText = inp.value;
    let delButton = document.createElement("button");
    delButton.innerText = "delete";
    delButton.classList.add("delete");
    item.appendChild(delButton);
    ul.append(item);
    inp.value = "";
});

ul.addEventListener("click", function(event){
    if(event.target.nodeName == "BUTTON")
    {
        let listItem = event.target.parentElement;
        listItem.remove();
    }
});

let delBtns = document.querySelectorAll(".delete");

for(delBtn of delBtns)
{
    delBtn.addEventListener("click", function(){
        let par = this.parentElement;
        par.remove();
    });
}

