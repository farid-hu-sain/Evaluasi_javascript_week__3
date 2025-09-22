const login = new Promise((resolve) => {
    resolve()
})

login
.then(j =>{
    console.log("login user")
    return j
})
.then(j =>{
    console.log("ambil data")
    return j  
})
.then(j =>{
    console.log("Tampilkan Dashboard")
    return j  
})
.catch(e => console.log("gagal login"))
.finally(() => console.log("proses selesai"))


