const players = [
  { id: "player-1", name: "Mango", timePlayed: 310, points: 54, online: false },
  { id: "player-2", name: "Poly", timePlayed: 470, points: 92, online: true },
  { id: "player-3", name: "Kiwi", timePlayed: 230, points: 48, online: true },
  { id: "player-4", name: "Ajax", timePlayed: 150, points: 71, online: false },
  { id: "player-5", name: "Chelsy", timePlayed: 80, points: 48, online: true },
];

const playerNames = players.map(({ name }) => name);
console.log(playerNames);

//Збільшити кількість годин гравця по id. Переписати на тернарник  (Напишіть функцію, яка повертатиме потрібний результат)
function incrasePlayerHour(arr, id, time) {
  const resul = arr.map((player) => {
    if (id === player.id) {
      return {
        ...player,
        timePlayed: player.timePlayed + time,
      };
    }
    return player;
  });
  return resul;
}

console.log(incrasePlayerHour(players, "player-4", 95));

//Отримати масив всіх гравців онлайн
const onlinePlayers = players.filter((player) => player.online === true);

console.log(onlinePlayers);

//Отримати час гри всіх гравців

const allTime = players.reduce((total, player) => total + player.timePlayed, 0);
console.log(allTime);

//cортувати за часом гри
let sortTime = [...players];
sortTime = players.sort(
  (playerA, playerB) => playerA.timePlayed - playerB.timePlayed,
);
console.log(sortTime);

//загальна ціна

const cart = [
  { label: "Apples", price: 100, quantity: 2 },
  { label: "Bananas", price: 120, quantity: 3 },
  { label: "Lemons", price: 70, quantity: 4 },
];

const products = cart.reduce(
  (total, product) => total + product.price * product.quantity,
  0,
);

console.log(products);

//

const arr = [
  { name: "John", age: 32 },
  { name: "Jane", age: 26 },
  { name: "Mike", age: 42 },
  { name: "Emily", age: 29 },
];

const arrrrrrrray = arr.sort((nameA, nameB) =>
  nameB.name.localeCompare(nameA.name),
);

console.log(arrrrrrrray);
