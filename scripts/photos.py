"""실물 사진을 병이 보이게 잘라 photos/에 넣고 출처를 data/photos.json에 적는다: python scripts/photos.py <원본 폴더>
쓸 수 있는 사진만 넣는다: 퍼블릭 도메인, CC0, CC BY, CC BY-SA. 원본 쪽에서 라이선스를 눈으로 확인하고, 이름이 같은 향수인지 병의 글자로 확인한 것만 적는다."""
import json, pathlib, sys
from PIL import Image
src, root = pathlib.Path(sys.argv[1]), pathlib.Path(__file__).resolve().parent.parent
C, F = 'https://commons.wikimedia.org/wiki/File:', 'https://www.flickr.com/photos/'
LIC = {'CC BY 2.0': 'by/2.0', 'CC BY 3.0': 'by/3.0', 'CC BY-SA 3.0': 'by-sa/3.0', 'CC BY-SA 4.0': 'by-sa/4.0'}
# 향수: (자를 자리 왼쪽 위 오른쪽 아래, 찍은 사람, 라이선스, 원본 쪽)
S = {
    'santal-33': ((165, 0, 505, 664), 'The Honest Channel', 'CC BY 3.0', C + 'Le_Labo_Santal_33_in_a_50_milliliter_bottle.jpg'),
    'sauvage': ((110, 190, 790, 1340), 'DYVER', 'CC BY-SA 4.0', C + 'Dior_Sauvage_Verpackung.jpg'),
    'cool-water': ((45, 0, 350, 675), 'Bruce The Deus', 'CC BY-SA 3.0', C + 'Davidoff_Cool_Water.jpg'),
    'le-male': ((25, 0, 365, 700), 'Bruce The Deus', 'CC BY-SA 3.0', C + 'Gaultier_Le_M%C3%A2le.jpg'),
    'acqua-di-gio': ((50, 0, 470, 750), 'Zuska, Bruce The Deus', 'CC BY-SA 3.0', C + 'Acqua_di_gi%C3%B2_Bottles.jpg'),
    'terre-dhermes': ((330, 60, 1690, 2000), 'IDiamond', 'CC BY-SA 3.0', C + 'Terre_d%E2%80%99Herm%C3%A8s_(cropped).JPG'),
    'light-blue': ((22, 0, 240, 525), 'Bruce The Deus', 'CC BY-SA 3.0', C + 'Light_blue.jpg'),
    'colonia': ((1560, 230, 2860, 2620), 'Freud', 'CC BY-SA 3.0', C + 'Acqua_di_Parma_Colonia.jpg'),
    'aventus': ((585, 60, 925, 652), 'Alan Abdulqader Saeed Farhadi', 'CC BY 2.0', F + '24326549@N04/35154608906/'),
    'eau-des-sens': ((335, 310, 575, 690), 'Lou Stejskal', 'CC BY 2.0', F + 'loustejskal/26570377945/'),
}
out = {}
for k, (box, by, lic, page) in S.items():
    im = Image.open(src / f'{k}.jpg').convert('RGB').crop(box); im.thumbnail((560, 760), Image.LANCZOS)
    im.save(root / 'photos' / f'{k}.jpg', quality=84, optimize=True, progressive=True)
    out[k] = {'file': f'{k}.jpg', 'w': im.width, 'h': im.height, 'by': by, 'lic': lic, 'licUrl': f'https://creativecommons.org/licenses/{LIC[lic]}/', 'page': page}
(root / 'data' / 'photos.json').write_text(json.dumps(out, ensure_ascii=False, indent=1) + '\n', encoding='utf-8'); print(len(out), sum(f.stat().st_size for f in (root / 'photos').iterdir()) // 1024, 'KB')
