const saloonNumOfSymbols = [0, 0, 0, 0, 0];
let saloonBoxesScratched = 0;
let saloonMoneyWon = 0;
let saloonMoneyLost = 0;

// Buying a ticket
saloonShotsTicket.addEventListener("click", function () {
    const title = document.getElementById("title");
    // Checks to make sure the player isn't currently scratching a ticket
    if (locked === true) {
        title.textContent = "Finish Scratching Current Ticket Before Buying A New One!";
        title.style.color = "Blue";
    } else if (player.money >= 25 || player.saloonShotsUnlocked) {
        if (buyTicket(25)) {
            // If player has the ticket unlocked and has enough money, load ticket
            loadSaloonShotsTicket();
            title.textContent = "Wild Rambling Gambling West - Scratch Offs";
            title.style.color = "White";
            updateRiskDisplay("What You Could Lose...");
        } else {
            title.textContent = "You Need More Money To Buy This Ticket!";
            title.style.color = "Red";
        }
    } else {
        title.textContent = "You Need More Money To Buy This Ticket!";
        title.style.color = "Red";
    }
});

// Function that actually loads the ticket
function loadSaloonShotsTicket() {
    currentBaseLoss = 25;
    locked = true;
    clearSaloonNumOfSymbols();
    saloonBoxesScratched = 0;

    hint.style.display = "none";
    ticketImage.style.display = "none";

    const saloonBoard = document.createElement("div");
    saloonBoard.id = "saloon-board";
    saloonBoard.className = "saloon-board";
    showPayoutGuide("saloon-shots");

    const saloonBackground = document.createElement("img");
    saloonBackground.className = "saloon-background";
    saloonBackground.src = "assets/ScratchOffAssets/Saloon_Shots/saloon_background.png";
    saloonBackground.alt = "Saloon Shots ticket";
    saloonBoard.append(saloonBackground);

    // Box 0
    const ticketBox0 = document.createElement("img");
    ticketBox0.id = "saloon-symbol-0";
    ticketBox0.className = "saloon-symbol saloon-symbol-0";
    generateSaloonSymbol(ticketBox0);

    // Box 1
    const ticketBox1 = document.createElement("img");
    ticketBox1.id = "saloon-symbol-1";
    ticketBox1.className = "saloon-symbol saloon-symbol-1";
    generateSaloonSymbol(ticketBox1);

    // Box 2
    const ticketBox2 = document.createElement("img");
    ticketBox2.id = "saloon-symbol-2";
    ticketBox2.className = "saloon-symbol saloon-symbol-2";
    generateSaloonSymbol(ticketBox2);

    // Box 0 cover
    const ticketBox0Cover = document.createElement("img");
    ticketBox0Cover.id = "saloon-cover-0";
    ticketBox0Cover.className = "saloon-cover saloon-cover-0";
    ticketBox0Cover.src = "assets/ScratchOffAssets/Saloon_Shots/saloon_scratch_cover.png";
    ticketBox0Cover.alt = "Scratch off cover for drink 1";

    // Box 1 cover
    const ticketBox1Cover = document.createElement("img");
    ticketBox1Cover.id = "saloon-cover-1";
    ticketBox1Cover.className = "saloon-cover saloon-cover-1";
    ticketBox1Cover.src = "assets/ScratchOffAssets/Saloon_Shots/saloon_scratch_cover.png";
    ticketBox1Cover.alt = "Scratch off cover for drink 2";

    // Box 2 cover
    const ticketBox2Cover = document.createElement("img");
    ticketBox2Cover.id = "saloon-cover-2";
    ticketBox2Cover.className = "saloon-cover saloon-cover-2";
    ticketBox2Cover.src = "assets/ScratchOffAssets/Saloon_Shots/saloon_scratch_cover.png";
    ticketBox2Cover.alt = "Scratch off cover for drink 3";

    saloonBoard.append(ticketBox0);
    saloonBoard.append(ticketBox0Cover);
    saloonBoard.append(ticketBox1);
    saloonBoard.append(ticketBox1Cover);
    saloonBoard.append(ticketBox2);
    saloonBoard.append(ticketBox2Cover);
    table.append(saloonBoard);

    // Checks to see if the ticket is being scratched
    ticketBox0Cover.addEventListener("click", function () {
        ticketBox0Cover.remove();
        saloonBoxesScratched++;
        checkForSaloonWin();
    });

    ticketBox1Cover.addEventListener("click", function () {
        ticketBox1Cover.remove();
        saloonBoxesScratched++;
        checkForSaloonWin();
    });

    ticketBox2Cover.addEventListener("click", function () {
        ticketBox2Cover.remove();
        saloonBoxesScratched++;
        checkForSaloonWin();
    });
}

