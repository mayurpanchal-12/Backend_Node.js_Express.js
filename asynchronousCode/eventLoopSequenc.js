console.log("1. SCRIPT START (macrotask)");

Promise.resolve().then(() => {
  console.log("2. MICROTASK (promise)");
});

process.nextTick(() => {
  console.log("3. MICROTASK (nextTick)");
});

// Timers
setTimeout(() => {
  console.log("4. TIMERS stage");
}, 0);

// Pending Callbacks stage
fs.readFile("abc.txt", () => {
  console.log("5. PENDING CALLBACKS (I/O callback)");
});

// Poll stage
setTimeout(() => {
  console.log("6. POLL stage");
}, 0);

// Check stage
setImmediate(() => {
  console.log("7. CHECK stage (setImmediate)");
});

// Close stage
const stream = fs.createReadStream("abc.txt");
stream.on("close", () => {
  console.log("8. CLOSE CALLBACKS stage");
});
stream.close();

console.log("9. SCRIPT END (macrotask)");


/* 
  output will be as -
  1. SCRIPT START (macrotask)
9. SCRIPT END (macrotask)

2. MICROTASK (promise)
3. MICROTASK (nextTick)

4. TIMERS stage
5. PENDING CALLBACKS (I/O callback)
6. POLL stage
7. CHECK stage (setImmediate)
8. CLOSE CALLBACKS stage
*/