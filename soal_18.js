const hitung = new Promise((resolve) => {
 resolve()
})

hitung
 .then(i => {setTimeout(() => {
        console.log("Connect Database")
    return i
 }, 1000);
 })
 .then(i => {setTimeout(() => {
        console.log("Ambil data produk")
    return i
 }, 2000);
 })
 .then(i => {setTimeout(() => {
        console.log("Tampilkan data")
    return i
 }, 3000);
 })
 .catch(e => console.log("error", e))
