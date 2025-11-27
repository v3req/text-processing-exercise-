function solve(words, sentence){
    let wordsArr = words.split(', ');

    let sentenceArr = sentence.split(' ');

    for(let currentWord of sentenceArr){
        for(let replacement of wordsArr){
            if(currentWord.includes('*') && currentWord.length == replacement.length){
                sentence = sentence.replace(currentWord, replacement);
            }
        }
    }
    console.log(sentence);
    
} solve('great, learning',
'softuni is ***** place for ******** new programming languages'
)