let hero = 0
visibleHero();

function leftHero(){
    hero = (hero+2)%3
    visibleHero();
}

function rightHero(){
    hero = (hero+1)%3
    visibleHero();
}

function visibleHero(){
    document.getElementById(`hero${hero}`).classList.remove('hidden');

    document.getElementById(`hero${(hero+1)%3}`).classList.add('hidden');
    document.getElementById(`hero${(hero+2)%3}`).classList.add('hidden');

    document.getElementById(`imghero${hero}`).classList.remove('hidden');

    document.getElementById(`imghero${(hero+1)%3}`).classList.add('hidden');
    document.getElementById(`imghero${(hero+2)%3}`).classList.add('hidden');
}