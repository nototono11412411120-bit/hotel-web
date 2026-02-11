function confirmchoice() {
    let fullname= document.getElementById("fullname").value.trim();
    let age= document.getElementById("age").value.trim();
    let place= document.getElementById("place").value.trim();

    if(fullname === "" || age === "" || place === "") {
        confirm("Please fill in all the fields");
    } else {
        confirm("press to confirm!");
    }
}

function disableCombobox(){
    document.getElementById("sex").disabled=true;
}
function enablecombobox(){
    document.getElementById("sex").disabled=false;


}