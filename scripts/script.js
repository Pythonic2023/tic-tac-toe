let gameBoardSelector = document.querySelector(".gameboard");
gameBoardSelector.addEventListener('click', function(e){
    clickedCell(e);
});

let isEven = function(round){
    console.log("entered iseven")
    if(roundCount % 2 === 0){
        return true;
    } else {
        return false;
    }
}

let clickedCell = function(e){

    let updateClickedCell = function(player, pickedElement){
        if(player.getSymbol() === "o"){
            player = playerTwo;
            roundCount += 1;
        } else {
            player = playerOne;
            roundCount += 1;
        }
        updateGameBoard(player, pickedElement);
        let alreadyPickedElement = document.querySelector('.alreadyPicked');
        if(alreadyPickedElement != null){
            alreadyPickedElement.remove();
        }
    }

    if(e.target.textContent === "" && isEven(roundCount)){
        e.target.textContent = "o";
        let pickedElement = e.target.className.slice(-2).split('').reverse().join("");
        updateClickedCell(playerTwo, pickedElement);
    } else if(e.target.textContent === ""){
        e.target.textContent = "x";
        let pickedElement = e.target.className.slice(-2).split('').reverse().join("");
        updateClickedCell(playerOne, pickedElement);
    } else {
        let gameTitle = document.querySelector("h1");
        let alreadyPickedMessage = document.createElement('p');
        alreadyPickedMessage.classList.add("alreadyPicked");
        alreadyPickedMessage.textContent = "Already picked!";
        gameTitle.append(alreadyPickedMessage);
    }

} 

let roundCount = 1;
let gameBoard = (function(){
    const gameBoardArray = []
    for(let i = 1; i < 4; i++){
        gameBoardArray.push({row: i, a:"", b:"", c: ""});
    }

    return {gameBoardArray};
})();

const playerFactory = function(name) {
    let score = 0;
    let symbol = ""

    let getPlayerName = function(){
        return `Player name: ${name}`;
    }

    let increasePlayerPoints = function(){
        return ++score;
    }

    let getPlayerScore = function(){
        return ` ${score}`;
    }

    let playerMove = function() {
        let move = prompt(`${getPlayerName()}\n${getPlayerScore()}\nPick move: row 1, 2 or 3 then a, b or c. For example 1a.`);
        return move;
    }

    let retryMove = function(name){
        let move = prompt(`Name: ${name}\nCell picked already! Pick again.`);
        return move;
    }

    let victory = function(){
        let nameToUpperCase = name.toUpperCase();
        return `${nameToUpperCase} is the winner with ${score} points!`;
    }

    let setSymbol = function(newSymbol){
        symbol = newSymbol;
    }

    let getSymbol = function(){
        return symbol;
    }

    let resetPoints = function(){
        score = 0;
    }

    return {
        getPlayerName,
        increasePlayerPoints,
        getPlayerScore,
        victory,
        playerMove,
        getSymbol,
        setSymbol,
        retryMove,
        resetPoints,
    }
}

let playerOneSubmitButton = document.getElementById("player-one-button");
let playerTwoSubmitButton = document.getElementById("player-two-button");
let startGameButton = document.getElementById("start-game");

playerOneSubmitButton.addEventListener('click', function(e){
    let playerOneName = document.getElementById("playeronename").value;
    let playerOneDisplayName = document.querySelector('.playerOne');
    let playerOnePlaceholder = document.querySelector('.playerOnePlaceholder');
    playerOnePlaceholder.textContent = playerOneName;    
    playerOneDisplayName.textContent += playerOneName;
    console.log(playerOneName);
    playerOne = playerFactory(playerOneName);
});

playerTwoSubmitButton.addEventListener('click', function(e){
    let playerTwoName = document.getElementById("playertwoname").value;
    let playerTwoDisplayName = document.querySelector('.playerTwo');
    let playerTwoPlaceholder = document.querySelector('.playerTwoPlaceholder');
    playerTwoPlaceholder.textContent = playerTwoName;    
    playerTwoDisplayName.textContent += playerTwoName;
    console.log(playerTwoName);
    playerTwo = playerFactory(playerTwoName);
});

startGameButton.addEventListener('click', function(e){
    startGame(playerOne, playerTwo);
});

let restartButton = document.getElementById("restart-game");

restartButton.addEventListener('click', function(e){
    [playerOne, playerTwo].forEach(player => {
        player.resetPoints();
    });
    let playerTwoPointsElement = document.querySelector(".playerTwoPoints");
    playerTwoPointsElement.textContent = `Player Points: 0`;
    let playerOnePointsElement = document.querySelector(".playerOnePoints");
    playerOnePointsElement.textContent = `Player Points: 0`;
    roundCount = 1;
    regenerateGameBoard();

})

let playerChoice = function(playerObjects){
    if(Object.keys(playerObjects).length === 1){
        playerRetryMove(playerObjects);
    }
    Object.entries(playerObjects).forEach(([name, player]) => {
        let move = player.playerMove();
        updateGameBoard(player, move);
        checkVictory();
    });
    continueGame();
}

let playerRetryMove = function(playerObjects) {
    console.log(playerObjects);
    let callRetryMethod = function(object){
        let move = object.retryMove(object.getPlayerName());
        console.log(move);
        updateGameBoard(object, move);
    }

    if(playerObjects.playerOne){
        callRetryMethod(playerObjects.playerOne);
    } else {
        callRetryMethod(playerObjects.playerTwo);
    }

}

