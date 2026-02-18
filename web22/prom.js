const openFile = (file) => {
    return new Promise((resolve, reject) => {
        const rng = Math.random();
        if (rng > 0.5) {
            resolve(file);
        }
        else {
            reject('Error: File could not be opened');
        }
    });
}