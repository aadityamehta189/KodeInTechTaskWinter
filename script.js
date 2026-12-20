let roll = "";
roll = localStorage.getItem("userRoll");

let users = JSON.parse(localStorage.getItem("users"));



// console.log(users)
let adminKey = "12k4";
let today = new Date();
let day = today.getDay();

let foodometry = [];

let rateId = "";

let formatted = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});


function enter(){
    
    roll = document.getElementById("userRoll").value;
    if(roll == ""){
        alert("Your Roll Number is required for facilating multiple accounts by unique Roll No.")
    } else{
        localStorage.setItem("userRoll",roll);
        // alert("Uhm");
        // alert(users)
        console.log(roll)
        users[roll] = ["No",{},[],[]];
        localStorage.setItem("users",JSON.stringify(users));
        adminIdSet();
        goHome();
    }
}
putDate();
setUser();
adminIdSet();

fomGenerate();


function adminIdSet(){
    
    let x = document.getElementById("adminId");
    if(x){
        if(users[roll][0] == "No"){
            x.classList.add("hidden");
        } else {
            x.classList.remove("hidden");
        }
    }
}

function setUser(){
    // roll = localStorage.getItem("userRoll");
    if(roll == null){
        let indexcheck = document.getElementById("indexpage");
        if(!indexcheck){
            alert("No Roll Number Detected!")
            alert("Please Continue to Welcome Page!")
            window.location.href = "./index.html";
        }
    } else {
        let userText = document.getElementById("userText");
        userText.textContent = roll;
    }
}

function switchUser(){
    
    newRoll = document.getElementById("switchUse").value;
    if(newRoll){
        console.log(users)
        localStorage.setItem("userRoll",newRoll);
        roll = newRoll;
        if(!users[roll]){
            users[roll] = ["No",{},[],[]];
        }
        localStorage.setItem("users",JSON.stringify(users));
        continuerUser();
        goHome();
    } else {
        alert("Roll Number cannot be empty!");
    }
}

function adminAccess(){
    // let admin = users[roll][0]
    
    adminCheck = document.getElementById("adminUse").value;
    if(users[roll][0] == "No"){
        if(adminCheck == adminKey){
            alert("Admin Access Confirmation");
            users[roll][0] = "Yes";
            localStorage.setItem("users",JSON.stringify(users));
            continuerUser();
            openPopupUser();
        } else {
            alert("Wrong Key");
        }
    } else {
        alert("You are already an Admin!");
    }
}


function openPopupUser(){
    let overlay = document.getElementById("blur-overlay");
    overlay.style.display = "block";
    let popUp = document.getElementById("popup-user");
    popUp.style.display = "block";
    
}

function closePopupUser(){
    let overlay = document.getElementById("blur-overlay");
    overlay.style.display = "none";
    let popUp = document.getElementById("popup-user");
    popUp.style.display = "none";
}

function userInfo(){
    
    let x = document.getElementById("getRollText");
    let y = document.getElementById("getIsAdmin");

    x.textContent = roll;
    console.log(users)
    y.textContent = users[roll][0];

}

function userInteraction(){
    userInfo();
    openPopupUser();
}

function continuerUser(){
    closePopupUser();
    adminIdSet();
}

function goHome(){
    window.location.href = "./home.html";
}

function adminOpen(){
    window.location.href = "./admin.html";
}

function putDate(){
    let datePut = document.getElementById("dateput");
    if(datePut){
        datePut.textContent = formatted;
        mealSet();
    }
}

function mealSet(){
    
    let Menu = JSON.parse(localStorage.getItem("menu"));

    mealCast(Menu[0],"breakfast");
    mealCast(Menu[1],"lunch");
    mealCast(Menu[2],"snacks");
    mealCast(Menu[3],"dinner");
}

function mealCast(meal,term){
    Container = document.getElementById(term);
    for(let i of meal[day]){
        let newDiv = document.createElement("div");
        newDiv.textContent = i;
        newDiv.classList.add("card");
        Container.appendChild(newDiv);
    }
}

function openPopup(){
    let overlay = document.getElementById("blur-overlay");
    overlay.style.display = "block";
    let popUp = document.getElementById("popup");
    popUp.style.display = "block";
    
}

