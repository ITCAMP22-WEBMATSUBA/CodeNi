const openFile = (filePath) => {
    setTimeout(() => {
        callback(file);
    }, 1000);
};

openFile('file1', (file1) => {
    console.log(file1);
    openFile('file2', (file2) => {
        console.log(file2);
        openFile('file3', (file3) => {
            console.log(file3);
        });
    });
});