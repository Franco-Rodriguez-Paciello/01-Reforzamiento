interface Person { 
       firstName: string;
    lastName: string;
    age: number;
    address: Address; 
}

interface Address {
        postalCode: string;
        city: string;    
}

const ironman: Person = {
    firstName: 'Tony',
    lastName: 'Soprano',
    age: 27,
    address: { 
        postalCode:'ABC',
        city: 'New York'
    }
}

const spiderman: Person = {
    firstName: "",
    lastName: "",
    age: 0,
    address: {
        postalCode: "",
        city: ""
    }
}

// const spiderman = { ...ironman }
// const spiderman = structuredClone(ironman);

//     ironman.age = 21;
//     ironman.firstName = 'Franco';

console.log(ironman, spiderman)
