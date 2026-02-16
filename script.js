const topicSelect = document.getElementById("topicSelect");
console.log(topicSelect);
const extraSection = document.getElementById("extraSection");
const myText = document.getElementById("myText");
myText.addEventListener("keydown",function(event)
{
    if(event.key === "Enter")
    {
        event.preventDefault();
        alert("Enter key was pressed!");
    }
});
topicSelect.addEventListener("change",function()
{
    if(topicSelect.value ==="show")
    {
        extraSection.classList.remove("hidden");
    }
    else
    {
        extraSection.classList.add("hidden");
    }  
});
