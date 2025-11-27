function solve(sentence){
    let hashWords = sentence.split(' ').filter(w => w.startsWith('#'))

    for(let hashWord of hashWords){
        let word = hashWord.substring(1);

        let pattern = /^[A-Za-z]+$/;

        if(pattern.test(word)){
            console.log(word);
            
        }
    }
}
solve('The symbol # is known #variously in English-speaking #regions as the #number sign')