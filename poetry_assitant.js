// Read user input in terminal
// Reference: https://nodejs.org/en/learn/command-line/accept-input-from-the-command-line-in-nodejs
const readline = require('node:readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

// Get user input and print out the results.
rl.question(`enter your word: `, userInput => {
    // Print output from suffixMatcher function
    console.log("From Suffix Matcher Algorithm: ");
    if (suffixMatcher(userInput) != false) {
        console.log(suffixMatcher(userInput));
    } else {
        // error message
        console.log("There is no word rhymes with " + userInput + " from Suffix Matching algorithm.");
    }
    
    // Print output from phoneticsMatcher function
    console.log("From Phonetics Matcher Algorithm: ");
    if (phoneticsMatcher(userInput) != false) {
        console.log(phoneticsMatcher(userInput));
    } else {
        // error message
        console.log("There is no word rhymes with " + userInput + " from Phonetics Matching algorithm.");
    }

    // Print output from both algorithms only if both algorithm return their output.
    if (suffixMatcher(userInput) != false && phoneticsMatcher(userInput) != false) {
        console.log("From Both Algorithms: ");
        console.log(merge(suffixMatcher(userInput), phoneticsMatcher(userInput)));
    }
    rl.close();
});

// Methods to create Stack data structure.
// Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Method_definitions
// Reference: https://medium.com/geekculture/creating-a-stack-in-javascript-6031ee8ef9a8
function createStack() {
    var items = [];
    return {
        isEmpty() {
            return items.length === 0;
        },

        push(element) {
            items.push(element);
        },

        pop() {
            if (this.isEmpty()) {
                return "Cannot POP, since Stack is empty";
            }
            // Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/pop
            return items.pop();
        },
        
        top() {
            if (this.isEmpty()) {
                return "Cannot access element on the TOP, since Stack is empty";
            }
            return items[items.length - 1];
        },
    };
}

// Methods to create Queue data structure.
// Reference: https://www.codecademy.com/article/creating-queues-using-javascript
function createQueue() {
    var items = [];
    return {
        isEmpty() {
            return items.length === 0;
        },

        enqueue(element) {
            items.push(element);
        },

        dequeue() {
            if (this.isEmpty()) {
                return "Cannot DEQUEUE, since Queue is empty";
            }

            // Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/shift
            return items.shift();
        },
        
        head() {
            if (this.isEmpty()) {
                return "Cannot access element at the HEAD, since Queue is empty";
            }
            return items[0];
        },

        tail() {
            if (this.isEmpty()) {
                return "Cannot access element at the TAIL, since Queue is empty";
            }
            return items[items.length - 1];
        },
    };
}

// Node.js file system module to work with files locally
// Reference: https://www.w3schools.com/nodejs/nodejs_filesystem.asp
const fs = require('fs');

// Function to tokenise each word in the file into an array
// Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split
function fileWordTokeniser(filePath) {
    // Read the content of the file
    // Reference: https://www.geeksforgeeks.org/node-js-fs-readfilesync-method/
    const content = fs.readFileSync(filePath, { encoding: 'utf8', flag: 'r' });
    
    // Split content into an array of words
    // Reference: https://www.geeksforgeeks.org/javascript-regexpregular-expression/
    var tokenisedWordArray = content.split(/\s+/);
    
    return tokenisedWordArray;
}

// Function to tokenise each character of the words in the file.
function fileCharTokeniser(filePath) {
    // Get the Tokenised word array from fileWordTokeniser function
    var content = fileWordTokeniser(filePath);
    var tokenisedFileCharArray =[];
    // Process each word into an array of characters
    for (var i = 0; i < content.length; i++) {
        tokenisedFileCharArray.push(content[i].split(''));
    }
    return tokenisedFileCharArray;
}

// Function to make words in CMU dictionary to an array.
function cmuWordTokeniser(filePath) {
    // Read the content of the file
    // Reference: https://www.geeksforgeeks.org/node-js-fs-readfilesync-method/
    const content = fs.readFileSync(filePath, { encoding: 'utf8', flag: 'r' });
    
    // Split each line into an array.
    // Reference: https://www.geeksforgeeks.org/javascript-regexpregular-expression/
    var lines = content.split('\n');

    // Find the start line
    var start = false;
    var dictionaryLines = [];
    
    // Skip the dictionary introduction to the first word.
    // Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/startsWith
    for (var i = 0; i < lines.length; i++) {
        var line = lines[i];
        if (start) {
            dictionaryLines.push(line);
        } else if (line.startsWith('?QUESTION-MARK  K W EH1 S CH AH0 N M AA1 R K')) {
            start = true;
        }
    }
    
    // Create dynamic array for output.
    var cmuWordsArray = [];

    for (var i = 0; i < dictionaryLines.length; i++) {
        // Transform words in one line into an array of lowercase, without parenthesis, and without numbers.
        var cmuWord = dictionaryLines[i].toLowerCase().replace(/[\d()]/g, '').split(' ')[0];
        cmuWordsArray.push(cmuWord);
    }
    return cmuWordsArray;
}

// Function to make phonetics transcription in CMU dictionary to a 2D array.
function cmuPhoneticsTokeniser(filePath) {
    // Read the content of the file
    // Reference: https://www.geeksforgeeks.org/node-js-fs-readfilesync-method/
    const content = fs.readFileSync(filePath, { encoding: 'utf8', flag: 'r' });
    
    // Split each line into an array.
    // Reference: https://www.geeksforgeeks.org/javascript-regexpregular-expression/
    var lines = content.split('\n');

    // Find the start line
    var start = false;
    var dictionaryLines = [];
    
    // Skip the dictionary introduction to the first word.
    // Reference: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/startsWith
    for (var i = 0; i < lines.length; i++) {
        var line = lines[i];
        if (start) {
            dictionaryLines.push(line);
        } else if (line.startsWith('?QUESTION-MARK  K W EH1 S CH AH0 N M AA1 R K')) {
            start = true;
        }
    }
    
    // Create dynamic array for output.
    var cmuPhoneticsArray = [];

    for (var i = 0; i < dictionaryLines.length; i++) {
        // Transform words in one line into an array of lowercase, without parenthesis, without numbers, and starting from index 2.
        var cmuPhonetics = dictionaryLines[i];
        cmuPhoneticsArray.push(cmuPhonetics.toLowerCase().replace(/[\d()]/g, '').split(' ').slice(2));
    }
    return cmuPhoneticsArray;
}

// Function to tokenise word into character array
function charTokeniser(anyWord) {
    // Get the Tokenised word array from fileWordTokeniser function
    var tokenisedCharArray =[];
    // Process each word into an array of characters
    tokenisedCharArray = anyWord.split('');
    
    return tokenisedCharArray;
}

// Function to transform array into stack data structure.
// Since after tokenisation, wordInput is an array.
function arrayToStack(array) {
    var newStack = createStack();

    for (var i = 0; i < array.length; i++) {
        newStack.push(array[i]);
    };
    
    return newStack;
}

// Function to determines if the any element of the array contains a particular word or not.
function wordIncludes(array, wordToFind) {
    for (var i = 0; i < array.length; i++) {
        if (array[i] == wordToFind) {
            return true;
        }
    }

    return false;
}

// Function to find the word suffix in a stack.
function getSuffix(wordStack) {
    var vowel = ['a', 'e', 'i', 'o', 'u'];
    var wordSuffixQueue = createQueue();
    var suffixFinished = false; // Variable to update while loops condition.

    // When word ends with vowel
    if (wordIncludes(vowel, wordStack.top()) == true) {
        while (wordStack.isEmpty() == false && suffixFinished == false) {
            // Enqueue all the occurences of vowel.
            if (wordIncludes(vowel, wordStack.top()) == true) {
                wordSuffixQueue.enqueue(wordStack.top());
                wordStack.pop();
            } else if (wordIncludes(vowel, wordStack.top()) == false) { 
                // Enqueue all the occurences of vowel after the enqueued vowel.
                wordSuffixQueue.enqueue(wordStack.top());
                wordStack.pop();
                // if no more consonant then stop
                if (wordIncludes(vowel, wordStack.top()) == true) {
                    suffixFinished = true;
                }
            }
        }
    }

    // When word ends with consonant
    if (wordIncludes(vowel, wordStack.top()) == false) {
        while (wordStack.isEmpty() == false && suffixFinished == false) {
            // Enqueue all the occurences of consonant.
            if (wordIncludes(vowel, wordStack.top()) == false) {
                wordSuffixQueue.enqueue(wordStack.top());
                wordStack.pop();
            } else if (wordIncludes(vowel, wordStack.top()) == true) { 
                // Enqueue all the occurences of vowel after the enqueued consonant.
                wordSuffixQueue.enqueue(wordStack.top());
                wordStack.pop();
                // if no more vowel then stop
                if (wordIncludes(vowel, wordStack.top()) == false) {
                    suffixFinished = true;
                }
            }
        }
    }
    return wordSuffixQueue;
}

// Function to implement Suffix Matching algorithm.
function suffixMatcher(userInput) {
    // wordlist path
    var filePath = './wordlist.txt';

    // Output dynamic array
    var suffixMatcherOutput = [];
    var outputIndex = 0;
    
    // Get the file tokenised in words and characters array.
    var tokenisedFileCharArray = fileCharTokeniser(filePath);
    var tokenisedFileWordArray = fileWordTokeniser(filePath);

    var tokenisedUserInputChar = charTokeniser(userInput);
    
    // Traverse all the words from wordlist.txt
    for (var i = 0; i < tokenisedFileCharArray.length; i++) {
        var userInputStack = arrayToStack(tokenisedUserInputChar);
        var suffix = getSuffix(userInputStack);

        for (var j = 0; j < tokenisedFileCharArray[i].length; j++) {
            // Will continue dequeue and pop until suffix is empty.
            if (tokenisedFileCharArray[i][tokenisedFileCharArray[i].length - 1 - j] == suffix.head()) {
                // Update while loop condition.
                userInputStack.pop();
                suffix.dequeue();
            } else {
                break;
            }
        }
        
        // Push to the final output after suffix is empty.
        if (suffix.isEmpty() == true) {
            // Don't push it the word is the same as the user input.
            if (tokenisedFileWordArray[i] != userInput) {
                // Insert the word into the dynamic array
                suffixMatcherOutput[outputIndex] = tokenisedFileWordArray[i];
                
                // Update the index of the dynamic array
                outputIndex++;
            } 
        } 
    }

    // if the dynamic array is not empty
    if (suffixMatcherOutput.length > 0) {
        // output the dynamic array
        return suffixMatcherOutput;
    } else { // return false if there is no output
        return false;
    }
}

// function to implement Phonetics Matching algorithm.
function phoneticsMatcher(userInput) {
    // CMU dictionary path
    var filePath = './cmudict-0.7b.txt';

    // Output dynamic array
    var phoneticsMatcherOutput = [];
    var outputIndex = 0;
    
    // Get the Tokenised word array
    var tokenisedDictWordArray = cmuWordTokeniser(filePath); 
    var tokenisedDictPhoneticsArray = cmuPhoneticsTokeniser(filePath); 
    
    // Using Linear Search to find the index where the userInput is.
    for (var i = 0; i < tokenisedDictWordArray.length; i++) {
        // Check for every word and compare the word with user input.
        if (userInput == tokenisedDictWordArray[i]) {
            // Update the index where the userInput is.
            var indexWithUserInput = i;
            break;
        } else if (i == tokenisedDictWordArray.length - 1) { 
            // Error message
            return false;
        }
    }

    // Using Linear Search to find the word that rhymes with the user input.
    for (var i = 0; i < tokenisedDictPhoneticsArray.length; i++) {
        // Make a stack of user input phonetics.
        var userInputPhoneticsStack = arrayToStack(tokenisedDictPhoneticsArray[indexWithUserInput]);

        // Variable to keep track of number letters from behind every word.
        var rhymeChecker = 0;

        // Check last 3 phonetics from behind.
        var numPhoneticsFromBehind = 3
        for (var j = 0; j < numPhoneticsFromBehind; j++) {
            // Ensure the stack is not empty and the letters match
            if (userInputPhoneticsStack.top() == tokenisedDictPhoneticsArray[i][tokenisedDictPhoneticsArray[i].length - 1 - rhymeChecker]) {
                userInputPhoneticsStack.pop()
                rhymeChecker++;
            } else {
                rhymeChecker = 0;
                break;
            }
        }
        
        // Check if the last 3 character is all checked and the word is not the same as the user input.
        if (rhymeChecker == numPhoneticsFromBehind && tokenisedDictWordArray[i] != userInput) {
            // Ensure no duplicates
            if (wordIncludes(phoneticsMatcherOutput, tokenisedDictWordArray[i]) == false) {
                // Insert the word into the end of the dynamic array.
                phoneticsMatcherOutput[outputIndex] = tokenisedDictWordArray[i];
                // Update the index where the userInput is.
                outputIndex++;
            }
        }
    }
    
    // Print output
    if (phoneticsMatcherOutput.length > 0) {
        return phoneticsMatcherOutput;
    } else { 
        // return false if there is no output.
        return false;
    }
}

// Function to merge two sorted arrays into one sorted array.
function merge(array1, array2) {
    // Dynamic array to store the output.
    var mergedArray = [];
    var outputIndex = 0 // the index of the dynamic array to be inserted
    
    var i = 0; // array1 index
    var j = 0; // array2 index

    // Compare each element from array1 and array2 and push the smaller element into the mergedArray.
    while (i < array1.length && j < array2.length) {
        // If the element from array1 is smaller than the element from array2,
        if (array1[i] < array2[j]) {
            mergedArray[outputIndex] = array1[i];
            i++;
        } else {
            // If the element from array2 is smaller than or equal to the element from array1.
            mergedArray[outputIndex] = array2[j];
            j++;
        }
        outputIndex++;
    }
    
    // Push any remaining elements from array1.
    while (i < array1.length) {
        mergedArray[outputIndex] = array1[i];
        i++;
        outputIndex++;
    }
    
    // Push any remaining elements from array2.
    while (j < array2.length) {
        mergedArray[outputIndex] = array2[j];
        j++;
        outputIndex++;
    }

    // Return output.
    return mergedArray;
}