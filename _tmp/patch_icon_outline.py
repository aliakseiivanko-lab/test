import io, pathlib
SH = " drop-shadow(0 1px 0 #000) drop-shadow(0 -1px 0 #000) drop-shadow(1px 0 0 #000) drop-shadow(-1px 0 0 #000)"
RUN = ('img{filter:brightness(0) invert(1)}', 'img{filter:brightness(0) invert(1)' + SH + '}')
STOP = ('img{filter:brightness(0) saturate(100%) invert(52%) sepia(52%) saturate(2200%) hue-rotate(326deg) brightness(101%) contrast(94%)}',
        'img{filter:brightness(0) saturate(100%) invert(52%) sepia(52%) saturate(2200%) hue-rotate(326deg) brightness(101%) contrast(94%)' + SH + '}')
root = pathlib.Path(".")
files = [root / "ide.css"] + [root / "algo" / f"{i}.html" for i in range(6, 12)]
for f in files:
    s = f.read_text(encoding="utf-8")
    n = 0
    for old, new in (RUN, STOP):
        c = s.count(old)
        s = s.replace(old, new)
        n += c
    f.write_text(s, encoding="utf-8")
    print(f.name, n)