// Function to generate the symbols for the ticket
function generateSaloonSymbol(box) {
    const symbol = Math.floor(Math.random() * 5);

    switch (symbol) {
        case 0:
            box.src = "assets/ScratchOffAssets/Saloon_Shots/saloon_symbol_beer.png";
            box.alt = "Beer symbol";
            break;
        case 1:
            box.src = "assets/ScratchOffAssets/Saloon_Shots/saloon_symbol_coffee.png";
            box.alt = "Coffee symbol";
            break;
        case 2:
            box.src = "assets/ScratchOffAssets/Saloon_Shots/saloon_symbol_milk.png";
            box.alt = "Milk symbol";
            break;
        case 3:
            box.src = "assets/ScratchOffAssets/Saloon_Shots/saloon_symbol_sarsaparilla.png";
            box.alt = "Sarsaparilla symbol";
            break;
        case 4:
            box.src = "assets/ScratchOffAssets/Saloon_Shots/saloon_symbol_whiskey.png";
            box.alt = "Whiskey symbol";
            break;
    }

    saloonNumOfSymbols[symbol]++;
}

// Function to check and see if the player has fully scratched the ticket
// and if they won or lost
function checkForSaloonWin() {
    if (saloonBoxesScratched !== 3) return;

    hidePayoutGuide();
    setTimeout(deleteSaloonTicket, 2500);

    let payout = 0;

    if (saloonNumOfSymbols[4] === 3) {
        payout = 750;
    } else if (saloonNumOfSymbols[0] === 3) {
        payout = 500;
    } else if (saloonNumOfSymbols[3] === 3) {
        payout = 250;
    } else if (saloonNumOfSymbols[1] === 3) {
        payout = 100;
    } else if (saloonNumOfSymbols[2] === 3) {
        payout = 55;
    }

    if (payout > 0) {
        player.money += payout;
        saloonMoneyWon = payout;
        displaySaloonWOrL(true);
        increaseRisk();
    } else {
        const lossAmount = 25 + stakes;
        player.money -= lossAmount;
        player.money_Lost += lossAmount;
        saloonMoneyLost = lossAmount;
        stakes = 0;
        updateRiskDisplay("What You Could Lose...");
        displaySaloonWOrL(false);
    }

    savePlayer();
    showMoney();
    clearSaloonNumOfSymbols();
    saloonBoxesScratched = 0;
}

// Function that deletes the ticket
function deleteSaloonTicket() {
    locked = false;

    const saloonBoard = document.getElementById("saloon-board");
    if (saloonBoard) saloonBoard.remove();

    hint.style.display = "block";
    hidePayoutGuide();
}

// Function to clear the number of symbols
function clearSaloonNumOfSymbols() {
    saloonNumOfSymbols[0] = 0;
    saloonNumOfSymbols[1] = 0;
    saloonNumOfSymbols[2] = 0;
    saloonNumOfSymbols[3] = 0;
    saloonNumOfSymbols[4] = 0;
}

// Function to display if the player won or not
function displaySaloonWOrL(win) {
    const title = document.getElementById("title");

    if (!win) {
        title.textContent = "You Lost $" + saloonMoneyLost;
        title.style.color = "Red";
    } else {
        title.textContent = "You Win $" + saloonMoneyWon;
        title.style.color = "Green";
        saloonMoneyWon = 0;
    }
}