function openPopup2(){
    let overlay = document.getElementById("blur-overlay");
    overlay.style.display = "block";
    let popUp = document.getElementById("popup2");
    popUp.style.display = "block";
    
}

function closePopup(){
    let overlay = document.getElementById("blur-overlay");
    overlay.style.display = "none";
    let popUp = document.getElementById("popup");
    popUp.style.display = "none";
}
function closePopup2(){
    let overlay = document.getElementById("blur-overlay");
    overlay.style.display = "none";
    let popUp = document.getElementById("popup2");
    popUp.style.display = "none";
}



function filterSettings(){
    filter = {
        "day":[false,false,false,false,false,false,false],
        "meal":[false,false,false,false],
        "type":[false,false],
        "rate":[false,false,false,false,false],
        "fav":[false],
        "hasfilter":[false,false,false,false,false]
    }

    for(let i = 0; i < 7; i++){
        filter['day'][i] =  document.getElementById(`filter-day-${i}`).checked;
        if(filter['day'][i]){
            filter['hasfilter'][0] = true;
        }
    }
    for(let i = 0; i < 4; i++){
        filter['meal'][i] =  document.getElementById(`filter-meal-${i}`).checked;
        if(filter['meal'][i]){
            filter['hasfilter'][1] = true;
        }
    }
    for(let i = 0; i < 2; i++){
        filter['type'][i] =  document.getElementById(`filter-type-${i}`).checked;
        if(filter['type'][i]){
            filter['hasfilter'][2] = true;
        }
    }
    for(let i = 0; i < 5; i++){
        filter['rate'][i] =  document.getElementById(`filter-rate-${i}`).checked;
        if(filter['rate'][i]){
            filter['hasfilter'][3] = true;
        }
    }
    for(let i = 0; i < 1; i++){
        filter['fav'][i] =  document.getElementById(`filter-fav`).checked;
        if(filter['fav'][i]){
            filter['hasfilter'][4] = true;
        }
    }
    for(let i = 0; i < 5; i++){
        console.log(filter['hasfilter'][i]);
    }
    
}


function continuer(){
    
    filterSettings();
    closePopup();
    broadcastFilter();
}

function continuer2(){
    closePopup2();

    if(document.getElementById('sort-AZ').checked){
        broadcastSort(0);
    } else if (document.getElementById('sort-rating-top').checked){
        broadcastSort(1);
    } else if (document.getElementById('sort-rating-back').checked) {
        broadcastSort(2);
    }

}

function fomGenerate(){

    let againDistinct = JSON.parse(localStorage.getItem("foodItems"));
    let o = document.getElementById("cardsInto");
    let counts = 0;
    if(o){
        for(let i of againDistinct){
            counts++;
            let d = document.createElement("div");
            d.id = `food_${counts}`;

            let x = document.createElement("div");
            x.classList.add("card");
            // console.log(i['rating'])
            x.id = i['rating'];
            let y = document.createElement("span");
            y.classList.add("hero");
            y.textContent = i['name'];
            let z = document.createElement("div");
            z.classList.add("flexbox");
            z.classList.add("pad");
            z.classList.add("spacify");
            let w = document.createElement("div");
            w.classList.add("mid");
            w.classList.add("card2");
            w.classList.add("cent");
            let v = document.createElement("div");
            let u = document.createElement("div");
            let im = document.createElement("div");
            u.classList.add("rate");
            u.textContent = `${i['rating']}`;
            let t = document.createElement("span");
            t.textContent = `${i['sumbissions']} Submissions`;
            let s = document.createElement("div");
            let r = document.createElement("img");
            r.src = `assets/food/${i['img']}`;
            r.classList.add("img");
            let b = document.createElement("button");
            b.id = counts-1;
            b.onclick = () => ratingOut(b.id);
            
            b.classList.add("rateButton");
            b.textContent = "Give your Rating";

            

            x.appendChild(y);

            v.appendChild(u);
            v.appendChild(t);


            w.appendChild(v);
            z.appendChild(w);
            im.appendChild(r);
            z.appendChild(im);

            x.appendChild(z);

            x.appendChild(b);
            d.appendChild(x)

            o.appendChild(d);
            foodometry.push(x);
        }

        for(let a = 0; a < counts; a++){
            // console.log("hai yai sir yes sir")
            for(let b = 1; b < counts; b++){
                if(foodometry[b].id > foodometry[b-1].id){
                    let temp = foodometry[b];
                    foodometry[b] = foodometry[b-1];
                    foodometry[b-1] = temp;
                }
            }
        }
        for(let a = 0; a < counts; a++){
            // console.log(foodometry[a].id);
            let d = document.getElementById(`food_${counts}`);
            d.appendChild(foodometry[a]);
        }

    }
}

