# P12 · Nguồn và phép kiểm tra

Mốc Git `182a903e082e8129ecbfd46f23faa435e93845dd`. [Bảng kiểm P04](../../audits/v15/coverage/GUIDE_AUDIT.md) cho biết tên và vị trí các bài cũ. Đợt này bổ sung thao tác cụ thể ngoài tên bài hiện có, ưu tiên đổi quy ước, xét biên và suy ngược. Không suy ra rằng ngân hàng câu hỏi chưa từng nhắc đến chủ đề.

Các tài liệu trực tuyến dưới đây là nguồn cho phương pháp. Số liệu, phản ví dụ và câu tự kiểm tra được tự soạn. Cột PDF là chỉ dẫn đọc thêm theo chủ đề kế thừa từ P04, **chưa đối chiếu trang gốc**. Mã P bắt đầu từ 1, chỉ số tệp trong JSON bắt đầu từ 0. Với chủ đề mở rộng như NDCG và bigram, trang kế thừa chỉ dẫn tới bài nền.

| Mã | Nguồn phương pháp | Kỹ năng và phép kiểm tra | PDF liên quan |
|---|---|---|---|
| L1.6 | [GroupKFold](https://scikit-learn.org/stable/modules/cross_validation.html) | Tách mã khách giữa hai tập. Giao {A,B} và {C} rỗng. | P02 tr. 20–23 |
| L2.8 | [NumPy quantile](https://numpy.org/doc/stable/reference/generated/numpy.quantile.html) | Chỉ số bắt đầu từ 0. 0,75 × 3 = 2,25 cho 11 theo linear. | P03 tr. 64–68 |
| L3.7 | [MinMaxScaler](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.MinMaxScaler.html) | Điểm 1,5 bị chặn thành 1 nên mất khả năng khôi phục duy nhất. | P04 tr. 52 |
| L4.7 | [Spark FPGrowth](https://spark.apache.org/docs/latest/ml-frequent-pattern-mining.html) | Áp dụng ≥ theo đề. Ngưỡng đếm tăng từ 6 lên 7 khi N tăng từ 20 lên 21. | P06 tr. 10–18 |
| L5.9 | [DBSCAN](https://scikit-learn.org/stable/modules/clustering.html) | Thứ tự mở rộng quyết định cụm của điểm biên chung. MinPts tính cả chính điểm. | P07 tr. 50–59 |
| L6.10 | [KNeighborsClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.neighbors.KNeighborsClassifier.html) | Bỏ phiếu nghịch đảo với d dương. 1/(12/7) = 1/3 + 1/4. | P10 tr. 65–66 |
| L6.11 | [roc_curve](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.roc_curve.html) | Đổi ≥ thành > loại hai mẫu cùng điểm, còn TP = 1 và FP = 0. | P10 tr. 22 |
| L7.8 | [Dive into Deep Learning · Padding and Strides](https://d2l.ai/chapter_convolutional-neural-networks/padding-and-strides.html) | Đếm vị trí hợp lệ 0, 2, 4 trên mỗi chiều. | P09 tr. 53–57 |
| L8.7 | [CountVectorizer](https://scikit-learn.org/stable/modules/feature_extraction.html) | Đếm cặp có thứ tự tại từ 1 và 3. | P11 tr. 36–42 |
| L9.6 | [ndcg_score](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.ndcg_score.html) | Dùng mức liên quan trực tiếp, chiết khấu log cơ số 2. Điểm đảo là 0,796708 xấp xỉ 0,797. | P12 tr. 52–58 |
| L10.5 | [SciPy cosine](https://docs.scipy.org/doc/scipy/reference/generated/scipy.spatial.distance.cosine.html) | Hai chặng cộng lại bằng 2 − √2 < 1. | P23 tr. 10–11 |
| L11.3 | [LocalOutlierFactor](https://scikit-learn.org/stable/modules/generated/sklearn.neighbors.LocalOutlierFactor.html) | Ngưỡng minh họa tự đặt. −1,6 < −1,5 nên LOF vượt 1,5. | P13 tr. 597–603 |
| M1.6 | [NumPy mean](https://numpy.org/doc/stable/reference/generated/numpy.mean.html) | Thế ngược (4 + 7 + 10 + 11)/4 = 8. | P03 tr. 52–55 |
| M2.5 | [NumPy quantile](https://numpy.org/doc/stable/reference/generated/numpy.quantile.html) | Trọng số 0,2 × 8 + 0,8 × 10 = 9,6. Chỉ số dưới trả 8. | P03 tr. 64–68 |
| M3.5 | [SciPy expected_freq](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.contingency.expected_freq.html) | Tỷ lệ cột 48/120 = 12/30. | P03 tr. 97–103 |
| M4.4 | [Common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html) | Chỉ học trên ba giá trị quan sát. (2 + 4 + 9)/3 = 5. | P04 tr. 12–19 |
| M5.11 | [MinMaxScaler](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.MinMaxScaler.html) | Đổi xuôi −1 + 2 × (62 − 20)/60 = 0,4. | P04 tr. 52 |
| M6.11 | [SciPy jaccard](https://docs.scipy.org/doc/scipy/reference/generated/scipy.spatial.distance.jaccard.html) | Giao 5 và hợp 10 cho J = 0,5. | P07 tr. 15–16 |
| M7.6 | [Precision and recall](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.precision_recall_fscore_support.html) | 24/40 = 60%, 24/30 = 80%, tổng bốn ô 100. | P10 tr. 15–18 |
| M8.7 | [DecisionTreeClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.tree.DecisionTreeClassifier.html) | (20 × 0,5 − 10 × 0,32 − 10 × 0,32)/100 = 0,036. | P10 tr. 35–38 |
| M9.4 | [Naive Bayes](https://scikit-learn.org/stable/modules/naive_bayes.html) | Hai điểm chưa chuẩn hóa là 0,12 và 0,06. 0,12/0,18 = 2/3. | P10 tr. 55–58 |

[Danh sách bài mới](../../content/lessons/new.json) tăng từ 65 lên 77 mục với 12 câu tự kiểm tra mới trong 11 nhóm. [Ví dụ mới](../../content/examples/new.json) tăng tổng số ví dụ từ 50 lên 59 trong 9 nhóm. Mã mục tính từ 1 trong từng nhóm, nối tiếp dữ liệu cũ.
