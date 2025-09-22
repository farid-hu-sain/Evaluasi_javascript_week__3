function getProduct(stok) {
return new Promise((resolve, reject) => {
        if (stok > 0) {
            resolve ("produk tersedia")
        } else {
            reject ("produk habis")
        }
    })
}
getProduct(100)
    .then(pesan => console.log(pesan))
    .catch(error => console.error(error));