function closePopupFom(){
    let overlay = document.getElementById("blur-overlay");
    overlay.style.display = "none";
    let popUp = document.getElementById("popup-fom");
    popUp.style.display = "none";
}

function openPopupFom(){
    let overlay = document.getElementById("blur-overlay");
    overlay.style.display = "block";
    let popUp = document.getElementById("popup-fom");
    popUp.style.display = "block";
    
}

function closePopupAdmin1(){
    let overlay = document.getElementById("blur-overlay");
    overlay.style.display = "none";
    let popUp = document.getElementById("popup-admin1");
    popUp.style.display = "none";
}
function closePopupAdmin2(){
    let overlay = document.getElementById("blur-overlay");
    overlay.style.display = "none";
    let popUp = document.getElementById("popup-admin2");
    popUp.style.display = "none";
}
function closePopupAdmin3(){
    let overlay = document.getElementById("blur-overlay");
    overlay.style.display = "none";
    let popUp = document.getElementById("popup-admin3");
    popUp.style.display = "none";
}
function openPopupAdmin1(){
    let overlay = document.getElementById("blur-overlay");
    overlay.style.display = "block";
    let popUp = document.getElementById("popup-admin1");
    popUp.style.display = "block";
    
}
function openPopupAdmin2(){
    let overlay = document.getElementById("blur-overlay");
    overlay.style.display = "block";
    let popUp = document.getElementById("popup-admin2");
    popUp.style.display = "block";
    
}
function openPopupAdmin3(){
    let overlay = document.getElementById("blur-overlay");
    overlay.style.display = "block";
    let popUp = document.getElementById("popup-admin3");
    popUp.style.display = "block";
    
}

function continuerFom(){
    let x = document.getElementById("ratingInput");

    if(x.value == 0){
        alert("Please enter a value")
    } else {

        if(x.checkValidity()){
            closePopupFom();
            ratingEvolve(x.value);
            // console.log(rateId);
        } else {
            x.reportValidity();
        }
    }

}
function continuerAdmin1(){
    closePopupAdmin1();
}

function continuerAdmin2(){
    closePopupAdmin2();
}
function continuerAdmin3(){
    closePopupAdmin3();
}

function ratingOut(ids){
    rateId = ids;
    openPopupFom();
}

function ratingEvolve(newRating){
    let againDistinct = JSON.parse(localStorage.getItem("foodItems"));
    
    let tempo = againDistinct[rateId]['name'];

    // console.log(usersing)
    let temp = againDistinct[rateId]['rating']*againDistinct[rateId]['sumbissions'];
    temp += Number(newRating);

    let choice = true;
    if(users[roll][1][tempo] != undefined){
        choice = confirm(`You have already rated ${users[roll][1][tempo]}, Do you wish to replace with new Rating`)
        if(choice){
            againDistinct[rateId]['sumbissions']--;
            temp -= users[roll][1][tempo];
        }
    }

    if(choice){

        
        againDistinct[rateId]['sumbissions']++;
        againDistinct[rateId]['rating'] = (temp/againDistinct[rateId]['sumbissions']).toFixed(1);

        localStorage.setItem("foodItems",JSON.stringify(againDistinct));
        console.log(againDistinct[rateId])
        console.log(newRating);
        console.log(againDistinct[rateId]['rating'])
        console.log(tempo);

        users[roll][1][tempo] = newRating;
        localStorage.setItem("users",JSON.stringify(users));

        location.reload();
    }
}

function addFood(){
    let obj = {
        "name": "Dal Makhani",
        "img": "dalmakhani.png",
        "veg": true,
        "breakfast": false,
        "lunch": false,
        "snacks": false,
        "dinner": true,
        "sunday": false,
        "monday": false,
        "tuesday": false,
        "wednesday": false,
        "thursday": false,
        "friday": false,
        "saturday": true,
        "rating": 1.0,
        "sumbissions": 1
    };
}