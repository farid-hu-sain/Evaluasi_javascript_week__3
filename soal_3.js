fetch("https://jsonplaceholder.typicode.com/users")
 .then(response => {
    if(!response.ok) {
        console.error("gas")
    }
    return response.json()
 })
 .then(data => {
    console.log("data berhasil di ambil")
    console.log(data)
 })
 .catch(e => console.error("error", e.message))
 .finally(() => console.log("proses selesai"))