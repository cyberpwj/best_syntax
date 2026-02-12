import os

def debug_files():
    # Helper to find file
    def find_file(keyword):
        for f in os.listdir('DB'):
            if keyword in f.lower(): return os.path.join('DB', f)
        for f in os.listdir('DB'):
            try:
                with open(os.path.join('DB', f), 'r', encoding='utf-8', errors='ignore') as file:
                    if keyword in file.read(200): return os.path.join('DB', f)
            except: pass
        return None

    # Start
    start_path = find_file('start')
    if start_path:
        print(f"--- {start_path} Header ---")
        with open(start_path, 'r', encoding='utf-8') as f:
            for i in range(20):
                print(f.readline().strip())
    
    # Basic
    basic_path = find_file('기본') or find_file('basic')
    if basic_path:
        print(f"\n--- {basic_path} Header ---")
        with open(basic_path, 'r', encoding='utf-8') as f:
            for i in range(20):
                print(f.readline().strip())

debug_files()
