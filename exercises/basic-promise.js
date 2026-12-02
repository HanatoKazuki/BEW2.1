// Exercise 1
function promise1() {
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("done");
    }, 2000);
  });

  promise.then((value) => console.log(value));
}
promise1();
//Exercise 2
function promiseChain() {
  const promiseChain = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(1);
    }, 1000);
  });

  promiseChain
    .then((value) => {
      return value + 2;
    })
    .then((value) => {
      return value * 3;
    })
    .then((totalValue) => {
      console.log(totalValue);
    });
}
promiseChain();
//Exercise 3

function promiseFail() {
  function maybeFail(shouldFail) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (shouldFail !== true) {
          resolve("Succeed");
        } else {
          reject(new Error("Failed"));
        }
      }, 2000);
    });
  }

  maybeFail(true).catch((error) => {
    console.log(error.message);
  });
}

promiseFail();
//Exercise 4

function promiseAsync() {
  async function asyncFunction() {
    let promiseChain2 = new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(1);
      }, 1000);
    });

    let output = await promiseChain2
      .then((value) => {
        return value + 2;
      })
      .then((value) => {
        return value * 3;
      });

    console.log(output);
  }

  asyncFunction();
}
promiseAsync();

//Exercise 5
function fetchA() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("A");
    }, 1000);
  });
}
function fetchB() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("B");
    }, 2000);
  });
}
function fetchC() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("C");
    }, 3000);
  });
}
async function runSequential() {
  const a = await fetchA();
  const b = await fetchB();
  const c = await fetchC();
  return a + b + c;
}
runSequential().then((output) => console.log(output));
