import sys
sys.stdout.reconfigure(encoding='utf-8')

path = r'd:\Work\พี่หญิง\เว็บ hii gyoza\index.html'
with open(path, encoding='utf-8') as f:
    c = f.read()

# 1. Fix Google Maps src
old_src = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d242.5!2d100.4994203!3d13.7390877'
new_src = 'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3777.1133324352495!2d98.954442!3d18.793102!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30da3b004d5e7239%3A0x441d4d112b106bd!2sHii%20Gyoza!5e0!3m2!1sth!2sth!4v1774771363154!5m2!1sth!2sth'
if old_src in c:
    # Replace the entire old src with new one
    import re
    c = re.sub(r'https://www\.google\.com/maps/embed\?pb=[^"]+', new_src, c, count=1)
    print('Map URL updated OK')
else:
    idx = c.find('maps/embed')
    print('Map URL not found, snippet:', repr(c[idx:idx+120]) if idx >= 0 else 'NOT FOUND')

# 2. Remove ribbon from card 1 (Original Gyoza)
# The ribbon is right after data-popup-price="55"> and before menu-card-image
# Find card 1's ribbon
import re
# Pattern: ribbon div that appears inside menu-card-original div block
card1_start = c.find('id="menu-card-original"')
card1_ribbon_search = c.find('<div class="ribbon"', card1_start)
card1_image_search = c.find('menu-card-image', card1_start)

if card1_ribbon_search > 0 and card1_ribbon_search < card1_image_search:
    # Find end of this ribbon line
    ribbon_end = c.find('</div>', card1_ribbon_search) + len('</div>')
    # Remove the ribbon line (including newline)
    ribbon_segment = c[card1_ribbon_search:ribbon_end]
    print('Removing from card 1:', repr(ribbon_segment[:60]))
    c = c[:card1_ribbon_search] + c[ribbon_end:]
    # clean up the extra newline
    c = c.replace('          \n           <div class="menu-card-image">', '          \n           <div class="menu-card-image">')
    print('Ribbon removed from card 1 OK')
else:
    print('Ribbon NOT found in card 1 region')

# 3. Verify ribbon on card 2 (shrimp)
card2_start = c.find('id="menu-card-shrimp"')
card2_ribbon = c.find('<div class="ribbon"', card2_start)
card2_image = c.find('menu-card-image', card2_start)
if card2_ribbon > 0 and card2_ribbon < card2_image:
    print('Ribbon already on card 2 (shrimp) OK')
else:
    print('Ribbon NOT on card 2 shrimp - need to check')

with open(path, 'w', encoding='utf-8') as f:
    f.write(c)
print('File saved!')
