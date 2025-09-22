async function asyncAwait() {
    try {
    const api = fetch("https://jsonplaceholder.typicode.com/posts")
    const data = await api
        console.log(data);
    } catch (error) {
        console.error(error.message);
    }
}