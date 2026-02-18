const openFile = (file, callback) => {
    setTimeout(() => {
        callback(file);
    }, 1000);
};

openFile('file1', (file) => {
    console.log(file1);
});