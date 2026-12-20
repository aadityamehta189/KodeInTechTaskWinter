let uroll = localStorage.getItem("userRoll");
console.log(roll)

if(uroll != null){
    alert("You can only visit this place without any roll id!")
    alert(`Roll No Detected: ${uroll}`)
    window.location.href = "./home.html";
}

