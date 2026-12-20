//admin access
//food ratings
//poll
//favs dish

if (!localStorage.getItem("users")) {
    let users = {
        "10BN10011": ["Yes", {}, [], []]
    };

    localStorage.setItem("users", JSON.stringify(users));
}

// users = {
//     "10BN10011":["Yes",{},[],[]]
// }

// localStorage.setItem("users",JSON.stringify(users));
