async function ambilUser(id) {
  try {
    const url = `https://jsonplaceholder.typicode.com/users/${id}`;
    const res = await fetch(url);
    const data = await res.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Terjadi kesalahan:", error);
  }
}

ambilUser(1); 
