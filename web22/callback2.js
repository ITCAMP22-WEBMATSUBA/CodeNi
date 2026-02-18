const openFile = (filePath) => {
    const waitTime = Math.floor(Math.random() * 1000);
    setTimeout(() => {
        console.log(`Opening file ${filePath}`);
    }, waitTime);
};

openFile('file1');
openFile('file2');
openFile('file3');