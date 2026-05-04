let son = [2, 4, 9, 10, 45, 67, 8, 90];
let juftSon = [];
for (let i = 0; i < son.length; i++) {
    if (son[i] % 2 === 0) {
        juftSon.push(son[i]);
    }
} 
console.log(son, 'boshlanishdagi array');
console.log(juftSon, 'juft sonlarga ajratilgan array');
