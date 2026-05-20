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

async function firstFighter() {
    resultsError.textContent = "";

    const firstFighterText = document.getElementById("firstFighter").value.trim();

    if (firstFighterText === "") {
        resultsError.textContent = "Please enter a fighter's name.";
        return;
    }

    const fighters = await getFighters();

    const fighterFound = fighters.find(fighter =>
        fighter.name.toLowerCase() === firstFighterText.toLowerCase()
    );

    if (!fighterFound) {
        resultsError.textContent = "Fighter not found.";
        resultsOne.innerHTML = "";
        return;
    }

    resultsOne.innerHTML = `
        Name: ${fighterFound.name}<br>
        <img src="${fighterFound.image}" alt="${fighterFound.name}"><br>
        Record: ${fighterFound.record}<br>
        Age: ${fighterFound.age}<br>
        Height: ${fighterFound.height}<br>
        Weight: ${fighterFound.weight}<br>
        Reach: ${fighterFound.reach}<br>
        Stance: ${fighterFound.stance}<br>
        Strengths: ${fighterFound.strengths.join(", ")}<br>
        Going To Fight: ${fighterFound.nextFight}
    `;
}




// function firstFighter(){
//     resultsError.textContent = "";
//     let firstFighterText = document.getElementById("firstFighter").value;
//     if (firstFighterText === "") resultsError.textContent = "Please enter a fighter's name.";
//     fighters.forEach(fighter => {
//         if (fighter.name.toLowerCase() === firstFighterText.toLowerCase()) resultsOne.innerHTML =
//             `Name: ${fighter.name}<br>
//             <img src =${fighter.image} alt=""><br>
//             Record: ${fighter.record}<br>
//             Age: ${fighter.age}<br>
//             Height: ${fighter.height}<br>
//             Weight: ${fighter.weight}<br>
//             Reach: ${fighter.reach}<br>
//             Strengths: ${fighter.strengths}<br>
//             Previous Fights: ${fighter.previousFight}<br>
//             Going To Fight: ${fighter.goingToFight}
//               `;
//     })
// }
//
// function secondFighter(){
//     let secondFighterText = document.getElementById("secondFighter").value;
//     if (secondFighterText === "") resultsError.textContent = "Please enter a fighter's name.";
//     fighters.forEach(fighter => {
//         if (fighter.name.toLowerCase() === secondFighterText.toLowerCase()) resultsTwo.innerHTML =
//             `Name: ${fighter.name}<br>
//             <img src =${fighter.image} alt=""><br>
//             Record: ${fighter.record}<br>
//             Age: ${fighter.age}<br>
//             Height: ${fighter.height}<br>
//             Weight: ${fighter.weight}<br>
//             Reach: ${fighter.reach}<br>
//             Strengths: ${fighter.strengths}<br>
//             Previous Fights: ${fighter.previousFight}<br>
//             Going To Fight: ${fighter.goingToFight}
//               `;
//     })
// }



theButton.addEventListener("click",firstFighter);
// theButtonTwo.addEventListener("click",secondFighter);
