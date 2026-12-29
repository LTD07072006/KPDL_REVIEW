"""Compile the four V24 additions. IDs in the UI are one-based."""
from html import escape
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[2] / 'content' / 'bank'


def rows(name):
    return [line.split('|') for line in (ROOT / name).read_text(encoding='utf8').splitlines()]


def chart(title, labels, values):
    labels = labels.split()
    pairs = [list(map(int, value.split(','))) for value in values.split()]
    scatter = len(pairs[0]) == 2
    line = title.startswith('Epoch')
    points = pairs if scatter else [(i, y) for i, (y,) in enumerate(pairs, 1)]
    xmax = max(x for x, y in points)
    ymax = max(y for x, y in points)
    coords = [(32+408*x/(xmax+1), 194-151*y/ymax) for x,y in points]
    parts = [f'<svg viewBox="0 0 480 236" role="img" aria-label="{escape(title)}. Dữ liệu ở bảng bên dưới." '
             'style="display:block;width:100%;max-width:560px;margin:auto;font:14px system-ui;fill:#17374b;background:#f5fafb;border-radius:12px">',
             f'<text x="16" y="21" font-weight="bold">{escape(title)}</text>',
             '<path d="M32 33V194H464" fill="none" stroke="#668491"/>',
             '<text x="12" y="198">0</text>']
    if line:
        path = ' '.join(f'{x:.1f},{y:.1f}' for x,y in coords)
        parts.append(f'<polyline points="{path}" fill="none" stroke="#0b8177" stroke-width="2"/>')
    table = [['Điểm','x','y'] if scatter else ['Nhóm',title]]
    for label,(x,y),(cx,cy) in zip(labels,points,coords,strict=True):
        table.append([label,x,y] if scatter else [label,y])
        if scatter:
            parts.append(f'<path d="M{cx} 194V{cy}H32" fill="none" stroke="#98adb7" stroke-dasharray="3 4"/>'
                         f'<circle cx="{cx}" cy="{cy}" r="5" fill="#00756c"/>')
            text = f'{label} ({x},{y})'
            if title.startswith('ROC'):
                text = f'{label} ({x}%,{y}%)'
        else:
            parts.append(f'<rect x="{cx-17}" y="{cy}" width="34" height="{194-cy}" rx="3" fill="#087e77"/>'
                         f'<text x="{cx}" y="216" text-anchor="middle">{escape(label)}</text>')
            text = str(y)
        parts.append(f'<text x="{cx}" y="{cy-10}" text-anchor="middle">{escape(text)}</text>')
    return ''.join(parts)+'</svg>',table


def topic(skill):
    chapter, unit = map(int, skill.split('.'))
    if chapter == 4:
        return 4 if unit in (4,6) else 3
    if chapter == 5:
        return 10 if unit in (2,3) else 11 if unit in (6,9) else 9
    if chapter == 6:
        return [None,8,5,5,6,7,6,8,8,6,7,8][unit]
    return {1:0,2:0,3:2,7:13,8:14,9:15,10:1,11:12}[chapter]


def add_questions(bank, files, lessons):
    def append(skill, prompt, phase, **fields):
        number = len(bank)+1
        source = lessons[skill][0].splitlines()[0]
        name, pages = source.split('.pdf · tr. ')
        name = re.sub(r'^\d+-','',name)
        if skill == '1.2':
            name, pages = files[1], '21'
        if skill == '2.3' and phase == 34 and number <= 1112:
            pages = '54–59'
        ref = f'{name}.pdf · tr. {pages}'
        item = dict(id=number-1, t=topic(skill), lesson=int(skill.split('.')[0])-1,
                    docs=[files.index(name)], ref=[ref], skill=skill, phase=phase,
                    q=prompt, g=f'v24-{number}', image='', b=None)
        item.update(fields)
        bank.append(item)

    def choice(skill, prompt, phase, options, why, answers, **fields):
        # Spread the keys even in the unshuffled source, including position E.
        n = len(options)
        offset = len(bank) % n
        append(skill, prompt, phase, o=options[offset:]+options[:offset],
               why=why[offset:]+why[:offset], a=sorted((i-offset)%n for i in answers),
               idea=' '.join(why[i] for i in answers), e='', **fields)

    def annotated(filename, phase):
        for skill, *row in rows(filename):
            fields = {}
            if phase == 35:
                title, labels, values, *row = row
                fields['image'],fields['b'] = chart(title,labels,values)
            key,prompt,*pairs = row
            options, reasons = zip(*(pair.split('~') for pair in pairs),strict=True)
            choice(skill,prompt,phase,list(options),list(reasons),list(map(int,key)),**fields)

    original_skills = ('2.1 10.2 3.5 4.3 4.6 6.3 6.3 6.2 6.3 6.4 6.4 6.4 6.4 6.10 6.5 6.5 '
                       '6.1 6.7 5.4 5.3 5.2 5.3 5.6 5.9 5.6 11.2 2.3 11.1 7.3 8.3 8.7 9.5 '
                       '2.3 10.2 3.1 4.1 4.6 6.8 5.4 5.3').split()
    for skill,(t,prompt,key,*pairs) in zip(original_skills,rows('choices.txt'),strict=True):
        choice(skill,prompt,33,pairs[::2],pairs[1::2],list(map(int,key)),t=int(t))
    annotated('theory.txt',33)

    def number(i,skill,prompt,answer,formula,steps,**fields):
        append(skill,prompt,34,g=f'v24-pair-{i//2}',a=float(answer),o=[],why=[],
               formula=formula,steps=steps,e='\n'.join([formula]+steps),**fields)

    for i,(t,prompt,answer,formula,*steps) in enumerate(rows('numbers.txt')):
        skill = ['2.3','10.2','3.4','4.7','4.6','6.8','5.4','9.5'][i//2]
        number(i,skill,prompt,answer,formula,steps,t=int(t))
    for i,(skill,prompt,answer,wrong,formula,solution,reason) in enumerate(rows('pairs.txt'),15):
        number(i,skill,prompt,answer,formula,[solution],probe=[float(wrong),reason.rstrip('.'),formula])
    annotated('figures.txt',35)
    annotated('cases.txt',36)
