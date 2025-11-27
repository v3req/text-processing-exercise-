function solve(string){
    let file = string.split('\\').pop();
    let lastDot = file.lastIndexOf('.');

    let extension = file.slice(lastDot + 1);
    let fileName = file.slice(0, lastDot)

    console.log(`File name: ${fileName}`);
    console.log(`File extension: ${extension}`);
    
    
}solve('C:\\Internal\\training-internal\\Template.pptx'
)