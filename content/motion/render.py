"""Regenerate the lesson GIFs and four-step contact sheets with Python and Pillow.
Run manually on Windows with Segoe UI installed. Deployment uses the saved artwork.
"""
from pathlib import Path
from functools import lru_cache
from math import dist, hypot
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).parent
BG, GRID, WHITE, FADE = '#0c2737', '#234455', '#f1fbff', '#adc9d5'
A, B, GOLD, RED = '#66e6bc', '#84baff', '#ffce75', '#ff8879'
W,H = 840,560


@lru_cache(None)
def font(size):
    return ImageFont.truetype('seguisb.ttf',size)


def text(x,y,s,c=WHITE,size=27,anchor='mm'):
    d.text((x,y),str(s),font=font(size),fill=c,anchor=anchor)


def circle(x,y,r,c,line=None,w=2):
    d.ellipse((x-r,y-r,x+r,y+r),fill=c,outline=line,width=w)


def mark(x,y,j,r=12):
    if j==0:
        circle(x,y,r,A)
    else:
        d.polygon([(x-r,y+r),(x+r,y+r),(x,y-r-3)],fill=B)


def header(i,title):
    text(34,43,f'{i+1} / 4',GOLD,26,'lm')
    text(138,43,title,WHITE,30,'lm')
    d.line((32,82,808,82),GRID,2)


def footer(s):
    d.line((32,473,808,473),GRID,2)
    text(420,515,s,GOLD,29)


def food(x,y,k):
    if k=='M':
        d.rounded_rectangle((x-28,y-15,x+28,y+15),14,'#e69746')
        d.rounded_rectangle((x-27,y-15,x+26,y+9),12,GOLD)
        for a in (-13,0,13):d.line((x+a,y-13,x+a-5,y-4),'#bc6e34',4)
    elif k=='S':
        d.polygon([(x-15,y-11),(x-8,y-22),(x+10,y-22),(x+16,y-11)],B)
        d.rectangle((x-15,y-11,x+16,y+19),WHITE)
        d.rectangle((x+8,y-11,x+16,y+19),B)
        d.rectangle((x-15,y+12,x+8,y+19),'#4d94df')
        circle(x-3,y,6,'#4d94df')
    else:
        circle(x-6,y+4,14,RED)
        circle(x+6,y+4,14,RED)
        d.ellipse((x,y-21,x+16,y-11),A)
        d.line((x,y-6,x-3,y-17),GOLD,3)


def basket(i,t):
    rows=['MS','MST','M','MS','S','T']
    header(i,['Đọc từng giỏ hàng','Lọc theo số giỏ tối thiểu','Đếm giỏ có cả hai món','Xét luật bánh mì → sữa'][i])
    for x,label in zip((70,181,315,430),('Giỏ','Bánh mì','Sữa','Táo')):
        text(x,116,label,FADE,24)
    n=6 if i==1 else max(int(i==0),int(t*6))
    for j,row in enumerate(rows):
        y=169+j*53
        both='MS' in row
        if i==0 and j>=n:continue
        bg=GRID
        if i>=2 and (i==3 or j<n):
            bg='#15554d' if both else ('#67492b' if i==3 and 'M' in row else '#122f40')
        d.rounded_rectangle((34,y-24,484,y+23),10,bg)
        text(70,y,j+1,WHITE,23)
        for x,k in zip((181,315,430),'MST'):
            if k in row:food(x,y,k)
            else:circle(x,y,3,FADE)
    if i<2:
        text(655,116,'Số giỏ',WHITE,24)
        for j,(k,label) in enumerate(zip('MST',['Bánh mì','Sữa','Táo'])):
            y=169+j*100
            num=sum(k in r for r in rows[:n])
            text(525,y,label,WHITE,25,'lm')
            text(785,y,num,A if num>=3 else (RED if i else WHITE),28,'rm')
            d.rounded_rectangle((525,y+26,785,y+42),8,GRID)
            if num:d.rounded_rectangle((525,y+26,525+int(260*num/6*(t if i else 1)),y+42),8,A if num>=3 or not i else RED)
            if i:d.line((655,y+18,655,y+50),GOLD,4)
        footer('Mỗi giỏ chỉ được tính một lần' if not i else 'Ngưỡng 50%   →   giữ món có từ 3 giỏ')
    else:
        num=sum('MS' in r for r in rows[:n]) if i==2 else 3
        text(655,170,'Cùng xuất hiện' if i==2 else 'Độ tin cậy',FADE)
        circle(655,304,94,None,GRID,16)
        den=6 if i==2 else 4
        d.arc((561,210,749,398),-90,-90+360*num/den*(t if i==3 else 1),A,16)
        text(655,301,f'{num} / {den}',WHITE,42)
        footer(f'Độ hỗ trợ = {num}/6 ≈ {num/6:.0%}' if i==2 and num<3 else
               'Độ hỗ trợ = 3/6 = 50%' if i==2 else 'Độ tin cậy = 3/4 = 75%')


