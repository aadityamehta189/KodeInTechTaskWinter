let distinctItems = JSON.parse(localStorage.getItem("foodItems"));
let againUsers = JSON.parse(localStorage.getItem("users"));

container = document.getElementById("imgContainer");

let count = 0;

for(let i of distinctItems){
    count++;
    let newImg = document.createElement("img");
    newImg.src = `assets/food/${i['img']}`;
    newImg.alt = `assets/food/${i['name']}`;
    newImg.classList.add("imgBord");

    let newCap = document.createElement("figcaption");
    newCap.textContent = i['name'];
    newCap.classList.add("bg", "mid", "bord", "cent", "marginL");

    let newFav = document.createElement("button");
    newFav.textContent = "Mark as Favourite";
    newFav.onclick = () => markFav(`${i['name']}`);

    let newDiv = document.createElement("div");
    newDiv.id = `food_${i['name']}`

    newDiv.appendChild(newCap);
    newDiv.appendChild(newImg);
    newDiv.appendChild(newFav);

    let newNewDiv = document.createElement("div");
    newNewDiv.id = `foodid_${count}`;
    newNewDiv.appendChild(newDiv);


    container.appendChild(newNewDiv);
}

function markFav(idsName){
    if (!againUsers[roll][3].includes(idsName)) {
        againUsers[roll][3].push(idsName);
    }
}

function broadcastFilter(){
    // filter = sessionStorage.getItem("filter");
    for(let i of distinctItems){
        let itemX = document.getElementById(`food_${i['name']}`);
        let show = 1;

        if(filter['hasfilter'][0]){
            show = 0;
            if((filter['day'][0]) && (i['sunday'])){
                show = 1;
            }
            if((filter['day'][1]) && (i['monday'])){
                show = 1;
            }
            if((filter['day'][2]) && (i['tuesday'])){
                show = 1;
            }
            if((filter['day'][3]) && (i['wednesday'])){
                show = 1;
            }
            if((filter['day'][4]) && (i['thursday'])){
                show = 1;
            }
            if((filter['day'][5]) && (i['friday'])){
                show = 1;
            }
            if((filter['day'][6]) && (i['saturday'])){
                show = 1;
            }
        }

        if(!show){
            itemX.classList.add("hidden");
            continue;
        }

        if(filter['hasfilter'][1]){
            show = 0;
            if((filter['meal'][0]) && (i['breakfast'])){
                show = 1;
            }
            if((filter['meal'][1]) && (i['lunch'])){
                show = 1;
            }
            if((filter['meal'][2]) && (i['snacks'])){
                show = 1;
            }
            if((filter['meal'][3]) && (i['dinner'])){
                show = 1;
            }
        }

        if(!show){
            itemX.classList.add("hidden");
            continue;
        }

        if(filter['hasfilter'][2]){
            show = 0;
            if((filter['type'][0]) && (i['veg'])){
                show = 1;
            }
            if((filter['type'][1]) && !(i['veg'])){
                show = 1;
            }
        }

        if(!show){
            itemX.classList.add("hidden");
            continue;
        }

        if(filter['hasfilter'][3]){
            show = 0;
            if((filter['rate'][0]) && (i['rating'] <= 1)){
                show = 1;
            }
            if((filter['rate'][1]) && ((i['rating'] <= 2) && (i['rating'] > 1))){
                show = 1;
            }
            if((filter['rate'][2]) && ((i['rating'] <= 3) && (i['rating'] > 2))){
                show = 1;
            }
            if((filter['rate'][3]) && ((i['rating'] <= 4) && (i['rating'] > 3))){
                show = 1;
            }
            if((filter['rate'][4]) && ((i['rating'] <= 5) && (i['rating'] > 4))){
                show = 1;
            }
        }

        if(!show){
            itemX.classList.add("hidden");
            continue;
        }

        if(filter['hasfilter'][4]){
            show = 0;
            if(againUsers[roll][3].includes(i['name'])){
                show = 1;
            }
        }

        if(!show){
            itemX.classList.add("hidden");
            continue;
        }

        itemX.classList.remove("hidden");


    }
}

function broadcastSort(way){
    let storeX = [];
    let n = 0;
    for(let i of distinctItems){
        let itemX = document.getElementById(`food_${i['name']}`);
        storeX.push(itemX);
        n++;
    }

    //bubblesort - simple and N is not that big to worry optimal sorting
    if(way == 0){
        for(let j = 0; j < n; j++){
            for(let i = 1; i < n; i++){
                if(storeX[i].id < storeX[i-1].id){
                    let temp = storeX[i];
                    storeX[i] = storeX[i-1];
                    storeX[i-1] = temp;
                }
            }   
        }
    }

    let counter = 0;
    for(let i of storeX){
        counter++;
        foodContainer = document.getElementById(`foodid_${counter}`);
        console.log(i);
        foodContainer.appendChild(i);
    }
}