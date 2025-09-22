function Data() {
    return new Promise((resolve) =>{
        setTimeout(() => {
            resolve("data berhasil diambil")
        }, 3000)
    })
}

async function dataSetelah() {
    const cek = await Data()
    console.log("p", cek);
}

dataSetelah()

