"""P43: four interleaved practice rounds. All source IDs are zero based."""
from math import ceil


def questions(bank):
    items = []

    def add(source, prompt, answer, formula, first, second, wrong, evidence, fix):
        ref = bank[source]
        if ref['id'] != source or ref['phase'] != 34 or abs(answer - wrong) < .001:
            raise ValueError((source, answer, wrong))
        steps = [first, second, 'Dễ nhầm: ' + fix]
        items.append(dict(
            **{key: ref[key] for key in ('t', 'lesson', 'docs', 'ref', 'skill')},
            id=1250 + len(items), phase=43, g=f'v25-{source}', q=prompt,
            o=[], why=[], a=float(answer), b=None, image='', formula=formula,
            steps=steps, e='\n'.join([formula, *steps]), probe=[wrong, evidence, fix]))

    for k in range(1, 5):
        m = 10 + 2*k
        add(1110, f'Hai ca cùng xử lý hồ sơ. Ca A gồm {m} người, trung bình {m-3} hồ sơ/người. '
            f'Ca B trung bình {m+2}. Sau khi loại một người của B có đúng {m} hồ sơ, '
            f'trung bình chung còn {m}. Ban đầu B có mấy người?',
            3*m//2, 'Tổng độ lệch so với trung bình bằng 0.',
            f'Người bị loại có độ lệch 0. Trung bình trước khi loại vẫn bằng {m}.',
            f'A thiếu 3 × {m} = {3*m} hồ sơ. Mỗi người B bù trung bình 2, nên B có {3*m//2} người.',
            3*m//2-1, 'Có thể đã trừ người vừa loại', 'Dùng trung bình ban đầu của B với số người ban đầu.')

        n = 10*k+8
        add(1112, f'Hai tập từ khóa có hợp gồm {n} từ, giao gồm {2*k} từ. Mỗi lượt, chọn một từ '
            'chỉ có trong một tập và chép sang tập kia. Cần ít nhất bao nhiêu lượt để Jaccard vượt 0,5?',
            n//2+1-2*k, 'Jaccard = kích thước giao / kích thước hợp.',
            f'Chép từ cũ giữ hợp bằng {n}. Giao tăng đúng 1 mỗi lượt.',
            f'Giao phải lớn hơn {n//2}, tức ít nhất {n//2+1}. Cần {n//2+1} − {2*k} = {n//2+1-2*k} lượt.',
            n//2-2*k, 'Có thể đã dừng ở mức bằng 0,5', 'Điều kiện vượt ngưỡng loại cả trường hợp bằng.')

        a, b = 5*k, 10+2*k
        add(1114, f'Chuẩn hóa min–max tuyến tính sang [−2, 4]. Hai số {a+b} và {a+3*b} lần lượt cho −1 và 1. '
            'Tìm giá trị lớn nhất của tập dùng để khớp phép chuẩn hóa.',
            a+6*b, 'Độ rộng gốc ứng với một đơn vị mới = Δx/Δy.',
            f'Hai đầu vào cách nhau {2*b} tương ứng chênh lệch 2. Một đơn vị mới ứng với {b}.',
            f'Từ 1 tới 4 còn 3 đơn vị. Cực đại là {a+3*b} + 3 × {b} = {a+6*b}.',
            6*b, 'Có thể chỉ tính độ rộng miền gốc', 'Cộng độ rộng với cực tiểu gốc, hoặc ngoại suy từ điểm đã biết.')

        n, c = 80+10*k, 10+k
        x = ceil((n-5*c)/3)
        add(1116, f'Trong {n} giao dịch có {c} giao dịch chứa X. Mỗi đợt nhập thêm đúng hai giao dịch, '
            'chỉ một giao dịch chứa X. Cần ít nhất bao nhiêu đợt để support của X đạt 20% trở lên?',
            x, 'Sau x đợt, support = (c + x)/(N + 2x).',
            f'Nhân chéo với mẫu dương: 5({c} + x) ≥ {n} + 2x.',
            f'Suy ra 3x ≥ {n-5*c}, làm tròn lên được {x} đợt.',
            n//5-c, 'Có thể giữ nguyên số giao dịch ban đầu ở mẫu số', 'Mỗi đợt thêm hai giao dịch vào mẫu số.')

        n, c = 200+20*k, 12+k
        target = 40*60*2//c
        add(1118, f'Có {n} giỏ, A xuất hiện 40 lần, B xuất hiện 60 lần, cả hai xuất hiện {c} lần. '
            'Chỉ thêm giỏ không có A lẫn B. Cần ít nhất bao nhiêu giỏ mới để lift(A → B) vượt 2?',
            target+1-n, 'Lift = N × số giỏ chung / (số giỏ A × số giỏ B).',
            f'Ba số đếm liên quan A, B giữ nguyên. Tổng mới N phải thỏa {c}N > 4800.',
            f'N nguyên nhỏ nhất là {target+1}. Số thêm là {target+1} − {n} = {target+1-n}.',
            target+1, 'Có thể đã nhập tổng giỏ sau cập nhật', 'Trừ tổng ban đầu khi đề hỏi số giỏ cần thêm.')

        tp, fn = 20+5*k, 20+k
        x = ceil((2*(fn+10)-tp)/3)
        add(1120, f'Mô hình có TP = {tp}, FN = {fn}, FP = 10. Chỉ sửa một số FN thành TP. '
            'Tối thiểu mấy mẫu cần sửa để F1 lớp dương đạt ít nhất 0,8?',
            x, 'F1 = 2TP/(2TP + FP + FN).',
            f'Sửa x mẫu cho TP = {tp} + x, FN = {fn} − x. F1 ≥ 0,8 tương đương TP ≥ 2(FP + FN).',
            f'Vậy 3x ≥ {2*(10+fn)-tp}. Lấy số nguyên nhỏ nhất là {x}, khả thi vì x ≤ {fn}.',
            tp+x, 'Có thể đã nhập TP cuối cùng', 'Mỗi lần sửa tăng TP đồng thời giảm FN. Chỉ trả số lần sửa.')

        d = k+2
        add(1122, f'Cụm K-means một chiều có ba điểm {20-d}, 20, {20+d}. Thêm x > 20 và tính lại '
            f'tâm của cả bốn điểm. SSE mới là {5*d*d}. Tìm x.',
            20+2*d, 'Tổng bình phương quanh m = SSE quanh tâm + n(tâm − m)².',
            f'Đặt u = x − 20. Quanh 20, tổng bình phương là {2*d*d} + u². Tâm mới lệch 20 một lượng u/4.',
            f'SSE = {2*d*d} + u² − 4(u/4)² = {5*d*d}. Chọn u = {2*d} > 0, nên x = {20+2*d}.',
            2*d, 'Có thể đã tính độ lệch của điểm mới so với tâm cũ', 'Đổi độ lệch về tọa độ và nhớ cập nhật tâm.')

        n, hits = 10+2*k, 2+k
        x = n//2-hits
        add(1124, f'Kho có {n} phim liên quan, top {10+k} có {hits} phim liên quan. Các vị trí tiếp theo luân phiên '
            'một phim liên quan rồi hai phim không liên quan, cho đến khi đủ nửa số phim liên quan. '
            'Tìm K nhỏ nhất để Recall@K đạt ít nhất 0,5.',
            10+k+3*x-2, 'Recall@K = số phim liên quan trong top K / tổng số phim liên quan.',
            f'Cần thêm {n//2} − {hits} = {x} phim liên quan.',
            f'Phim cần thêm thứ {x} ở vị trí tương đối 1 + 3 × {x-1} = {3*x-2}. K = {10+k+3*x-2}.',
            10+k+3*x, 'Có thể đã tính trọn chu kỳ cuối', 'Dừng ngay ở phim liên quan cuối cùng cần lấy.')

        v = 8+2*k
        add(1126, f'Dãy tăng nghiêm ngặt 2, {v}, x, {v+24} có phân vị 60% bằng {v+4*k}. '
            'Dùng vị trí h = 1 + (n − 1)p, đánh số từ 1 và nội suy tuyến tính. Tìm x.',
            v+5*k, 'Q(p) = (1 − r)xᵢ + rxᵢ₊₁, với i = ⌊h⌋, r = h − i.',
            'h = 1 + 3 × 0,6 = 2,8. Hai đầu mút là phần tử thứ 2 và thứ 3.',
            f'0,8(x − {v}) = {4*k}, nên x = {v+5*k}.',
            v+4*k, 'Có thể lấy luôn phân vị làm phần tử thứ ba', 'Đảo phép nội suy với trọng số 0,8 của phần tử thứ ba.')

        add(1128, f'Ba cặp (X,Y) là (1,{k}), (3,7), (5,y). Hiệp phương sai tổng thể của X và Z = 3Y − 5 '
            f'bằng {6*k+4}. Tìm y.',
            4*k+2, 'Cov(X, aY + b) = a Cov(X,Y).',
            f'X lệch trung bình lần lượt −2, 0, 2. Vì tổng độ lệch bằng 0, Cov(X,Y) = 2(y − {k})/3.',
            f'Cov(X,Z) = 2(y − {k}) = {6*k+4}, nên y = {4*k+2}.',
            3*k+2, 'Có thể chỉ tìm hiệu hai giá trị Y ngoài cùng', 'Cộng lại giá trị Y đầu dãy, dùng mẫu số tổng thể 3.')

        n = 8+k
        add(1130, f'Hai bảng hạng của {n} đội ban đầu trùng nhau. Ở bảng thứ hai chỉ có hai đội đổi chỗ, '
            f'khiến Spearman giảm đúng {12*k*k}/{n*(n*n-1)}. Hạng ban đầu của đội đứng cao hơn là 2. '
            'Hạng ban đầu của đội còn lại là bao nhiêu?',
            k+2, 'Không hòa hạng: 1 − ρ = 6Σdᵢ²/[n(n²−1)].',
            f'Tổng bình phương chênh lệch hạng là {2*k*k}. Hai đội bị lệch cùng độ lớn, ngược dấu.',
            f'Mỗi đội lệch √({2*k*k}/2) = {k} hạng. Hạng cần tìm là 2 + {k} = {k+2}.',
            k, 'Có thể chỉ nhập khoảng cách hạng', 'Hạng đứng thấp hơn mang số thứ tự lớn hơn.')

        a, d = 3*k, 5+k
        add(1132, f'Hai cảm biến đặt ở ({a},0) và ({a+2*d},0). Điểm P có tọa độ nguyên, cách đều cả hai '
            f'theo Euclid. Tung độ P dương và khoảng cách đó không vượt √{d*d+(k+3)**2+1}. '
            'Tìm tung độ lớn nhất của P.',
            k+3, 'Các điểm cách đều hai đầu đoạn nằm trên đường trung trực.',
            f'Hoành độ bắt buộc là {a+d}. Bình phương khoảng cách bằng {d*d} + y².',
            f'y² ≤ {(k+3)**2+1}, nên y nguyên dương tối đa là {k+3}.',
            (k+3)**2+1, 'Có thể dừng tại cận của y bình phương', 'Lấy căn rồi làm tròn xuống để bảo đảm không vượt cận.')

        add(1134, f'Khoảng cách hỗn hợp là trung bình có trọng số. Ba thành phần có khoảng cách 0,2; 0,8; 1 '
            f'với trọng số w, {k}, {k+2}. Thành phần cuối thiếu ở một mẫu nên bị bỏ hoàn toàn. '
            'Tìm w nguyên nhỏ nhất để khoảng cách còn lại nhỏ hơn 0,4.',
            2*k+1, 'Bỏ thành phần thiếu khỏi cả tử và mẫu.',
            f'(0,2w + 0,8 × {k})/(w + {k}) < 0,4 với w dương.',
            f'Chuyển vế được w > {2*k}. Số nguyên đầu tiên là {2*k+1}.',
            2*k, 'Có thể chấp nhận đúng mức 0,4', 'Kiểm tra bất đẳng thức nghiêm sau khi bỏ trọng số không hợp lệ.')

        a, d = 40+3*k, k+3
        add(1136, f'Hai điểm {a-d} và {a+2*d} có z-score lần lượt −1 và 2 trên cùng tập huấn luyện. '
            'Dùng lại thống kê đó. Tìm điểm nguyên lớn nhất để z-score nhỏ hơn 1.',
            a+d-1, 'x = μ + zσ.',
            f'σ = ({a+2*d} − {a-d})/3 = {d}, suy ra μ = {a}.',
            f'z < 1 đòi hỏi x < {a+d}. Do đó x tối đa bằng {a+d-1}.',
            a+d, 'Có thể đã lấy điểm có z đúng bằng 1', 'Giảm một đơn vị khi cận trên nguyên bị loại.')

        n = 4*k+3
        add(1138, f'Ba tầng có cỡ 200, 300, 500. Lấy mẫu đúng tỷ lệ từng tầng, không hoàn lại. '
            f'Tầng thứ hai phải có ít nhất {n} người. Tìm tổng cỡ mẫu nhỏ nhất.',
            10*ceil(n/3), 'Rút gọn tỷ lệ thành 2 : 3 : 5.',
            f'Mỗi khối 10 người có đúng 3 người ở tầng hai. Cần ít nhất ⌈{n}/3⌉ = {ceil(n/3)} khối.',
            f'Cỡ mẫu là {10*ceil(n/3)} người, đủ cả ba tầng theo tỷ lệ.',
            3*ceil(n/3), 'Có thể đã trả số người của riêng tầng hai', 'Mỗi khối phải có đủ mười người thuộc cả ba tầng.')

        a, b = 12+k, 8+k
        add(1140, f'Trong 100 giỏ, có {2*a+b} giỏ chứa A hoặc B hoặc cả hai. Số giỏ chỉ A bằng số giỏ chỉ B. '
            f'Có {a+b} giỏ chứa A. Tìm số giỏ chứa đúng một trong hai mặt hàng.',
            2*a, 'Hợp = chỉ A + chỉ B + cả hai.',
            f'Chỉ B = {2*a+b} − {a+b} = {a}. Chỉ A cũng bằng {a}.',
            f'Cộng hai phần rời nhau được {2*a} giỏ.',
            b, 'Có thể đã tính số giỏ chứa cả hai', 'Giỏ chứa đúng một mặt hàng nằm ngoài phần giao.')

        a, b = 30+2*k, 20+k
        add(1142, f'Có {a} đơn mua A, trong đó {b} đơn mua thêm B. Chỉ được hủy các đơn mua A mà thiếu B. '
            'Phải hủy ít nhất bao nhiêu đơn để confidence(A → B) vượt 80%?',
            (4*a-5*b)//4+1, 'Confidence = số đơn chung / số đơn mua A.',
            f'Hủy x đơn chỉ làm giảm mẫu số: {b}/({a} − x) > 4/5.',
            f'4x > {4*a-5*b}, do đó x nhỏ nhất là {(4*a-5*b)//4+1}.',
            a-b, 'Có thể đã xóa tất cả đơn vi phạm', 'Chỉ cần vượt 80%, không cần đạt 100%.')

        n = 12*k
        add(1144, f'Nút cha cân bằng hai lớp có {2*n} mẫu. Tách thành hai nút bằng nhau, Gini giảm 1/18. '
            'Nút trái có nhiều A hơn B. Tìm số mẫu A trong nút phải.',
            n//3, 'Gini nhị phân = 2p(1 − p).',
            'Hai nút có tỷ lệ A bù nhau nên Gini bằng nhau, cùng bằng 1/2 − 1/18 = 4/9.',
            f'Hai nghiệm là 1/3 và 2/3. A thiểu số bên phải nên có {n}/3 = {n//3} mẫu.',
            2*n//3, 'Có thể đã chọn nghiệm của nút trái', 'Xác định lớp đa số từng nút trước khi chọn nghiệm.')

        p = k+2
        add(1148, f'Naive Bayes hai lớp A, B với xác suất tiên nghiệm tỷ lệ 1 : {p}. Hai dấu hiệu độc lập '
            f'có điều kiện theo lớp. Dấu hiệu đầu có tỷ số likelihood A/B là {2*p}. '
            f'Dấu hiệu sau có xác suất {k}/20 ở B và x/20 ở A. Tìm x nguyên nhỏ nhất để hậu nghiệm A vượt 0,8.',
            2*k+1, 'Odds hậu nghiệm = odds tiên nghiệm × tích các tỷ số likelihood.',
            f'Odds A/B sau hai dấu hiệu là (1/{p}) × {2*p} × x/{k} = 2x/{k}.',
            f'P(A|dữ kiện) > 0,8 tương đương odds > 4. Suy ra x > {2*k}, tối thiểu {2*k+1}.',
            2*k, 'Có thể dừng ở hậu nghiệm đúng 0,8', 'Tỷ số hậu nghiệm phải lớn hơn 4, không chỉ bằng 4.')

        n = 20+5*k
        add(1150, f'Trong lớp C có {n} mẫu và thuộc tính có 4 giá trị. Đỏ xuất hiện {k} lần. '
            'Thêm x mẫu đỏ vào C, rồi dùng Laplace cộng 1 cho từng giá trị. Tìm x nhỏ nhất để xác suất đỏ đạt ít nhất 1/3.',
            ceil((n+4-3*(k+1))/2), 'Sau bổ sung, P(đỏ|C) = (số đỏ + 1)/(cỡ lớp + 4).',
            f'3({k+1} + x) ≥ {n+4} + x vì mẫu đỏ mới cũng thuộc C.',
            f'2x ≥ {n+4-3*(k+1)} nên x tối thiểu là {ceil((n+4-3*(k+1))/2)}.',
            ceil((n+4)/3)-k-1, 'Có thể đã giữ cỡ lớp cũ ở mẫu số', 'Tăng tổng số mẫu trước khi cộng bốn giả đếm.')

        add(1152, f'Hồi quy 3-NN dùng trọng số 1/d với ba khoảng cách 1, 2, 4 và giá trị đích {k}, {k+2}, x. '
            f'Tìm x nguyên nhỏ nhất để dự báo lớn hơn {k+2}.',
            k+11, 'Dự báo = Σ(yᵢ/dᵢ)/Σ(1/dᵢ).',
            f'Nhân cả tử và mẫu với 4 được (4 × {k} + 2 × {k+2} + x)/7.',
            f'Để vượt {k+2} cần x > {k+10}, tức ít nhất {k+11}.',
            k+10, 'Có thể đã giải phương trình bằng ngưỡng', 'Biên bằng ngưỡng không thỏa điều kiện lớn hơn.')

        a = 10*k
        add(1156, f'Hai mẫu dương đạt {a+9} và x điểm. Ba mẫu âm đạt {a+1}, {a+4}, {a+7}. '
            'Điểm cao thiên về dương, hòa tính nửa thắng. Tìm x nguyên nhỏ nhất để AUC đạt ít nhất 3/4.',
            a+4, 'AUC = (số cặp thắng + 0,5 × số cặp hòa)/số cặp dương–âm.',
            'Cần 4,5 điểm trên 6 cặp. Mẫu dương đầu thắng cả ba, mẫu sau cần thêm 1,5 điểm.',
            f'Ở x = {a+4}, mẫu sau thắng một và hòa một. Nhỏ hơn chỉ được tối đa một điểm.',
            a+5, 'Có thể buộc thắng cả hai cặp đầu', 'Một cặp hòa vẫn đóng góp nửa điểm.')

        add(1158, f'Average-link theo mọi cặp điểm. A, B, C lần lượt có 2, 3, {k+2} điểm. '
            f'Khoảng cách trung bình A–D bằng {k+2}, B–D bằng {2*k+8}. Sau khi gộp A, B, C, '
            f'khoảng cách trung bình tới D bằng {k+4}. Tìm khoảng cách trung bình C–D.',
            k+4-(3*k+8)/(k+2), 'Trọng số theo số cặp với D, rút gọn thừa số chung |D|.',
            f'Tổng có trọng số từ A và B bằng 2 × {k+2} + 3 × {2*k+8} = {8*k+28}.',
            f'C còn phải đóng góp {(k+7)*(k+4)} − {8*k+28} = {k*(k+3)}. Chia cho {k+2} điểm được {k*(k+3)}/{k+2}.',
            2, 'Có thể đã lấy trung bình đều cho ba cụm', 'Số cặp giữa từng cụm và D tỷ lệ với kích thước cụm.')

        d = k+3
        add(1160, f'DBSCAN trên trục số với các điểm 0, 1, {d}, {2*d}, {2*d+1}, MinPts = 3, '
            'lân cận Euclid đóng tính cả chính điểm. Tìm ε nhỏ nhất để mọi điểm đều là lõi.',
            d+1, 'ε chung tối thiểu là giá trị lớn nhất trong các khoảng cách đến láng giềng khác thứ hai.',
            f'Từ trái sang phải, các bán kính cần thiết là {d}, {d-1}, {d}, {d}, {d+1}.',
            f'Điểm phải cùng cần bán kính {d+1} để chạm điểm giữa. Vì lân cận đóng nên chọn đúng {d+1}.',
            d, 'Có thể chỉ kiểm tra điểm giữa và điểm trái cùng', 'Điểm biên của cụm chưa chắc đã là lõi.')

        n = 40*k
        add(1172, f'Kho có {n} văn bản, {4*k} văn bản chứa t. Thêm x văn bản đều chứa t. '
            'Trong một văn bản cũ TF thô của t là 3. Với IDF = log₂(N/df), tìm x nguyên nhỏ nhất '
            'để TF-IDF nhỏ hơn 6.',
            8*k+1, '3 log₂(N/df) < 6 tương đương N/df < 4.',
            f'Cả N và df đều tăng: {n} + x < 4({4*k} + x).',
            f'3x > {24*k}. Do đó x nguyên tối thiểu bằng {8*k+1}.',
            8*k, 'Có thể đã chấp nhận TF-IDF bằng 6', 'Kiểm tra ngưỡng nghiêm sau khi cập nhật cả N và df.')

    return items
