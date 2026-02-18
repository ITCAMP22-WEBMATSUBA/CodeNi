const setup = async () => {
    try {
        const file1 = await openFile('file1.txt');
        console.log(file1);
    } catch (error) {
        console.error(error);
    }
};

setup();