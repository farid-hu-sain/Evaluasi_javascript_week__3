function hitungLuas(panjang, lebar, callback) {
    let luas = panjang * lebar;
    callback(luas);
}

hitungLuas(10,20, function(hitungLuas){
    console.log("hasilnya " + hitungLuas);  
});