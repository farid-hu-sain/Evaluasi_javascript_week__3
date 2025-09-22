async function prosesData(data) {
    try {
        if (data = null) {
        throw new Error("data tidak boleh kosong");}
        else {
            console.log(data);
        }
    } catch (error) {
        console.log("harus diisi",error.message);
    }
}
prosesData()