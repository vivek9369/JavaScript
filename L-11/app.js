//function saveDb (data, success, failure) {
   // let internetspeed = Math.floor(Math.random() *10);
    //  if(internetspeed >4){
       //success();
      //}else{
    //    failure();
  //    }
    
//}

//   console.log("succes1:Data was saved")
//   saveDb("hellooooooo yooo", () => {
  //  console.log("success2: data2")
//   }, () =>{
//  console.log("failure2: weak connection")
//   })
//}, () =>{
  // console.log("weak connection ! Data not saved")

//});

                       //PROMISE

function saveDb(data) {
    return new Promise((resolve, reject) => {
        let internetspeed = Math.floor(Math.random() * 10) + 1;

        if (internetspeed > 4) {
            resolve("Data saved");
        } else {
            reject("Weak connection");
        }
    });
}

saveDb("apna college")
    .then(() => {
        console.log("data1 was saved");

        return saveDb("hello world");
    })
    .then(() => {
        console.log("data2 saved");
    })
    .catch(() => {
        console.log("promise was rejected");
    });