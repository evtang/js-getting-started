// 
// setTimeout(() =>  {
//    const p = document.querySelector('p')
//    p.textContent = "Welcome to JavaScript"
//     }, 3000)

//     setTimeout(() => {
//         const p = document.querySelector('h1')
//         p.textContent = "Eddie"
//     }, 5000)


setInterval(() => {
const now = new Date()

const p = document.querySelector('p')
p.textContent = now.toLocaleDateString()
}, 1000)