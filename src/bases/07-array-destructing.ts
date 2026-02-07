const characterNames = ['Goku', 'Vegeta', 'Trunks'];



// const [, ,p3 ] = characterNames;

// console.log({p3});


// const returnsArrays = () => {
//     return [123, 'ABC'] as const;
// }


// const [numbers, letters] = returnsArrays();

console.log()

// Tarea

const useState = (nameInput: string) => {

    const setName  = (set: string) => {
        return console.log({set})
    }
    return [nameInput, setName] as const

}



const [name, setName] = useState('Goku');
console.log(name);       // Goku

setName('Vegeta');


