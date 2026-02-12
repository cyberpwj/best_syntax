import re
import json

def parse_file_with_vocab(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        lines = f.readlines()

    data = {}       # { Unit: { Point: [sentences] } }
    vocab_data = {} # { Unit: [ {word, meaning} ] }
    
    current_unit = None
    current_point = None
    in_vocab_section = False
    
    # Regex
    # Unit header: [Unit 01] ...
    # Point header: Point 01: ...
    # Vocab header: [Unit 01 Vocabulary]
    
    unit_re = re.compile(r'^\[Unit\s+\d+\]')
    point_re = re.compile(r'^Point\s+\d+')
    vocab_re = re.compile(r'\[Unit\s+\d+\s+Vocabulary\]', re.IGNORECASE)
    
    for line in lines:
        line = line.strip()
        if not line:
            continue
            
        # Check Vocab Header first (it might look like a Unit header if not careful, but usually distinct)
        if vocab_re.search(line):
            in_vocab_section = True
            current_point = None
            # Initialize vocab list for this unit if not exists (it should exist from unit header)
            if current_unit and current_unit not in vocab_data:
                vocab_data[current_unit] = []
            continue

        # Check Unit Header
        if unit_re.match(line) and not "Vocabulary" in line:
            current_unit = line 
            data[current_unit] = {}
            if current_unit not in vocab_data:
                vocab_data[current_unit] = []
            current_point = None
            in_vocab_section = False
            continue
            
        # Check Point Header
        if point_re.match(line):
            if current_unit:
                current_point = line
                data[current_unit][current_point] = []
            in_vocab_section = False
            continue
            
        # Content Processing
        if current_unit:
            if in_vocab_section:
                # Vocab processing
                # Format: word meaning, word meaning
                items = [x.strip() for x in line.split(',')]
                for item in items:
                    if not item: continue
                    # Split English and Korean
                    # Find first Korean char
                    kor_match = re.search(r'[가-힣]', item)
                    if kor_match:
                        idx = kor_match.start()
                        w = item[:idx].strip()
                        m = item[idx:].strip()
                        vocab_data[current_unit].append({'word': w, 'meaning': m})
                    else:
                        # Fallback if no Korean (unlikely based on file)
                        vocab_data[current_unit].append({'word': item, 'meaning': ''})
            
            elif current_point:
                # Sentence processing
                data[current_unit][current_point].append(line)

    return data, vocab_data

def main():
    base_dir = "d:/Antigravity/TranslationTest/어법끝 Start - 해석 paraphrasing/"
    file_target = base_dir + "변형문장.txt"
    
    exam, vocab = parse_file_with_vocab(file_target)
    
    output = {
        "exam": exam,
        "vocab": vocab
    }
    print(json.dumps(output, ensure_ascii=False, indent=2))

if __name__ == "__main__":
    main()
