function solve(word, sentence){
    sentence = sentence.toLowerCase();
    word = word.toLowerCase();

    if(sentence.includes(word)){
        console.log(word);
        
    }else{
        console.log(`${word} not found!`);
        
    }
}solve('javascript',
'JavaScript is the best programming language'
)