const setsA22 = [
  {
    title: 'Trung bình và giá trị thiếu',
    lesson: '3.1',
    cue: 'Phân biệt ước lượng ô trống khi chưa biết tổng với khôi phục đúng số bị che khi đã biết trung bình toàn nhóm.',
    formula: 'Trung bình = tổng / số quan sát. Giá trị bị che = số quan sát × trung bình − tổng đã biết.',
    pitfall: 'Bỏ ô thiếu khỏi cả tử và mẫu khi ước lượng. Khi đã biết trung bình thật, phải tính cả ô bị che vào số quan sát.',
    make(n, inverse) {
      const m = 17 + n, k = n % 4, x = m + 5 * (1 + n % 3)
      const values = [m - 5 - k, m - 3, m + 1 + k, m + 7]
      const sum = 4 * m, total = sum + x, avg = total / 5
      const data = `Thời gian xử lý 5 đơn hàng tính bằng phút là ${values.join(', ')} và một ô thiếu. Mỗi đơn có trọng số bằng nhau.`
      const known = ['Tổng số phút của 4 đơn đã biết', sum,
        'Chỉ cộng bốn số đã ghi nhận.', `${values.join(' + ')} = ${sum} phút. Bỏ qua ô thiếu ở bước tính tổng này.`]
      if (inverse) return {
        given: `${data} Báo cáo gốc ghi trung bình chính xác của cả 5 đơn là ${avg} phút. Hãy khôi phục ô thiếu.`,
        steps: [
          ['Tổng số phút của cả 5 đơn', total, 'Đảo công thức trung bình bằng cách nhân với số đơn.',
            `Báo cáo bao gồm cả ô bị che nên tổng là 5 × ${avg} = ${total} phút.`],
          known,
          ['Số phút bị che', x, 'Phần còn lại sau khi trừ bốn số đã thấy là giá trị cần tìm.',
            `${total} − ${sum} = ${x} phút. Thay lại được (${sum} + ${x}) / 5 = ${avg}.`]
        ]
      }
      return {
        given: `${data} Đầu tiên hãy điền bằng trung bình các đơn đã biết. Sau đó, khi tìm lại được số thật ${x} phút, hãy thay giá trị tạm và tính lại trung bình.`,
        steps: [
          known,
          ['Giá trị tạm điền vào ô thiếu', m, 'Chia cho số đơn có số đo trước khi điền.',
            `Có 4 số đo nên giá trị điền là ${sum} / 4 = ${m} phút. Chia cho 5 lúc này sẽ ngầm coi ô thiếu bằng 0.`],
          ['Trung bình sau khi thay bằng số thật', avg, 'Cộng số thật vào tổng ban đầu rồi chia cho cả nhóm.',
            `Ô tạm được thay thế, số đơn vẫn là 5. Trung bình mới = (${sum} + ${x}) / 5 = ${total} / 5 = ${avg} phút.`]
        ]
      }
    }
  },
  {
    title: 'Chuẩn hóa min–max',
    lesson: '3.7',
    cue: 'Khi đề cho hai mốc của tập học, hãy biểu diễn khoảng cách từ mốc dưới theo số lần độ rộng miền học.',
    formula: 'z = (x − min) / (max − min). Nếu z ≠ 0 thì max = min + (x − min) / z.',
    pitfall: 'Mẫu mới có thể vượt cực đại của tập học. Nếu cắt z về 1, nhiều giá trị gốc sẽ trùng nhau và không thể đảo duy nhất.',
    make(n, inverse) {
      const lo = 15 + n, width = 40 + 10 * Math.floor(n / 5)
      const z = [0.2, 0.4, 0.6, 0.8, 1.2][n % 5], scale = String(z).replace('.', ',')
      const hi = lo + width, dx = Math.round(width * z), x = lo + dx
      const data = `Dùng min–max về [0, 1] theo tập học, không cắt miền và không cập nhật mốc khi nhận mẫu mới x = ${x}. Cực tiểu tập học bằng ${lo}.`
      const diff = ['Độ lệch của x so với cực tiểu', dx, 'Lấy số đo mới trừ mốc dưới của tập học.',
        `x − min = ${x} − ${lo} = ${dx}. Đây là phần đã đi được tính theo đơn vị gốc.`]
      if (inverse) return {
        given: `${data} Mẫu mới có z chính xác bằng ${scale}. Tìm cực đại tập học.`,
        steps: [
          diff,
          ['Độ rộng miền học', width, 'Từ z × độ rộng = x − min, cô lập độ rộng.',
            `Vì z khác 0, độ rộng bằng (${x} − ${lo}) / ${scale} = ${dx} / ${scale} = ${width}.`],
          ['Cực đại tập học', hi, 'Cộng lại mốc dưới vì độ rộng chỉ là hiệu hai mốc.',
            `max = ${lo} + ${width} = ${hi}. Kiểm tra bằng ${dx} / (${hi} − ${lo}) = ${scale}.`]
        ]
      }
      return {
        given: `${data} Cực đại tập học bằng ${hi}. Tính giá trị chuẩn hóa của mẫu mới.`,
        steps: [
          ['Độ rộng miền học', width, 'Lấy hiệu hai mốc học, giữ nguyên cả hai khi xử lý x.',
            `max − min = ${hi} − ${lo} = ${width}. Độ rộng dương nên có thể chia.`],
          diff,
          ['Giá trị z', z, 'Chia độ lệch từ mốc dưới cho độ rộng miền học.',
            `z = ${dx} / ${width} = ${scale}. ${x > hi ? 'Mẫu vượt mốc trên nên z lớn hơn 1 là hợp lệ.' : 'Mẫu nằm giữa hai mốc nên z nằm giữa 0 và 1.'}`]
        ]
      }
    }
  },
  {
    title: 'Khoảng cách Euclid',
    lesson: '10.1',
    cue: 'Khi cần độ dài đoạn thẳng giữa hai điểm, hãy tách thành hai độ lệch vuông góc và dùng định lý Pythagore.',
    formula: 'd² = (x₂ − x₁)² + (y₂ − y₁)². Nếu y₂ ≥ y₁ thì y₂ = y₁ + √(d² − (x₂ − x₁)²).',
    pitfall: 'Khai căn một bình phương cho độ lớn. Tọa độ có thể nằm về hai phía nếu thiếu điều kiện định hướng.',
    make(n, inverse) {
      const [a, b, d] = [[3, 4, 5], [12, 5, 13], [8, 15, 17], [24, 7, 25]][n % 4]
      const x = 1 + n, y = 2 + Math.floor(n / 4), u = x + (n % 2 ? -a : a), v = y + b
      const data = `Trong mặt phẳng với hai trục cùng đơn vị, A = (${x}, ${y}) và B = (${u}, ${inverse ? 't' : v}).`
      if (inverse) return {
        given: `${data} Khoảng cách Euclid AB là ${d}. Biết B nằm cao hơn A, hãy tìm t.`,
        steps: [
          ['Bình phương khoảng cách AB', d*d, 'Đưa độ dài đã biết về tổng hai bình phương.',
            `AB² = ${d}² = ${d*d}. Đây là tổng phần đóng góp của hai trục.`],
          ['Bình phương độ lệch dọc', b*b, 'Trừ phần bình phương độ lệch ngang khỏi AB².',
            `(t − ${y})² = ${d*d} − (${u} − ${x})² = ${d*d} − ${a*a} = ${b*b}.`],
          ['Tung độ t của B', v, 'Vì B ở trên A, cộng độ lớn của độ lệch dọc vào tung độ A.',
            `t − ${y} = √${b*b} = ${b} vì t > ${y}. Do đó t = ${y} + ${b} = ${v}.`]
        ]
      }
      return {
        given: `${data} Tính khoảng cách Euclid AB.`,
        steps: [
          ['Bình phương độ lệch ngang', a*a, 'Chỉ dùng cặp hoành độ, trừ trước khi bình phương.',
            `(${u} − ${x})² = (${u-x})² = ${a*a}. Đổi thứ tự hai điểm cho cùng bình phương.`],
          ['Bình phương độ lệch dọc', b*b, 'Làm tương tự với cặp tung độ.',
            `(${v} − ${y})² = ${b}² = ${b*b}. Hai trục cùng đơn vị nên có thể cộng hai bình phương.`],
          ['Khoảng cách AB', d, 'Lấy căn bậc hai của tổng hai kết quả.',
            `AB = √(${a*a} + ${b*b}) = √${d*d} = ${d}. Tổng trước khi khai căn là AB².`]
        ]
      }
    }
  },
  {
    title: 'Độ tương tự cosine',
    lesson: '10.2',
    cue: 'Khi so hướng hai vectơ, trước hết tính tổng tích các cặp tọa độ, sau đó loại ảnh hưởng của độ dài bằng chuẩn Euclid.',
    formula: 'cos(X, Y) = (X · Y) / (‖X‖₂ × ‖Y‖₂). Tích vô hướng bằng tổng xᵢyᵢ.',
    pitfall: 'Giữ dấu khi nhân tọa độ. Hai vectơ ngược hướng có cosine âm. Nếu một vectơ bằng 0 thì mẫu số bằng 0.',
    make(n, inverse) {
      const k = 1 + Math.floor(n / 4), x = 3*k, y = 4*k, len = 5*k
      const [u, v] = [[4, 3], [-4, 3], [3, -4], [-3, 4]][n % 4]
      const dot = x*u + y*v, cos = dot / (len * 5), scale = String(cos).replace('.', ',')
      const data = `X = (${x}, ${y}), Y = (${u}, ${inverse ? 't' : v}). Dùng chuẩn Euclid.`
      if (inverse) return {
        given: `${data} Biết ‖Y‖₂ = 5 và cosine chính xác bằng ${scale}. Khôi phục tọa độ t có dấu.`,
        steps: [
          ['Tích hai độ dài', len*5, 'Tính độ dài X rồi nhân với độ dài đã biết của Y.',
            `‖X‖₂ = √(${x*x} + ${y*y}) = ${len}. Tích hai độ dài bằng ${len} × 5 = ${len*5}.`],
          ['Tích vô hướng X · Y', dot, 'Nhân cosine đã cho với mẫu số trong công thức.',
            `X · Y = ${scale} × ${len*5} = ${dot}. Giữ nguyên dấu của cosine vì hai chuẩn đều dương.`],
          ['Đóng góp của cặp tọa độ thứ hai', y*v, 'Trừ tích hai tọa độ đầu khỏi tích vô hướng.',
            `${y} × t = ${dot} − ${x} × (${u}) = ${dot} − (${x*u}) = ${y*v}.`],
          ['Tọa độ t của Y', v, 'Chia phần đóng góp vừa tính cho tọa độ thứ hai của X.',
            `t = ${y*v} / ${y} = ${v}. Thử lại được ‖Y‖₂ = √(${u*u} + ${v*v}) = 5.`]
        ]
      }
      return {
        given: `${data} Tính độ tương tự cosine, không đổi sang khoảng cách.`,
        steps: [
          ['Tích vô hướng X · Y', dot, 'Nhân hai hoành độ, nhân hai tung độ rồi cộng các tích có dấu.',
            `${x} × (${u}) + ${y} × (${v}) = ${x*u} + (${y*v}) = ${dot}.`],
          ['Độ dài X', len, 'Bình phương từng tọa độ X rồi lấy căn của tổng.',
            `‖X‖₂ = √(${x}² + ${y}²) = √${len*len} = ${len}.`],
          ['Độ dài Y', 5, 'Cả hai bình phương đều không âm ngay cả khi một tọa độ âm.',
            `‖Y‖₂ = √((${u})² + (${v})²) = √(${u*u} + ${v*v}) = 5.`],
          ['Cosine', cos, 'Chia tích vô hướng cho tích hai chuẩn.',
            `cos(X, Y) = ${dot} / (${len} × 5) = ${scale}. ${dot === 0 ? 'Hai vectơ vuông góc.' : dot < 0 ? 'Góc giữa hai vectơ là góc tù.' : 'Góc giữa hai vectơ là góc nhọn.'}`]
        ]
      }
    }
  },
  {
    title: 'Support, confidence và lift',
    lesson: '4.6',
    cue: 'Đếm số giỏ chứa cả hai mục. Lần lượt so với toàn bộ giỏ, với nhóm thỏa vế trái và với tỉ lệ nền của vế phải.',
    formula: 'support(A ⇒ B) = nAB / N. confidence = nAB / nA. lift = confidence / (nB / N).',
    pitfall: 'Đảo chiều luật làm đổi mẫu số của confidence. Lift dùng tỉ lệ nền của vế phải và có thể lớn hơn 1.',
    make(n, inverse) {
      const both = 6 + n % 5, b = [20, 25, 40, 50][Math.floor(n / 5)]
      const support = both / 100, conf = both / 20, base = b / 100, lift = both * 5 / b
      const f = value => String(value).replace('.', ',')
      const data = 'Trong 100 giỏ, 20 giỏ chứa A. Xét luật A ⇒ B. Mỗi giỏ được tính tối đa một lần cho mỗi tập mục. Nhập tỉ lệ dưới dạng số thập phân.'
      if (inverse) return {
        given: `${data} Biết chính xác confidence = ${f(conf)} và lift = ${f(lift)}. Tìm số giỏ chứa B.`,
        steps: [
          ['Số giỏ chứa cả A và B', both, 'Áp dụng confidence trong nhóm có A.',
            `nAB = nA × confidence = 20 × ${f(conf)} = ${both} giỏ.`],
          ['Tỉ lệ giỏ có B trên toàn bộ giỏ', base, 'Dùng tỉ lệ giỏ chung trong nhóm A rồi chia cho lift.',
            `P(B) = (nAB / nA) / lift = (${both} / 20) / ${f(lift)} = ${f(base)}.`],
          ['Tổng số giỏ có B', b, 'Nhân tỉ lệ nền với số giỏ toàn bộ.',
            `nB = 100 × ${f(base)} = ${b}. Trong đó ${both} giỏ có cả A và ${b-both} giỏ có B mà thiếu A.`]
        ]
      }
      return {
        given: `${data} Có ${b} giỏ chứa B, trong đó ${both} giỏ có cả A. Tính support, confidence và lift.`,
        steps: [
          ['Support của luật', support, 'Mẫu số đếm toàn bộ giỏ, kể cả giỏ thiếu cả hai mục.',
            `Mẫu {A, B} xuất hiện trong ${both} giỏ nên support = ${both} / 100 = ${f(support)}.`],
          ['Confidence của A ⇒ B', conf, 'Giữ tử số, đổi mẫu số sang số giỏ có A.',
            `Trong 20 giỏ có A, ${both} giỏ cũng có B. Confidence = ${both} / 20 = ${f(conf)}.`],
          ['Tỉ lệ nền P(B)', base, 'Tính tần suất B trong toàn bộ giao dịch.',
            `P(B) = ${b} / 100 = ${f(base)}. Đây là mức so sánh trước khi biết A.`],
          ['Lift của luật', lift, 'Chia confidence cho xác suất nền của B.',
            `Lift = ${f(conf)} / ${f(base)} = ${f(lift)}. ${lift > 1 ? 'B xuất hiện nhiều hơn mức nền trong nhóm có A.' : lift < 1 ? 'B xuất hiện ít hơn mức nền trong nhóm có A.' : 'Tỉ lệ B trong nhóm A bằng đúng tỉ lệ nền.'}`]
        ]
      }
    }
  },
  {
    title: 'K-means và SSE sau cập nhật',
    lesson: '5.4',
    cue: 'Gán toàn bộ điểm theo tâm cũ, tính lại trung bình từng cụm rồi đo tổng bình phương sai số với tâm mới và các nhãn vừa gán.',
    formula: 'Ranh giới một chiều = (μ₁ + μ₂) / 2. SSE = Σ(xᵢ − μ của cụm i)². Hai điểm a, b có SSE quanh trung bình bằng (b − a)² / 2.',
    pitfall: 'Không đổi tâm giữa chừng khi đang gán. Phải bình phương từng sai lệch trước khi cộng, vì tổng sai lệch có dấu quanh trung bình luôn bằng 0.',
    make(n, inverse) {
      const a = 1 + n, d = 1 + n % 4, r = 2 + Math.floor(n / 4)
      const b = a + 2*d, c = a + 16, e = c + 2*r
      const mid = a + 9, left = a+d, right = c+r, l = 2*d*d, h = 2*r*r
      const rightStep = ['Tâm mới của cụm phải', right, 'Lấy trung bình hai giá trị phía phải.',
        `Hai điểm ${c} và ${e} cho tâm mới (${c} + ${e}) / 2 = ${right}.`]
      const rightSSE = `(${c} − ${right})² + (${e} − ${right})² = ${r*r} + ${r*r} = ${h}`
      if (inverse) return {
        given: `Sau bước gán K-means một chiều, cụm trái gồm ${a} và t với t > ${a}. Cụm phải gồm ${c} và ${e}. Sau cập nhật hai tâm bằng trung bình, tổng SSE của cả hai cụm là ${l+h}. Tìm t, giữ nguyên nhãn.`,
        steps: [
          rightStep,
          ['SSE cụm phải', h, 'Cộng bình phương hai độ lệch so với tâm mới của cụm phải.',
            `SSE phải = ${rightSSE}.`],
          ['SSE cụm trái', l, 'Tách phần còn thiếu khỏi tổng SSE.',
            `SSE trái = SSE toàn bộ − SSE phải = ${l+h} − ${h} = ${l}.`],
          ['Giá trị t', b, 'Hai điểm cách tâm cùng một khoảng bằng nửa khoảng cách giữa chúng. Lấy nghiệm lớn hơn điểm đã biết.',
            `SSE trái = 2 × ((t − ${a}) / 2)² = ${l}. Suy ra t = ${a} + √(2 × ${l}) = ${a} + ${2*d} = ${b}.`]
        ]
      }
      return {
        given: `Chạy một vòng K-means một chiều trên các điểm ${a}, ${c}, ${b}, ${e}. Tâm ban đầu là ${a} và ${a+18}. Gán theo khoảng cách Euclid gần nhất, hòa chọn trái. Cập nhật tâm bằng trung bình rồi tính SSE trước lần gán tiếp theo.`,
        steps: [
          ['Ranh giới hai tâm ban đầu', mid, 'Tìm điểm cách đều hai tâm trên trục số.',
            `Trung điểm là (${a} + ${a+18}) / 2 = ${mid}. Điểm ở bên trái hoặc đúng mốc được gán cho cụm trái.`],
          ['Số điểm thuộc cụm trái', 2, 'So từng điểm với ranh giới ban đầu.',
            `${a} và ${b} nhỏ hơn ${mid} nên cụm trái có 2 điểm. Còn lại ${c} và ${e} thuộc cụm phải.`],
          ['Tâm mới của cụm trái', left, 'Lấy trung bình các điểm đã gán về bên trái.',
            `Tâm trái = (${a} + ${b}) / 2 = ${left}. Chỉ dùng các điểm dữ liệu, không thêm tâm cũ vào nhóm.`],
          rightStep,
          ['SSE cụm trái', l, 'Bình phương từng độ lệch quanh tâm trái mới và cộng.',
            `SSE trái = (${a} − ${left})² + (${b} − ${left})² = ${d*d} + ${d*d} = ${l}.`],
          ['SSE toàn bộ', l+h, 'Tính thêm phần sai số của cụm phải rồi cộng với phần bên trái.',
            `SSE phải = ${rightSSE}. Tổng SSE = ${l} + ${h} = ${l+h}.`]
        ]
      }
    }
  }
]