let displayObject = {
    updateDisplay: function(gameBoardArray){
       gameBoardArray.forEach(object => {
            let objectRow = object.row;
            let entries = Object.entries(object);
            entries.forEach(entry => {
                if(entry[1] != "" && entry[0] != "row"){
                    const selectedElement = document.querySelector("." + entry[0] + objectRow);
                    selectedElement.textContent = entry[1];
                }

            }); 
       });
    },
};

let updateGameBoard = function(player, playerMove){
    let [row, cell] = playerMove;
    const arrayIndexOffset = row - 1;
    if(gameBoard.gameBoardArray[arrayIndexOffset][cell] === ""){
        gameBoard.gameBoardArray[arrayIndexOffset][cell] = player.getSymbol();
        console.table(gameBoard.gameBoardArray);
        displayObject.updateDisplay(gameBoard.gameBoardArray);
    } else {
        console.table(gameBoard.gameBoardArray);
        if(player.getSymbol() === "x"){
            playerRetryMove({playerOne});
        } else {
            playerRetryMove({playerTwo});
        }
    }

    checkVictory();
}



let continueGame = function(newRound, player){
    checkVictory();
    setTimeout(() => {
        playerChoice({playerOne, playerTwo});
    }, 2000);
}

let checkVictory = function(){
    let winner = false;

    let isTie = function(){
        let res = gameBoard.gameBoardArray.every(entry => {
            let symbols = Object.values(entry).slice(1);
            return symbols.every(symbol => symbol === "x" || symbol === "o");
        });

        if(res === true){
            winner = false;
            roundCount -= 1;
            let gameTitle = document.querySelector("h1");
            let isTieElement = document.createElement("h3");
            isTieElement.classList.add("isTieMessage");
            isTieElement.textContent = "Tie!";
            gameTitle.append(isTieElement);
            console.log("tie");
            setTimeout(() => {
                regenerateGameBoard();
                let isTieElement = document.querySelector(".isTieMessage");
                 if(isTieElement != null){
                    isTieElement.remove();
                }
            }, 2000)
        }
    }

    let gameWinner = function(player){
        roundCount = 1;
        player.increasePlayerPoints();
        if(player.getSymbol() === "o"){
            let playerTwoPointsElement = document.querySelector(".playerTwoPoints");
            playerTwoPointsElement.textContent = `Player Points: ${player.getPlayerScore()}`;
        } else {
            let playerOnePointsElement = document.querySelector(".playerOnePoints");
            playerOnePointsElement.textContent = `Player Points: ${player.getPlayerScore()}`;
            
        }
        console.log(player.victory());
        console.log(player.getPlayerScore());
        
        setTimeout(() => {
            regenerateGameBoard();
        }, 1000);
        
    }

    // Check rows 
    gameBoard.gameBoardArray.forEach(gameBoardRow => {
        let getRowSymbols = Object.values(gameBoardRow).slice(1);
        if(getRowSymbols.every(entry => entry === playerOne.getSymbol())){
            winner = true;
           gameWinner(playerOne);
        } else if(getRowSymbols.every(entry => entry === playerTwo.getSymbol())){
            winner = true;
            gameWinner(playerTwo);
        }
    });

    // Check Columns
    let columnKey = ["a", "b", "c"];
    columnKey.forEach(key => {
        let playerOneColumnCheck = gameBoard.gameBoardArray.every(object => object[key] === playerOne.getSymbol());
        let playerTwoColumnCheck = gameBoard.gameBoardArray.every(object => object[key] === playerTwo.getSymbol());
        if(playerOneColumnCheck === true){
            winner = true;
            gameWinner(playerOne);
        } else if(playerTwoColumnCheck === true){
            winner = true;
            gameWinner(playerTwo);
        }
    });

    let checkIsCross = function(){
        let [objectOne, objectTwo, objectThree] = gameBoard.gameBoardArray;
        let isLeftCrossX = objectOne.a === "x" && objectTwo.b === "x" && objectThree.c === "x";
        let isLeftCrossO = objectOne.a === "o" && objectTwo.b === "o" && objectThree.c === "o";
        let isRightCrossX = objectOne.c === "x" && objectTwo.b === "x" && objectThree.a === "x";
        let isRightCrossO = objectOne.c === "o" && objectTwo.b === "o" && objectThree.a === "o";

        if(isLeftCrossX | isRightCrossX){
            winner = true;
            gameWinner(playerOne);
        } else if(isLeftCrossO | isRightCrossO){
            winner = true;
            gameWinner(playerTwo);
        }
    }

    checkIsCross();
    
    if(winner === false){
        isTie();
    }

}

let regenerateGameBoard = function(){
    gameBoard.gameBoardArray.forEach(object => {
        let objectKeys = Object.keys(object).slice(1);
        objectKeys.forEach(key => {
            object[key] = "";
        });
    });
    //playerChoice({playerOne, playerTwo});
    let gameBoardElement = document.querySelector(".gameboard");
    for(const child of gameBoardElement.children){
        child.textContent = "";
    }
}

let startGame = function(playerOne, playerTwo){
    [playerOne.symbol, playerTwo.symbol] = [playerOne.setSymbol("x"), playerTwo.setSymbol("o")];
    console.log("Welcome to Tic Tac Toe!")
    console.log(`${playerOne.getPlayerName()} Symbol: ${playerOne.getSymbol()}`);
    console.log(`${playerTwo.getPlayerName()} Symbol: ${playerTwo.getSymbol()}`);
    //playerChoice({playerOne, playerTwo});
};