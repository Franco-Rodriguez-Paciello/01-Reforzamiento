const person = {

    name:'Tony',
    age: 27,
    key:'Ironman',
}

 const { age, key, name:ironmanName } = person;


 console.log ({ironmanName, age, key})


interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: string;  
}

const userContext = ( {age, name, key, rank}: Hero) => {
    return {
        keyName:key,
        user: {
            name: name,
            age,
        },
        rank,
    }
}


const {rank, keyName, user: {name}} = userContext(person);

// const context = userContext(person);
// const {name} = user

console.log({rank, keyName, name });




