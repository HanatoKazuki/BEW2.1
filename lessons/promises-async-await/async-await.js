// What is Async/Await?
// Syntactic sugar over Promises -> Basically it makes Promises easier
// No new functionality, just simpler usages.
async function asyncFunction() {
  let promise1 = new Promise((resolve, reject) => {
    setTimeout(() => {
      //   resolve("Promise Resolved");
      resolve("Promise1 Resolved");
    }, 2000);
  });
  let promise2 = new Promise((resolve, reject) => {
    setTimeout(() => {
      //   resolve("Promise Resolved");
      resolve("Promise2 Resolved");
    }, 1000);
  });
  try {
    // The "await" keyword waits for the promise to be resolved
    let result2 = await promise2;
    console.log(result2);
    let result1 = await promise1; // Essentially acts like a .then()
    console.log(result1); // Promise resolved

    let combinedPromise = await Promise.all([promise1, promise2]);
    console.log(combinedPromise);
  } catch (error) {
    console.log("Error: ", error);
  }
}
asyncFunction();
