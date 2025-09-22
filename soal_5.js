function prosesAsync(pesan, callback) {
    setTimeout(() => {
        callback(pesan)
    }, 2000)
}

prosesAsync("Hello", function(pesan) {
    console.log(pesan);
})