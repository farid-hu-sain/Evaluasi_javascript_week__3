// // masih berantakan
// function kesatu(pesan, callback) { 
// callback(pesan)
// }

// kesatu("login", function(pesan) {
//     console.log(pesan);
// })


// function kedua(pesan, callback) { 
// callback(pesan)
// }

// kedua("ambil", function(pesan) {
//     console.log(pesan);
// })


// function ketiga(pesan, callback) { 
// callback(pesan)
// }

// ketiga("Tampilkan data", function(pesan) {
//     console.log(pesan);
// })


// function keempat(pesan, callback) { 
// callback(pesan)
// }

// keempat("simpan log", function(pesan) {
//     console.log(pesan);
// })

// setelah refaktor
const hitung = new Promise((resolve) => {
    resolve()
})

hitung
 .then(a => {
    console.log("Login")
    return a
 })
 .then(a => {
    console.log("ambil data")
    return a
 })
 .then(a => {
    console.log("tampilkan data" )
    return a
 })
 .then(j => {
    console.log("simpan log")
 })
 .catch(e => console.log("error", e))
 .finally(() => console.log("berhasil hitung"))