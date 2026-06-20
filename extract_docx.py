import zipfile
import xml.etree.ElementTree as ET
import sys
import os

def docx_to_text(docx_path):
    try:
        with zipfile.ZipFile(docx_path) as z:
            xml_content = z.read('word/document.xml')
            root = ET.fromstring(xml_content)
            
            # Namespace map
            ns = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
            
            text = []
            for p in root.findall('.//w:p', ns):
                paragraph_text = []
                for r in p.findall('.//w:r', ns):
                    t = r.find('.//w:t', ns)
                    if t is not None and t.text:
                        paragraph_text.append(t.text)
                if paragraph_text:
                    text.append("".join(paragraph_text))
                else:
                    text.append("") # Keep blank lines
            return "\n".join(text)
    except Exception as e:
        return f"Error reading {docx_path}: {str(e)}"

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python extract_docx.py <path_to_docx> <output_txt>")
        sys.exit(1)
    
    path = sys.argv[1]
    out_path = sys.argv[2]
    content = docx_to_text(path)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"Successfully extracted {path} to {out_path}")
