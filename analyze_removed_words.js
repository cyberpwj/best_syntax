
const fs = require('fs');
const path = require('path');

// Mock data loading
const examDataPath = path.join(__dirname, 'exam_data.js');
let fileContent = fs.readFileSync(examDataPath, 'utf8');
// Remove "window.EXAM_DATA =" part to make it correct JSON or JS object
fileContent = fileContent.replace('window.EXAM_DATA =', 'const EXAM_DATA =');
fileContent += '\nmodule.exports = EXAM_DATA;';

// Write temp module
const tempModulePath = path.join(__dirname, 'temp_exam_data.js');
fs.writeFileSync(tempModulePath, fileContent);

const EXAM_DATA = require('./temp_exam_data');

// Simple words list (copied from app.js)
const SIMPLE_WORDS = new Set([
    // Pronouns, Determiners & Interrogatives
    'i', 'my', 'me', 'mine', 'we', 'our', 'us', 'ours', 'you', 'your', 'yours',
    'he', 'his', 'him', 'she', 'her', 'hers', 'it', 'its', 'they', 'their', 'them', 'theirs',
    'this', 'that', 'these', 'those', 'all', 'both', 'each', 'every', 'some', 'any', 'no', 'none',
    'what', 'where', 'when', 'why', 'how', 'who', 'whom', 'whose', 'which',

    // Modal Verbs & Auxiliaries
    'am', 'is', 'are', 'was', 'were', 'be', 'being', 'been',
    'do', 'does', 'did', 'done', 'doing',
    'have', 'has', 'had', 'having',
    'can', 'could', 'will', 'would', 'shall', 'should', 'may', 'might', 'must', 'can\'t', 'won\'t',

    // Prepositions & Positions
    'in', 'on', 'at', 'to', 'for', 'from', 'with', 'by', 'of', 'as', 'into', 'onto', 'about', 'above', 'below', 'under', 'over',
    'out', 'up', 'down', 'off', 'top', 'bottom', 'front', 'back', 'right', 'left', 'near', 'far', 'behind', 'next', 'beside',

    // Articles & Conjunctions
    'a', 'an', 'the', 'and', 'but', 'or', 'so', 'because', 'if', 'when',

    // Basic Verbs
    'go', 'goes', 'went', 'gone', 'going', 'see', 'sees', 'saw', 'seen', 'seeing',
    'come', 'comes', 'came', 'coming', 'take', 'takes', 'took', 'taken', 'taking', 'make', 'makes', 'made', 'making',
    'get', 'gets', 'got', 'getting', 'use', 'uses', 'used', 'using', 'tell', 'tells', 'told', 'telling',
    'show', 'shows', 'showed', 'showing', 'say', 'says', 'said', 'saying', 'want', 'wants', 'wanted',
    'know', 'knows', 'knew', 'knowing', 'think', 'thinks', 'thought', 'thinking', 'love', 'loves', 'loved',
    'save', 'saves', 'saved', 'open', 'opens', 'opened', 'stop', 'stops', 'stopped', 'help', 'helps', 'helped',
    'look', 'hear', 'eat', 'drink', 'sleep', 'run', 'walk', 'wait', 'laugh', 'smile', 'play', 'work', 'start',
    'read', 'reads', 'become', 'becomes', 'dry', 'dries', 'dried', 'live', 'lives', 'lived',

    // Basic Adjectives
    'good', 'bad', 'happy', 'sad', 'big', 'small', 'old', 'new', 'fast', 'slow', 'hot', 'cold', 'long', 'short',
    'tall', 'high', 'low', 'lower', 'easy', 'hard', 'simple', 'clean', 'dirty', 'true', 'false', 'rich', 'poor',
    'deep', 'large', 'wild', 'strong', 'green', 'red', 'blue', 'white', 'black', 'yellow', 'sorry', 'half',
    'real', 'rule', 'many', 'much', 'few', 'little', 'famous', 'well',

    // Basic Nouns
    'tom', 'toms', 'boy', 'girl', 'kid', 'kids', 'student', 'students', 'teacher', 'teachers', 'school', 'book', 'books',
    'home', 'house', 'room', 'rooms', 'city', 'cities', 'mountain', 'world', 'time', 'day', 'night', 'year', 'years',
    'today', 'yesterday', 'tomorrow', 'face', 'eyes', 'body', 'hand', 'foot', 'head', 'people', 'child', 'children',
    'father', 'mother', 'dad', 'mom', 'son', 'daughter', 'brother', 'sister', 'friend', 'doctor', 'truth', 'dream',
    'war', 'jungle', 'tiger', 'dog', 'cat', 'bird', 'fish', 'tree', 'flower', 'sky', 'sun', 'moon', 'star',
    'rain', 'snow', 'water', 'fire', 'food', 'foods', 'fruit', 'bread', 'milk', 'egg', 'meat', 'car', 'way', 'part', 'thing',
    'name', 'level', 'mg', 'tea', 'ball', 'puppy', 'air', 'space', 'story', 'park', 'art', 'life', 'video', 'river',
    'farm', 'family', 'baby', 'eye', 'box', 'man', 'woman',

    // Proper Nouns & Locations
    'nepal', 'everest', 'yosemite', 'seoul', 'korea', 'japan', 'china', 'america', 'africa', 'asia', 'europe', 'london', 'paris', 'hahoe', 'james', 'billy',

    // Basic Adverbs & Others
    'easily', 'very', 'too', 'really', 'again', 'now', 'then', 'soon', 'already', 'always', 'often', 'never', 'only', 'not', 'lot', 'lots',

    // Numbers
    'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'first'
]);

