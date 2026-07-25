// Why we use functoin?

// function use to reuseble code with a specific responsiblity

// example : we want a piece of code that performs calculation within array

function do_something() {
    console.log("Hello world")
    console.log("你好吗？")
}



// To use functon, we need to use funcation, mean call function to return value;
// we have 4type of function
// 1: function : no parameter 
// 2: function : with parameter
// 3:no parament no return
// 4:have parament with return

function do_something_with_parameter(x) {
    console.log("Hello world",x)
    console.log("你好吗？",x)
    return `Hello world -> ${x}`
}

function do_something_without_parameter() {
    console.log("Hello world")
    console.log("你好吗？")
}

// const a = do_something_with_parameter(false)
// console.log(a)

// do_something_without_parameter()

// do_something()

// arrow function

const multiple = (a, b) => {
    console.log("Total : ",a * b)
}

multiple(2 , 5)