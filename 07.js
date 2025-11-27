function solve(str){
    let mdIdx = str.length / 2;

    let left = str
        .substring(0, mdIdx)
        .split('')
        .reverse()
        .join('')

    let rigth = str
        .substring(mdIdx)
        .split('')
        .reverse()
        .join('')

        console.log(left);
        console.log(rigth);
        
}