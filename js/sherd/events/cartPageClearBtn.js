const clearBtn = document.querySelector("#clear-btn");
const dialog = document.querySelector("#clear-dialog");

clearBtn.addEventListener("click", () => {
    dialog.returnValue = "";
    dialog.showModal();
});

dialog.addEventListener("close", () => {
    if (dialog.returnValue === "confirm") {
        // clear items here
        
    }else if (dialog.returnValue === "cancel"){
        dialog.close();
    }
});