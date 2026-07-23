"""Generate simple PNG icons for the LeetNotes extension using pure Python."""
import struct
import zlib
import os

def create_png(width, height, r, g, b):
    """Create a simple solid-color PNG."""
    def chunk(chunk_type, data):
        c = chunk_type + data
        return struct.pack('>I', len(data)) + c + struct.pack('>I', zlib.crc32(c) & 0xffffffff)

    header = b'\x89PNG\r\n\x1a\n'
    ihdr = chunk(b'IHDR', struct.pack('>IIBBBBB', width, height, 8, 2, 0, 0, 0))

    raw = b''
    for y in range(height):
        raw += b'\x00'  # filter byte
        for x in range(width):
            raw += struct.pack('BBB', r, g, b)

    idat = chunk(b'IDAT', zlib.compress(raw))
    iend = chunk(b'IEND', b'')

    return header + ihdr + idat + iend

# Generate icons in multiple sizes
sizes = {
    'icon16.png': (16, 16),
    'icon48.png': (48, 48),
    'icon128.png': (128, 128),
}

icons_dir = os.path.join(os.path.dirname(__file__), '..', 'icons')
os.makedirs(icons_dir, exist_ok=True)

# Blue color: #2563eb = (37, 99, 235)
for filename, (w, h) in sizes.items():
    png_data = create_png(w, h, 37, 99, 235)
    filepath = os.path.join(icons_dir, filename)
    with open(filepath, 'wb') as f:
        f.write(png_data)
    print(f"Created {filepath}")