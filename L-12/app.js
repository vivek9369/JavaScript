async function greet () {
    return "YOO this is vivek";
}
greet()
.then((result) => {
    console.log("promise was resloved");
    console.log("result was :", result)
}).catch((err) => {
console.log("promise was rejected with error", err)
});


let demo = async () => {
    return 5;
}