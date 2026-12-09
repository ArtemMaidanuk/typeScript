interface IUser  {
    id: number;
    name: string;
    username: string;
    email: string;
}
interface IPost {
    id: number;
    title: string;
    body: string;
}
async function fetchData<T>(url:string):Promise<T> {
    const response:Response =await fetch(url)
    const data:T = await response.json()
    return data
}
fetchData<IUser[]>('https://jsonplaceholder.typicode.com/users')
.then(user =>{
    user.forEach(user => {
        let userDiv:HTMLCollectionOf<Element> = document.getElementsByClassName('user')
        userDiv[0].innerHTML += `<div>${user.id} - ${user.name}  - ${user.username} - ${user.email}</div>`
    });
})
fetchData<IPost[]>('https://jsonplaceholder.typicode.com/posts')
.then(posts =>{
   posts.forEach(post => {
       console.log(post.id, post.title, post.body);
   })
})