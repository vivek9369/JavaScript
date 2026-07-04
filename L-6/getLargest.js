let arr = [2, 5, 6, 8, 12, 9, 4];
let num = 5;

function getLargest(arr , num){
    for(let i=0; i<=arr.length; i++){
        if(arr[i] > num){
            console.log(arr[i]);
        }
    }
}
getLargest(arr ,num);