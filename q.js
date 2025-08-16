const dashboard = (function () {
  let table = new Array(9).fill(null);
  let reset = function () {
    table = new Array(9).fill(null);
  };
  let write = function (num, marker) {
    if (num < 0 || num > 8 || table[num] !== null) return false;
    table[num] = marker;
    return true;
  };
  let wins = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  let check1 = function () {
    for (let arr of wins) {
      if (
        table[arr[0]] &&
        table[arr[0]] === table[arr[1]] &&
        table[arr[1]] === table[arr[2]]
      ) {
        return table[arr[0]];
      }
    }
    return null;
  };
  return { reset, write, check1, table, wins };
})();
function player(markerSymbol) {
  let losses = 0;
  let wins = 0;
  let tie = 0;
  let playernum = [];
  let marker = String(markerSymbol);
  let turn = true;
  return { losses, wins, tie, marker, turn, playernum };
}

let player1 = player("X");

let player2 = player("O");

const cube = document.querySelectorAll(".cube");
const turnuser = document.querySelector(".text1");
let currentPlayer = player1;
let cubes = [];

function resetCubes() {
  cube.forEach((cube) => {
    const face = cube.querySelector(".face");
    const back = cube.querySelector(".back");
    cube.style.transform = "rotateX(0deg)";
    back.textContent = "";
    face.textContent = "";
    back.classList.remove("xo");
    back.classList.add("ox");
    turnuser.textContent = "";
  });
}
function Scores() {
  cube.forEach((cube) => {
    const face = cube.querySelector(".face");
    const back = cube.querySelector(".back");
    if (cube.id === "3") {
      back.textContent = player1.wins;
      cube.style.transform = "rotateX(180deg)";
    } else if (cube.id === "4") {
      back.textContent = "-";
      cube.style.transform = "rotateX(180deg)";
    } else if (cube.id === "5") {
      back.textContent = player2.wins;
      cube.style.transform = "rotateX(180deg)";
    }
  });
}
function TIE() {
  cube.forEach((cube) => {
    const face = cube.querySelector(".face");
    const back = cube.querySelector(".back");
    if (cube.id === "3") {
      back.textContent = "T";
      cube.style.transform = "rotateX(180deg)";
    } else if (cube.id === "4") {
      back.textContent = "I";
      cube.style.transform = "rotateX(180deg)";
    } else if (cube.id === "5") {
      back.textContent = "E";
      cube.style.transform = "rotateX(180deg)";
    }
  });
}

function handleGameEnd(isTie = false) {
  setTimeout(() => {
    resetCubes();
    dashboard.reset();
    cubes = [];
    currentPlayer = player1;
    setTimeout(() => {
      isTie ? TIE() : Scores();
      setTimeout(() => {
        resetCubes();
      }, 2000);
    }, 1000);
  }, 1500);
}

cube.forEach((cube, index) => {
  cube.addEventListener("click", (e) => {
    const face = cube.querySelector(".face");
    const back = cube.querySelector(".back");
    face.textContent = "";
    turnuser.textContent = "Player1";

    if (dashboard.write(index, currentPlayer.marker)) {
      back.textContent = `${currentPlayer.marker}`;
      if (currentPlayer.marker == "X") {
        back.classList.remove("ox");
        back.classList.add("xo");
      } else {
        back.classList.remove("xo");
        back.classList.add("ox");
      }
      cube.style.transform = "rotateX(180deg)";
      cube.style.border = "none";
      cubes.push(cube);
    }
    currentPlayer = currentPlayer === player1 ? player2 : player1;
    if (currentPlayer === player1) {
      turnuser.textContent = "Player1";
    } else {
      turnuser.textContent = "Player2";
    }

    if (dashboard.check1() === "X") {
      player1.wins++;
      player2.losses++;
      handleGameEnd();
      return;
    } else if (dashboard.check1() === "O") {
      player1.losses++;
      player2.wins++;
      handleGameEnd();
      return;
    }

    if (dashboard.table.includes(null) === false) {
      player1.tie++;
      player2.tie++;
      handleGameEnd(true);
      return;
    }
  });
});