def knn(i,t):
    header(i,['Đơn hàng mới X thuộc nhóm nào?','Đo khoảng cách từ X','Chọn 3 láng giềng gần nhất','Bỏ phiếu theo nhãn'][i])
    # Equal scale on both axes so the search radius is Euclidean.
    def pos(x,y):return 420+52*x,279-52*y
    pts=[(1,0,0),(-1,1,1),(0,-2,0),(-3,1,1),(3,2,0),(-4,-2,1),
         (5,-1,0),(-5,2,1),(4,0,0),(-2,-2,1),(2,2,0),(-5,0,1)]
    pts.sort(key=lambda p:hypot(*p[:2]))
    assert [a for x,y,a in pts[:3]]==[0,1,0]
    for x in range(-6,7):
        for y in range(-3,4):circle(*pos(x,y),2,GRID)
    if i>=2:circle(420,279,104*(t if i==2 else 1),'#143c4c',GOLD,3)
    for j,(x,y,a) in enumerate(pts):
        u,v=pos(x,y)
        if i==1 or (i>=2 and j<3):
            f=t if i==1 else 1
            d.line((420,279,420+(u-420)*f,279+(v-279)*f),FADE if i==1 else GOLD,2)
        if i>=2 and j<3 and (i==3 or t*2>=hypot(x,y)):
            circle(u,v,20,BG,WHITE,2)
        mark(u,v,a)
    circle(420,279,21,A if i==3 and t>.55 else GOLD)
    text(420,277,'A' if i==3 and t>.55 else 'X',BG,25)
    if i==0:
        mark(174,514,0);text(253,513,'Nhóm A',A)
        mark(512,514,1);text(591,513,'Nhóm B',B)
    else:footer(['','Mỗi ô lưới ứng với 1 đơn vị','Khoảng cách gần nhất: 1, √2 và 2','2 phiếu A    +    1 phiếu B    →    A'][i])


def means(i,t):
    header(i,['Chọn hai tâm ban đầu','Gán điểm về tâm gần hơn','Dời tâm đến trung bình cụm','Gán lại và cập nhật đến khi ổn định'][i])
    points=[(1,2),(1,4),(2,3),(2,5),(3,2),(3,4),(4,3),(6,5),(7,3),(7,5),(8,4),(8,6),(9,3),(9,5)]
    def assign(c):
        return [int(dist(p,c[1])<dist(p,c[0])) for p in points]
    def update(a):
        return [tuple(sum(p[k] for p,j in zip(points,a) if j==g)/a.count(g) for k in (0,1)) for g in (0,1)]
    c=[points[0],points[5]]
    a=assign(c)
    c1=update(a)
    a1=assign(c1)
    c2=update(a1)
    assert a.count(0)==4 and a1.count(0)==7 and assign(c2)==a1
    # Equal Euclidean unit lengths on screen.
    def pos(p):return 416+(p[0]-5)*56,280-(p[1]-4)*56
    for col in range(11):
        for row in range(1,8):circle(*pos((col,row)),2,GRID)
    old,new=(c,c1) if i<3 else (c1,c2)
    f=0 if i<2 else t
    centers=[tuple(u+(v-u)*f for u,v in zip(pos(x),pos(y))) for x,y in zip(old,new)]
    for j,(p,g) in enumerate(zip(points,a if i<3 else a1)):
        x,y=pos(p)
        if i>=2 or i==1 and t*14>j:
            d.line((x,y,*centers[g]),['#358f81','#446fa1'][g],3)
            mark(x,y,g,10)
        else:circle(x,y,10,FADE)
    for j,(x,y) in enumerate(centers):
        if i>=2:
            d.line((*pos(old[j]),x,y),GOLD,4)
            circle(*pos(old[j]),6,None,GOLD)
        circle(x,y,19 if i else 19+7*(1-t),BG,[A,B][j],3)
        for k in [-1,1]:d.line((x-9,y-9*k,x+9,y+9*k),WHITE,4)
    footer(['14 điểm    ·    k = 2    ·    × là tâm cụm','Cụm A: 4 điểm     ·     Cụm B: 10 điểm','Cập nhật tâm, giữ nguyên nhóm','3 điểm đổi cụm    →    7 điểm mỗi bên'][i])


