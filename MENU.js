
let breakfast = {
    0: ["Aloo Paratha", "Pickle", "Chutney", "Milk", "Chocos/Corn Flakes", "Bread", "Butter", "Jam", "Egg", "Milk", "Tea/Coffee", "Banana"],
    1: ["Dal Puri", "Ghughni", "Milk", "Chocos/Corn Flakes", "Bread", "Butter", "Jam", "Egg", "Milk", "Tea/Coffee", "Banana"],
    2: ["Utthapam", "Besan Chilla", "Milk", "Chocos/Corn Flakes", "Bread", "Butter", "Jam", "Egg", "Milk", "Tea/Coffee", "Banana"],
    3: ["Methi Paratha", "Milk", "Chocos/Corn Flakes", "Bread", "Butter", "Jam", "Egg", "Milk", "Tea/Coffee", "Banana"],
    4: ["Chhole Bhature", "Milk", "Chocos/Corn Flakes", "Bread", "Butter", "Jam", "Egg", "Milk", "Tea/Coffee", "Banana"],
    5: ["Idli Sambhar", "Chutney", "Milk", "Chocos/Corn Flakes", "Bread", "Butter", "Jam", "Egg", "Milk", "Tea/Coffee", "Banana"],
    6: ["Masala Dosa", "Milk", "Chocos/Corn Flakes", "Bread", "Butter", "Jam", "Egg", "Milk", "Tea/Coffee", "Banana"]
};

let lunch = {
    0: ["Veg Biryani", "Paneer Butter Masala", "Veg Raita", "Chicken Biryani", "Veg Raita"],
    1: ["Rajma", "Boondi Raita", "Sarso Fish Curry", "Roti", "Dal", "Sambhar", "Pickle", "Salad"],
    2: ["Matar Paneer", "Roti", "Dal", "Sambhar", "Pickle", "Salad"],
    3: ["Aloo with Green Peas and Tomato Curry", "Curd", "Egg Curry", "Roti", "Dal", "Sambhar", "Pickle", "Salad"],
    4: ["Pumpkin Chana", "Buttermilk", "Roti", "Dal", "Sambhar", "Pickle", "Salad"],
    5: ["Aloo Cabbage Peas", "Curd", "Fish Curry", "Roti", "Dal", "Sambhar", "Pickle", "Salad"],
    6: ["Kadhi Pakoda", "Litchi Juice", "Roti", "Dal", "Sambhar", "Pickle", "Salad"]
};

let snacks = {
    0: ["Biscuit", "Namkin"],
    1: ["Vada Pav"],
    2: ["Kachori"],
    3: ["Veg Pakoda"],
    4: ["Dahi Bada"],
    5: ["Papri Chat"],
    6: ["Samosa"]
};

let dinner = {
    0: ["Mix Veg", "Fryms", "Egg Curry"],
    1: ["Veg Manchurian", "Rice Kheer", "Rice", "Roti", "Dal", "Sambhar", "Pickle", "Salad"],
    2: ["Chana Masala", "Fruit Custard", "Rice", "Roti", "Dal", "Sambhar", "Pickle", "Salad"],
    3: ["Paneer Do Pyaza", "Kadai Chicken", "Rice", "Roti", "Dal", "Sambhar", "Pickle", "Salad"],
    4: ["Dal Tadka", "Aloo Soyabin", "Rice", "Roti", "Dal", "Sambhar", "Pickle", "Salad"],
    5: ["Khadhai Paneer", "Chicken", "Rice", "Roti", "Dal", "Sambhar", "Pickle", "Salad"],
    6: ["Jeera Rice", "Dal Makhani"]
};



menu = [breakfast,lunch,snacks,dinner];
localStorage.setItem("menu",JSON.stringify(menu));