let jsonData = `{"id":1,"nam":"HAQI","status":"inactive"}`
let parseData = JSON.parse(jsonData)
parseData.status = "active"
const selesai = JSON.stringify(parseData)
console.log(selesai);