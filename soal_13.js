const angka = [1, 2, 3, 4, 5]

function kuadrat(angka, callback) {
    callback(angka.map(x => x * x))
}

kuadrat(angka, hasil => {
    console.log(hasil);
})