def train(i,t):
    header(i,['Hai mẫu đã có nhãn thật','Chấm điểm các mẫu chưa nhãn','Thêm nhãn giả rồi học lại','Lặp lại và giữ mẫu còn mơ hồ'][i])
    x=lambda v:100+(v-1)*80
    d.line((60,278,780,278),FADE,3)
    d.line((420,130,420,391),GRID,3)
    text(420,116,'Biên',FADE,24)
    for v in [1,2,3,5,7,8,9]:
        u=x(v)
        j=int(v>5)
        color=[A,B][j]
        given=v in [1,9]
        accepted=(v in [2,8] and i>=2) or (v in [3,7] and i==3)
        if given or accepted:
            circle(u,278,26,BG,color,3)
            if accepted:circle(u,278,32,None,color,2)
            mark(u,278,j)
        else:
            circle(u,278,21,GRID,FADE)
            text(u,277,'?',WHITE,25)
        text(u,338,v,FADE)
        if i and not given and not (i>1 and v in [2,8]):
            center=1 if i==1 else 1.5
            score=max(abs(v-center),abs(v-(10-center)))/(10-2*center)
            c=GOLD if score>=.77 else FADE
            h=int(80*score*(t if i<3 else 1))
            d.rounded_rectangle((u-19,225-h,u+19,225),5,c)
            text(u,205-h,f'{score*100:.1f}'.replace('.',',')+'%',c,23)
    for j in [0,1]:
        v=[1,1,1+.5*t,1.5+.5*t][i]
        u=x(v if j==0 else 10-v)
        d.polygon([(u-10,391),(u+10,391),(u,374)],[A,B][j])
        text(u,423,'Tâm '+('B' if j else 'A'),[A,B][j],23)
    footer(['2 nhãn thật    ·    5 mẫu chưa nhãn','Chọn điểm tin cậy từ 77%','Vòng 1: nhận 2 và 8    ·    tâm 1,5 và 8,5','Vòng 2: nhận 3 và 7    ·    bỏ ngỏ 5'][i])


if __name__=='__main__':
    for key,draw in [('apriori',basket),('knn',knn),('kmeans',means),('self',train)]:
        frames=[]
        sheet=Image.new('RGB',(W,4*H))
        for i in range(4):
            for n in range(13):
                im=Image.new('RGB',(W,H),BG)
                d=ImageDraw.Draw(im)
                draw(i,n/12)
                frames.append(im)
            sheet.paste(im,(0,H*i))
        palette=sheet.quantize(128,dither=Image.Dither.NONE)
        frames=[im.quantize(palette=palette,dither=Image.Dither.NONE) for im in frames]
        for i in range(4):
            sheet.paste(frames[13*i+12].convert('RGB'),(0,H*i))
        sheet.quantize(256,dither=Image.Dither.NONE).save(ROOT/(key+'.png'),optimize=True)
        frames[0].save(ROOT/(key+'.gif'),save_all=True,append_images=frames[1:],
                       duration=([100]*12+[2800])*4,loop=0,disposal=1,optimize=False)
