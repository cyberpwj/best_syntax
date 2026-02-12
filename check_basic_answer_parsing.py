import re

TXT_PATH = r'd:\Antigravity\TranslationTest\어법끝 Start - 해석 paraphrasing\DB\천일문기본 정답.txt'

def check_parsing():
    with open(TXT_PATH, 'r', encoding='utf-8') as f:
        content = f.read()
        
    # Pattern to find "Number. "
    # We look for digits followed by dot and space.
    # To avoid matching dates (2025.) or values, we can verify sequence.
    
    matches = []
    # Find all candidates
    candidates = list(re.finditer(r'(?:^|\n|\s)(\d+)\.\s+', content))
    
    print(f"Candidates found: {len(candidates)}")
    
    # Filter for sequence 1, 2, 3 ... 1001
    # Allow some duplicates or noise, but main backbone must be 1..1001
    
    valid_sentences = {}
    
    # Track indices
    # We need to extract text between match[i] and match[i+1]
    
    # But first, let's identify the correct matches that form the sequence
    last_num = 0
    refined_matches = []
    
    for m in candidates:
        num = int(m.group(1))
        # If we see 1 after 0, good.
        # If we see 100 after 99, good.
        # If we see 72 after ? (Previous might be line number or noise)
        
        # Actually, let's just create a map of num -> start_index
        # If duplicates, usually the last one or first one?
        # In this file, duplicate numbers might appear in Unit headers "Unit 01 ~ 07"? No.
        # "1~5형식" -> Not "1. "
        
        # Checking gap
        if num == last_num + 1:
            refined_matches.append((num, m.end()))
            last_num = num
        elif num > last_num + 1:
            # Maybe we missed some numbers (e.g. 1..3 missing?)
            # Or maybe this candidate is noise, or we jumped?
            # User said 1001 sentences.
            # Start of file had "4. Failure..."
            if last_num == 0 and num == 4:
                 # Accept jump at start
                 refined_matches.append((num, m.end()))
                 last_num = num
            else:
                # Gap?
                # print(f"Gap: {last_num} -> {num}")
                # Maybe there are intermediate matches we missed?
                # or maybe the regex didn't catch them.
                # Let's assume valid for now if reasonable gap?
                # No, strict sequence is better.
                # But let's accept it and check count later.
                refined_matches.append((num, m.end()))
                last_num = num
                pass
        else:
            # num <= last_num. Duplicate or noise.
            # If num == last_num, ignore.
            pass
            
    print(f"Refined matches: {len(refined_matches)}")
    print(f"Last Number: {last_num}")
    
    # Extract Texts
    # Text for num N matches from refined_matches[N].end to refined_matches[N+1].start
    
    count = 0
    for i in range(len(refined_matches)):
        num, start_idx = refined_matches[i]
        
        if i + 1 < len(refined_matches):
            next_num, end_idx_raw = refined_matches[i+1]
            # We need the START of the next match object context
            # Re-find the match location in content based on end_idx of previous scan?
            # Actually, `candidates` has the match objects.
            # This is getting complicated.
            pass
            
    # Simpler approach: Split by regex
    tokens = re.split(r'(?:^|\s)(\d+)\.\s+', content)
    # tokens[0] is preamble
    # tokens[1] is num, tokens[2] is text
    # tokens[3] is num, tokens[4] is text...
    
    print(f"Split tokens: {len(tokens)}")
    
    parsed = {}
    
    for i in range(1, len(tokens), 2):
        num_str = tokens[i]
        text_block = tokens[i+1]
        try:
            num = int(num_str)
            parsed[num] = text_block.strip()
        except: pass
        
    print(f"Parsed entries: {len(parsed)}")
    sorted_keys = sorted(parsed.keys())
    if sorted_keys:
        print(f"Range: {sorted_keys[0]} to {sorted_keys[-1]}")
        
    # Check sample 72
    if 72 in parsed:
        print(f"Sample 72: {parsed[72][:50]}...")
        
    if 1001 in parsed:
        print(f"Sample 1001: {parsed[1001][:50]}...")
        
    # Check 1, 2, 3
    missing = [k for k in range(1, 1002) if k not in parsed]
    print(f"Missing count: {len(missing)}")
    if len(missing) < 20:
        print(f"Missing: {missing}")
        
if __name__ == "__main__":
    check_parsing()
