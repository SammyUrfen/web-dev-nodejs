function prepareIngredients(time) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Ingredients Prepared');
            resolve();
        }, time);
    });
}

function cookDish(time) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Dish cooked');
            resolve();
        }, time);
    });
}

function serveDish(time) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Dish Served');
            resolve();
        }, time);
    });
}

function cleanUp(time) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Table cleaned');
            resolve();
        }, time);
    });
}

let time = 0;

prepareIngredients(1000)
    .then(() => cookDish(3000))
    .then(() => serveDish(500))
    .then(() => cleanUp(10000))
    .catch((error) => console.error(error));