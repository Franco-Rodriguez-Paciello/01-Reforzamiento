const myPromise = new Promise <number> ( (resolve, reject) => {
    setTimeout(( ) => {
        resolve(100);
    }, 2000);
});


myPromise.then((myMoney) => {
        console.log(`tengo mi dinero ${myMoney}`);
    }).catch( reason => {
        console.warn(reason);
    }).finally(() => {
        console.log(`a seguir con mi vida`)
    })
