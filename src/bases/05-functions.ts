function greet (name: string): string {
    return `Hola ${name}`
}

const greetArrow = (name: string): string =>  `Hola ${name}`;



const message = greet('Goku');
// const message2 = greetArrow('Vegeta');

console.log(message);

interface User { 

    uid: string,
    username: string
}


function getUser(): User {
    return{
        uid: 'ABC-123',
        username: 'Kultera'
    };
}


const getUserArrow = ():User => ({
     
        uid:'Franco',
        username:'Kultera'
   
})

const user = getUser()

const user2 = getUserArrow();


console.log(user);

console.log(user2);

const myNumbers: number[] = [1,2,3,4,5];

myNumbers.forEach((value) => {
    console.log({value})
})


myNumbers.forEach((value, index, arr) => {
    console.log(value, index,arr)
});