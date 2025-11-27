const fs = require("fs");
const crypto = require("crypto");

const start = Date.now();

process.env.UV_THREADPOOL_SIZE = 10; // manipulate the thread pool size

setTimeout(function () {
  console.log("hlo from timer 1");
}, 0);

setImmediate(() => {
  console.log("hlo from immediate 1");
});

fs.readFile("sample.txt", "utf-8", () => {
  console.log("IO Polling Finish");

  setTimeout(() => {
    console.log("hlo from timer 2");
  }, 0);

  setTimeout(() => {
    console.log("hlo from timer 3");
  }, 5000);

  setImmediate(() => {
    console.log("hlo from immediate 2");
  });

  // CPU Intensive Task
  crypto.pbkdf2("password1", "salt", 100000, 512, "sha512", () => {
    console.log(`${Date.now() - start}ms`, "Password 1 done");
  });

  crypto.pbkdf2("password2", "salt", 100000, 512, "sha512", () => {
    console.log(`${Date.now() - start}ms`, "Password 2 done");
  });

  crypto.pbkdf2("password3", "salt", 100000, 512, "sha512", () => {
    console.log(`${Date.now() - start}ms`, "Password 3 done");
  });

  crypto.pbkdf2("password4", "salt", 100000, 512, "sha512", () => {
    console.log(`${Date.now() - start}ms`, "Password 4 done");
  });

  crypto.pbkdf2("password5", "salt", 100000, 512, "sha512", () => {
    console.log(`${Date.now() - start}ms`, "Password 5 done");
  });

  crypto.pbkdf2("password6", "salt", 100000, 512, "sha512", () => {
    console.log(`${Date.now() - start}ms`, "Password 6 done");
  });
});

console.log("hlo from top level code");

// how nodejs works
// node index.js file

// MAIN THREAD
// - intialize the project
// - run the top level code (like console.log)
// - require module (like fs)
// - event callbacks register

// - Start event loop
// it offload the cpu intensive tasks to thread pool

// THREAD POOL (for CPU intensive tasks)
// like fs, crypto, compression
// by default there are 4 threads in thread pool (that means 4 tasks can be offloaded at a time, and the 5 task has to wait until one of the previous task is finished)

// Event loop
// - expired timer callbacks (setTimeout, setinterval)
// - IO pooling (fs)
// - setImmediate callbacks
// - close callbacks
// - Pending tasks
// No - Exit
// Yes - Re-run
