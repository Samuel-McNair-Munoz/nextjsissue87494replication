//import {writeFile} from 'fs/promises';

export const serverFunc = async ()=>{
    try {
        const writeFile = require('fs/promises').writeFile;
        await writeFile("test.txt","1");
        console.log('successful write!');
    }
    catch (err) {
        console.log("error writing");
    }

}