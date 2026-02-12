import os

def identify_files():
    files = os.listdir('DB')
    mapping = {}
    for f in files:
        try:
            with open(os.path.join('DB', f), 'r', encoding='utf-8') as file:
                content = file.read(100)
                if '천일문 핵심' in content:
                    print(f"File '{f}' seems to be 천일문핵심")
                    mapping['essential'] = f
                elif '천일문' in content and 'Basic' in content: # or similar
                     print(f"File '{f}' seems to be 천일문Basic")
                     mapping['basic'] = f
                elif 'Start' in content or '어법끝' in content:
                     print(f"File '{f}' seems to be 어법끝Start")
                     mapping['start'] = f
                else:
                    print(f"File '{f}': {content[:20]}...")
        except Exception as e:
            print(f"Could not read {f}: {e}")

identify_files()
