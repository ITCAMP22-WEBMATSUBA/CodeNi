openFile('file1')
    .then((file) => {
        console.log(file)
    })
    .catch((error) => {
        console.log(error)
    });