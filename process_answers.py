import re
import json

def parse_answers(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        lines = f.readlines()

    answer_data = {}
    current_unit_id = ""
    current_point_id = ""
    
    # Regex patterns
    unit_pattern = re.compile(r'## \[Unit (\d+)\]')
    point_pattern = re.compile(r'### Point (\d+):')
    bullet_pattern = re.compile(r'^\s*\*\s+(.*)')

    for line in lines:
        line = line.strip()
        if not line:
            continue

        # Check Unit
        unit_match = unit_pattern.match(line)
        if unit_match:
            current_unit_id = unit_match.group(1).zfill(2)
            if current_unit_id not in answer_data:
                answer_data[current_unit_id] = {}
            current_point_id = "" # Reset point
            continue

        # Check Point
        point_match = point_pattern.match(line)
        if point_match:
            current_point_id = point_match.group(1).zfill(2)
            if current_unit_id and current_point_id:
                answer_data[current_unit_id][current_point_id] = []
            continue

        # Check Bullet Content
        bullet_match = bullet_pattern.match(line)
        if bullet_match and current_unit_id and current_point_id:
            raw_text = bullet_match.group(1)
            
            # The text has **bold** markers for the answer part.
            # We want to convert **text** to specific HTML or just keep it for client processing.
            # Let's keep the markdown-like ** markers, or process them here.
            # User wants: Underline, Bold, Red.
            # Convert **text** to <span class="q-answer-highlight">text</span>
            
            formatted_text = re.sub(r'\*\*(.*?)\*\*', r'<span class="q-answer-highlight">\1</span>', raw_text)
            
            answer_data[current_unit_id][current_point_id].append(formatted_text)

    return answer_data

def main():
    input_path = "d:/Antigravity/TranslationTest/어법끝 Start - 해석 paraphrasing/정답문장.txt"
    output_path = "d:/Antigravity/TranslationTest/어법끝 Start - 해석 paraphrasing/answer_data.js"
    
    data = parse_answers(input_path)
    
    js_content = "window.ANSWER_DATA = " + json.dumps(data, indent=2, ensure_ascii=False) + ";"
    
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(js_content)
    
    print(f"Successfully created {output_path}")

if __name__ == "__main__":
    main()
