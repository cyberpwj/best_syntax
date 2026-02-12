import json

def extract_sentences():
    with open('exam_data.js', 'r', encoding='utf-8') as f:
        content = f.read()
        # Remove "window.EXAM_DATA = " and ";"
        json_str = content.replace("window.EXAM_DATA = ", "").replace(";", "")
        data = json.loads(json_str)
    
    sentences = []
    for unit in data:
        for point in unit['points']:
            for sent in point['sentences']:
                sentences.append(sent)
                
    with open('all_sentences.txt', 'w', encoding='utf-8') as f:
        for sent in sentences:
            f.write(sent + "\n")

if __name__ == "__main__":
    extract_sentences()
