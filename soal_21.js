async function ambilKomentarGmail() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/comments")
    const data = await res.json()
    const gmailComments = data.filter(c => c.email.includes("@gmail.com"))
    console.log("Jumlah komentar dengan Gmail:", gmailComments.length)
    console.log(gmailComments)
  } catch (error) {
    console.error("Terjadi error:", error);
  }
}

ambilKomentarGmail();
