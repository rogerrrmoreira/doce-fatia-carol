import urllib.request
import os
import json

output_dir = r"E:\jarvis\doce-fatia-carol\frontend\public\fotos"
os.makedirs(output_dir, exist_ok=True)

# Imagens reais extraídas do Instagram @docefatiacarol
imagens = [
    {
        "nome": "chocolatuda",
        "descricao": "Chocolatuda — Massa chocolate, mousse de chocolate e brigadeiro",
        "url": "https://instagram.fpoa11-2.fna.fbcdn.net/v/t51.82787-15/671211008_18103200547938569_2400833105583195532_n.webp?stp=dst-jpg_e35_s640x640_sh2.08_tt6&_nc_ht=instagram.fpoa11-2.fna.fbcdn.net&_nc_cat=105&_nc_oc=Q6cZ2gFEWTZjcLpSzdyfdbcsnSJEPV4Lj9aziEpUHSubeBXXm-HGVRFtnrYFHnHuSv0ghpGt5iHJN5rr6rfpNJClvGyn&_nc_ohc=X-B8a20nZbYQ7kNvwE2mHX3&_nc_gid=kMB-2iKYAXuA8nIyzAhDew&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_Af7TCnkfJhAiQYl-psqbzS52C-2BaQFptSYV1NyK51dA6Q&oe=6A1C2B7F&_nc_sid=8b3546"
    },
    {
        "nome": "nata_morango",
        "descricao": "Torta nata com morango — Massa baunilha, nata com morangos e creme de ovos",
        "url": "https://instagram.fpoa11-2.fna.fbcdn.net/v/t51.82787-15/670944914_18103200436938569_5979564730974641711_n.webp?stp=dst-jpg_e35_s640x640_sh2.08_tt6&_nc_ht=instagram.fpoa11-2.fna.fbcdn.net&_nc_cat=105&_nc_oc=Q6cZ2gFEWTZjcLpSzdyfdbcsnSJEPV4Lj9aziEpUHSubeBXXm-HGVRFtnrYFHnHuSv0ghpGt5iHJN5rr6rfpNJClvGyn&_nc_ohc=AEPzrgkDGn8Q7kNvwFS0p1K&_nc_gid=kMB-2iKYAXuA8nIyzAhDew&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_Af4bKu8_uckI1lcvDc7-HPSnXyGji5y6Y54ZOBY1_cNHbg&oe=6A1C32F5&_nc_sid=8b3546"
    },
    {
        "nome": "personalizada_mousse",
        "descricao": "Torta personalizada — Mousse de chocolate, brigadeiro e 4 leites",
        "url": "https://instagram.fpoa11-2.fna.fbcdn.net/v/t51.82787-15/670627345_18103200253938569_2148872998421278109_n.webp?stp=dst-jpg_e35_p640x640_sh2.08_tt6&_nc_ht=instagram.fpoa11-2.fna.fbcdn.net&_nc_cat=105&_nc_oc=Q6cZ2gFEWTZjcLpSzdyfdbcsnSJEPV4Lj9aziEpUHSubeBXXm-HGVRFtnrYFHnHuSv0ghpGt5iHJN5rr6rfpNJClvGyn&_nc_ohc=AgED64oQHhIQ7kNvwHZs-7I&_nc_gid=kMB-2iKYAXuA8nIyzAhDew&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_Af6CBXqdM7EAQROXqpgqZXN3qn26Ha330VV7-_yxf06ssg&oe=6A1C2155&_nc_sid=8b3546"
    },
    {
        "nome": "branquinho_morango",
        "descricao": "Torta branquinho — Ganache meio amargo, brigadeiro e morangos",
        "url": "https://instagram.fpoa11-2.fna.fbcdn.net/v/t51.82787-15/670405534_18103200061938569_3978011562857027868_n.webp?stp=dst-jpg_e35_s640x640_sh2.08_tt6&_nc_ht=instagram.fpoa11-2.fna.fbcdn.net&_nc_cat=105&_nc_oc=Q6cZ2gFEWTZjcLpSzdyfdbcsnSJEPV4Lj9aziEpUHSubeBXXm-HGVRFtnrYFHnHuSv0ghpGt5iHJN5rr6rfpNJClvGyn&_nc_ohc=r_efg6VhtR4Q7kNvwH0TKVj&_nc_gid=kMB-2iKYAXuA8nIyzAhDew&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_Af4DGmSMBmgiZlJ8LPdpynLBNOKlEV_qtHwQRP0IBJhJFw&oe=6A1C0E3E&_nc_sid=8b3546"
    },
    {
        "nome": "4leites_brigadeiro",
        "descricao": "Torta 4 leites — Massa chocolate, 4 leites e brigadeiro meio amargo",
        "url": "https://instagram.fpoa11-2.fna.fbcdn.net/v/t51.82787-15/671062472_18103199953938569_6297410400941876677_n.webp?stp=dst-jpg_e35_s640x640_sh2.08_tt6&_nc_ht=instagram.fpoa11-2.fna.fbcdn.net&_nc_cat=105&_nc_oc=Q6cZ2gFEWTZjcLpSzdyfdbcsnSJEPV4Lj9aziEpUHSubeBXXm-HGVRFtnrYFHnHuSv0ghpGt5iHJN5rr6rfpNJClvGyn&_nc_ohc=tCX7RKRrP5oQ7kNvwHygKmt&_nc_gid=kMB-2iKYAXuA8nIyzAhDew&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_Af4AXx3-9IsItk6OHrf5_-3QljB0xsaTavKaGDylV9y0pA&oe=6A1C2C1B&_nc_sid=8b3546"
    },
    {
        "nome": "mousse_ninho_maracuja",
        "descricao": "Torta especial — Mousse de ninho, brigadeiro de maracujá e brigadeiro",
        "url": "https://instagram.fpoa11-2.fna.fbcdn.net/v/t51.82787-15/671769690_18103199368938569_8965817925788840736_n.webp?stp=dst-jpg_e35_s640x640_sh2.08_tt6&_nc_ht=instagram.fpoa11-2.fna.fbcdn.net&_nc_cat=105&_nc_oc=Q6cZ2gFEWTZjcLpSzdyfdbcsnSJEPV4Lj9aziEpUHSubeBXXm-HGVRFtnrYFHnHuSv0ghpGt5iHJN5rr6rfpNJClvGyn&_nc_ohc=Nqkh1dmYjeoQ7kNvwGI5AG4&_nc_gid=kMB-2iKYAXuA8nIyzAhDew&edm=AOQ1c0wBAAAA&ccb=7-5&oh=00_Af7R8MYZa3e-p0jhWrFFWUqOiPwCOGsiBtUhUUwCNTjVaw&oe=6A1C236D&_nc_sid=8b3546"
    },
    {
        "nome": "kitkat",
        "descricao": "Torta Kit Kat — Brigadeiro meio amargo e mousse de chocolate",
        "url": "https://instagram.fpoa11-2.fna.fbcdn.net/v/t51.82787-15/589733221_18090609781938569_3702932839920901508_n.webp?stp=dst-jpg_e35_s1080x1080_sh2.08_tt6&_nc_ht=instagram.fpoa11-2.fna.fbcdn.net&_nc_cat=105&_nc_oc=Q6cZ2gF5_N74RPJoDGcVs5gNdR97lkgHwmRe3UxkLlQmIlrqqWXyNLf52WcocHtwib2wBITGjdvZlpmtrI3W_t-IUalR&_nc_ohc=aDJX9mFVmTwQ7kNvwEKhmji&_nc_gid=kkVIFRDeO8QlsWLgyVopBg&edm=APU89FABAAAA&ccb=7-5&oh=00_Af7AnFxwzChF2IJl1HwggfGYsuumwntXfbi3gMzagEe-3g&oe=6A1C286A&_nc_sid=bc0c2c"
    },
    {
        "nome": "coco_abacaxi",
        "descricao": "Torta coco e abacaxi — Massa baunilha, coco cremoso e abacaxi",
        "url": "https://instagram.fpoa11-2.fna.fbcdn.net/v/t51.82787-15/587671083_18089974459938569_5603642924399846853_n.webp?stp=dst-jpg_e35_s1080x1080_sh2.08_tt6&_nc_ht=instagram.fpoa11-2.fna.fbcdn.net&_nc_cat=105&_nc_oc=Q6cZ2gF5_N74RPJoDGcVs5gNdR97lkgHwmRe3UxkLlQmIlrqqWXyNLf52WcocHtwib2wBITGjdvZlpmtrI3W_t-IUalR&_nc_ohc=OrEOy6E7BPQQ7kNvwHjUR6F&_nc_gid=kkVIFRDeO8QlsWLgyVopBg&edm=APU89FABAAAA&ccb=7-5&oh=00_Af7DAZlHLQbefym3lLeWt7Lt2fd82nB9BK1xh941pTfWYg&oe=6A1C1429&_nc_sid=bc0c2c"
    },
]

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0',
    'Referer': 'https://www.instagram.com/',
}

results = []
for img in imagens:
    dest = os.path.join(output_dir, f"{img['nome']}.jpg")
    try:
        req = urllib.request.Request(img['url'], headers=headers)
        with urllib.request.urlopen(req, timeout=15) as resp, open(dest, 'wb') as f:
            f.write(resp.read())
        size = os.path.getsize(dest)
        print(f"✅ {img['nome']}.jpg ({size//1024} KB)")
        results.append({"nome": img["nome"], "descricao": img["descricao"], "arquivo": f"/fotos/{img['nome']}.jpg"})
    except Exception as e:
        print(f"❌ {img['nome']}: {e}")

with open(os.path.join(output_dir, 'index.json'), 'w', encoding='utf-8') as f:
    json.dump(results, f, ensure_ascii=False, indent=2)

print(f"\n✅ {len(results)} imagens salvas em {output_dir}")
