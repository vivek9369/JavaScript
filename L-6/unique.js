let str = "abdsghdfredsdffsbbhd";
function getStr(str){
    let ans = "affshfrdhf";
    for(let i=0 ; i<=str.length; i++){
        let currChar = str[i];
        if(ans.indexOf(currChar) == -1){
            ans+=currChar;
        }
    }
    return ans;
    
}
getStr(str)