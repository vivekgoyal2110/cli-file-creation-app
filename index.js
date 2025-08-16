import readline from 'readline';
import fs from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const showMenu = () => {
	console.log("\n ----Welcome to the File Management App----");
	console.log("\n 1. Create a File");
	console.log(" 2. Delete a File");
	console.log(" 3. Exit");
	rl.question(" Choose an option : ", handleInput);
}

const handleInput = (option) => {
	if(option === '1'){
		rl.question("Enter the file name to create : ", (filename) => {
			rl.question("Enter the content of file : ", (content) => {
				fs.writeFile(`${filename}.txt`, content, (err) => {
					if(err) console.log("Error creating file : ", err);
					else console.log(`File ${filename}.txt created successfully`);
					showMenu();
				})
			})
		})
	}
	else if(option === '2'){
		rl.question("Enter the filename to delete : ", (filename) => {
			fs.unlink(path.join(__dirname, `${filename}.txt`), (err) => {
				if(err) console.log("Error deleting file : ", err);
				else console.log(`File ${filename}.txt deleted successfully`);
				showMenu();
			})
		})
	}
	else if(option === '3'){
        	console.log("Goodbye!");
        	rl.close();
    	}
    	else{
        	console.log("Invalid option, please try again.");
        	showMenu();
    	}
}

showMenu();