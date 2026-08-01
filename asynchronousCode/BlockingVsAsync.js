const fs = require('fs');

console.log("1. Start of script");  
// Synchronous → runs first, blocks the next line until done.

console.log("2. Reading file synchronously");  
// Synchronous → runs immediately, blocks everything else.

const datasync = fs.readFileSync("file.txt", "utf8");  
// Synchronous → blocks the event loop until the file is fully read.

console.log("3. File read (sync) complete");  
// Runs only after readFileSync finishes.

console.log("4. Reading file asynchronously");  
// Starts async operation → does NOT block the event loop.

fs.readFile("hh.txt", "utf8", (err, dataasync) => {  
  // This callback runs LATER when file reading is finished.
  // Does NOT block synchronous code.
  if (err) throw err;

  console.log("6. Async file read complete");
});

console.log("5. End of script");  
// Runs immediately after line 4 because async read doesn't block.



/* 
  | Feature          | Synchronous (Sync)        | Asynchronous (Async)         |
| ---------------- | ------------------------- | ---------------------------- |
| Execution        | Runs line by line         | Runs in background           |
| Blocking         | **Blocks** next code      | **Does not block** next code |
| Waiting          | Waits until task finishes | Does not wait, continues     |
| Speed            | Slower (for large tasks)  | Faster and efficient         |
| Example          | `fs.readFileSync()`       | `fs.readFile()`              |
| Callback/Promise | Not used                  | Used                         |

*/