const student = {
    name: "VIVEK",
    age: 22,
    eng: 86,
    math:65,
    phy:54,
    getAvg(){
        let avg = (this.phy + this.math + this.eng) / 3;
        console.log(avg);
    }
}