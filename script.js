let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container")
let msg = document.querySelector("#msg");

let turnO = true;

let winPattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

    const resetGame = ()=>{
        turnO = true;
        winnerFound = false;
        enabledBoxes();
        msgContainer.classList.add("hide");
    }

boxes.forEach((box)=>{
    box.addEventListener("click", () =>{
        if(turnO === true){
            box.textContent = "O"
            turnO = false;
        } else {
            box.textContent = "X"
            turnO = true;
        }
        box.disabled = true;

        checkWinner();
        checkDraw();
    });
});

const disabledBoxes = ()=>{
    for(let box of boxes){
        box.disabled = true;
    }
};

const enabledBoxes = ()=>{
    for(let box of boxes){
        box.disabled = false;
        box.textContent = "";
    }
}

    const showWinner = (winner)=>{
        msg.textContent = `Congratulations, Winner is ${winner}`;
        msgContainer.classList.remove("hide");
        disabledBoxes();
    };

    let winnerFound = false;

    const checkWinner = () =>{
        for( let pattern of winPattern){

            let pos1 = boxes[pattern[0]].textContent;
            let pos2 = boxes[pattern[1]].textContent;
            let pos3 = boxes[pattern[2]].textContent;

            if(pos1 != "" && pos2 != "" && pos3 != ""){
                if(pos1 === pos2 && pos2 === pos3){
                    winnerFound = true;
                    showWinner(pos1);
                }
            }
        }
    };
    const checkDraw = ()=> {
        let allFilled = [...boxes].every(box =>box.textContent !== "");

        if(allFilled && !winnerFound){
            msg.textContent = "Its a Draw";
            msgContainer.classList.remove("hide");
        }
    };


    newGameBtn.addEventListener("click", resetGame);
    resetBtn.addEventListener("click", resetGame);


