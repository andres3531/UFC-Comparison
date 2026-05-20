const theButton = document.getElementById("readyButton");
const theButtonTwo = document.getElementById("readyButtonTwo");
const resultsError = document.getElementById("resultsError");
const resultsOne = document.getElementById("displayingInformation");
const resultsTwo = document.getElementById("displayingInformationTwo");


//async means THIS IS GOING TO DEAL WITH SOMETHING THAT TAKES TIME LIKE FETCHING MY DATA
async function getFighters(){
    const response = await fetch("fighters.json");

    if (!response.ok) throw new Error("Could not find fighters :(");

    return response.json();

    //in my own words this is saying hey js this function is going to be fetching some data so wait a sec
    //then i want you to go into fighters.json and go get the data i want
    //if at any point i couldnt get it throw an error and say I couldnt find the fighters
    //otherwise wait for the data and then return it as an actual js objects because .json is just a string
}

function findFightersByName(fighters, fighterName){
    return fighters.find(fighter =>
        fighter.name.toLowerCase() === fighterName.toLowerCase()
    );
}

function displayPreviousFights(fighter){
    return fighter.previousFights.map(fight => {
        return `
            <li>
                ${fight.result} vs ${fight.opponent} by ${fight.method}
                - Round ${fight.round}, ${fight.time}
            </li>
        `;
    }).join("");
}

function displayFirstFighterInformation(fighter){
    let previousFights = displayPreviousFights(fighter);

    resultsOne.innerHTML = `
        Name: ${fighter.name}<br>
        <img src="${fighter.image}" alt="${fighter.name}"><br>
        Record: ${fighter.record}<br>
        Age: ${fighter.age}<br>
        Height: ${fighter.height}<br>
        Weight: ${fighter.weight}<br>
        Reach: ${fighter.reach}<br>
        Stance: ${fighter.stance}<br>
        Strengths: ${fighter.strengths.join(", ")}<br>
        Going To Fight: ${fighter.nextFight} <br>
        Weight Class: ${fighter.weightClass}<br>
        Weaknesses: ${fighter.weaknesses.join(", ")}<br>
        <h3>Previous Fights</h3>
        <ul>
            ${previousFights}
        </ul>
    `;
}

function displaySecondFighterInformation(fighter){
    resultsTwo.innerHTML = `
        Name: ${fighter.name}<br>
        <img src="${fighter.image}" alt="${fighter.name}"><br>
        Record: ${fighter.record}<br>
        Age: ${fighter.age}<br>
        Height: ${fighter.height}<br>
        Weight: ${fighter.weight}<br>
        Reach: ${fighter.reach}<br>
        Stance: ${fighter.stance}<br>
        Strengths: ${fighter.strengths.join(", ")}<br>
        Going To Fight: ${fighter.nextFight}
    `;
}


//the "main" function
async function firstFighter() {
    resultsError.textContent = "";

    const firstFighterText = document.getElementById("firstFighter").value.trim();

    if (firstFighterText === "") {
        resultsError.textContent = "Please enter a fighter's name.";
        return;
    }

    const fighters = await getFighters();

    const fighterFound = findFightersByName(fighters,firstFighterText);

    if (!fighterFound) {
        resultsError.textContent = "Fighter not found.";
        resultsOne.innerHTML = "";
        return;
    }
    displayFirstFighterInformation(fighterFound);
}



async function secondFighter() {
    resultsError.textContent = "";

    const secondFighterText = document.getElementById("secondFighter").value.trim();

    if (secondFighterText === "") {
        resultsError.textContent = "Please enter a fighter's name.";
        return;
    }

    const fighters = await getFighters();

    const fighterFound = findFightersByName(fighters,secondFighterText);

    if (!fighterFound) {
        resultsError.textContent = "Fighter not found.";
        resultsTwo.innerHTML = "";
        return;
    }
    displaySecondFighterInformation(fighterFound);
}


theButton.addEventListener("click",firstFighter);
theButtonTwo.addEventListener("click",secondFighter);