const EXTRA_SIMPLE_WORDS = [
    'class', 'grade', 'test', 'exam', 'question', 'answer', 'score', 'number', 'page',
    'group', 'team', 'member', 'lesson', 'unit', 'point', 'start', 'end', 'middle',
    'morning', 'afternoon', 'evening', 'night', 'week', 'month', 'year', 'date',
    'hour', 'minute', 'second', 'moment', 'past', 'present', 'future',
    'problem', 'solution', 'example', 'sample', 'reason', 'result', 'cause', 'effect',
    'fact', 'idea', 'opinion', 'view', 'mind', 'heart', 'head', 'hand', 'foot',
    'person', 'friend', 'family', 'parent', 'adult', 'kid', 'baby',
    'place', 'area', 'space', 'center', 'side', 'front', 'back', 'top', 'bottom',
    'way', 'path', 'road', 'street',
    'thing', 'object', 'stuff', 'matter',
    'kind', 'type', 'sort', 'part', 'piece', 'bit', 'lot',
    'name', 'word', 'sentence', 'text', 'line', 'list',
    'study', 'learn', 'teach', 'know', 'understand', 'ask', 'answer',
    'try', 'check', 'pick', 'choose', 'select',
    'happen', 'occur', 'exist', 'seem', 'appear',
    'need', 'want', 'hope', 'wish', 'like', 'love', 'hate',
    'feel', 'think', 'believe', 'guess', 'suppose',
    'say', 'tell', 'speak', 'talk', 'hear', 'listen',
    'look', 'watch', 'see', 'show',
    'go', 'come', 'leave', 'stay', 'move', 'stop', 'wait',
    'eat', 'drink', 'sleep', 'wake',
    'buy', 'sell', 'pay', 'cost',
    'win', 'lose', 'miss', 'fail',
    'high', 'low', 'deep', 'shallow', 'wide', 'narrow', 'long', 'short',
    'big', 'small', 'large', 'tiny', 'huge',
    'fast', 'slow', 'quick',
    'hot', 'cold', 'warm', 'cool',
    'new', 'old', 'young',
    'good', 'bad', 'great', 'fine', 'nice', 'poor', 'rich',
    'same', 'different', 'similar',
    'real', 'true', 'false',
    'easy', 'hard', 'difficult', 'simple',
    'sure', 'certain', 'possible', 'likely',
    'important', 'main', 'major', 'minor'
];

EXTRA_SIMPLE_WORDS.forEach(w => SIMPLE_WORDS.add(w));

function isSimpleWord(word) {
    if (!word) return true;
    const cleanWord = word.toLowerCase().trim();
    if (SIMPLE_WORDS.has(cleanWord)) return true;
    if (cleanWord.endsWith("'s") && SIMPLE_WORDS.has(cleanWord.slice(0, -2))) return true;
    if (cleanWord.endsWith("s") && SIMPLE_WORDS.has(cleanWord.slice(0, -1))) return true;
    if (cleanWord.endsWith("es") && SIMPLE_WORDS.has(cleanWord.slice(0, -2))) return true;
    if (cleanWord.endsWith("ies") && SIMPLE_WORDS.has(cleanWord.slice(0, -3) + 'y')) return true;
    return false;
}

const removedMap = new Map();

EXAM_DATA.forEach(unit => {
    unit.points.forEach(point => {
        if (!point.vocab) return;
        point.vocab.forEach(v => {
            if (isSimpleWord(v.word)) {
                const w = v.word.toLowerCase().trim();
                removedMap.set(w, (removedMap.get(w) || 0) + 1);
            }
        });
    });
});

const sorted = Array.from(removedMap.entries()).sort((a, b) => b[1] - a[1]);
console.log(JSON.stringify(sorted.slice(0, 100))); // Top 100 removed words
