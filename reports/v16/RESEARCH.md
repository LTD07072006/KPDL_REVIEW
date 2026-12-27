# V16 research report for P09 targets

**Status at baseline commit** `7d2a7cc5e66540bbf6d6441572f33400f5300b91`  
**Data** `audits/v15/base/bank.json`, normalized-LF SHA-256 `057c651d49304d96dbfc65220bec2a19eda65eb78eee7faad44dd2fd561cc9d6`. No web or source files were edited.

## Results

| ID | Result on original data | P09 disposition |
|---:|---|---|
| 287 | Bag-of-words with vocabulary `[mèo, đuổi, chó]` gives `(1,1,1)` for the original sentence. Reordering words does not change this vector. Replacing `chó` with an out-of-vocabulary token gives `(1,1,0)`. “Add an OOV word always increases dimension” is false because the fixed vocabulary dimension remains 3. | **PASS**, if the replacement task states fixed vocabulary and OOV handling explicitly. Source [scikit-learn feature extraction §8.2.3.1](https://scikit-learn.org/stable/modules/feature_extraction.html#the-bag-of-words-representation), lines 197–223, defines tokenization, counting, and ignoring relative position. |
| 557 | Label sequences `(1,1,2,2,3)` and `(3,3,1,1,2)` match under the bijection `1→3, 2→1, 3→2`, checked at every position. Comparing SSE, cluster count, or sorted sizes is insufficient. | **PASS**, with explicit relabeling/bijection. Official sklearn [adjusted Rand score](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.adjusted_rand_score.html) states identical clusterings are identical up to permutation (line 643). |
| 466 | Original table values are `[1,2,3,5,6,8,11,12,13,14]`. For MinPts=4, ε=2, only 3 is core (`{1,2,3,5}`), and 1,2,5 are border, so cluster size is 4. To make all points one connected DBSCAN cluster, the least integer ε is **3**: at ε=3, 2,3,5,6,8,11,12,13 are core and core-chain connectivity spans all values, while ε=2 leaves 8,11,12,13,14 disconnected/noise. This follows Ester et al., [DBSCAN KDD-96](https://cs.fit.edu/~pkc/classes/ml-internet/papers/ester96kdd-dbscan.pdf#page=2), Definition 1 and density reachability definitions on pp. 226–228. | **PASS** for “least integer ε to merge all” task. |
| 720 | For fixed N=120, n(A)=48, n(B)=60, feasible intersection `x` is `0≤x≤48`. `lift = (x/120)/((48/120)(60/120)) = x/24`, so maximum lift is **2** at x=48. Original x=30 has lift 1.25, and reaching 1.5 requires +6. IBM’s [lift definition](https://www.ibm.com/docs/en/db2/11.1.0?topic=SSEPGG_11.1.0%2Fcom.ibm.im.model.doc%2Fc_lift_in_an_association_rule.htm) defines lift as confidence divided by head support, with independence expected confidence. | **PASS** if rewritten as maximum over feasible integer margins. |
| 918 | `R(p,q)=max{d(p,q),d_k(q)}`. Original table has `d(p,a)=2`, `d_k(a)=6`, `d_k(p)=5`, hence `R(p,a)-R(a,p)=6-5=1`. A sensitivity variant replacing `d_k(a)` by x gives `max(2,x)-5`, with equality at x=5 and first integer value >0 at x=6. The target’s original answer is sound, but varying destination `d_k(a)` must not be confused with varying source `d_k(p)`. | **PASS**, conditional on naming direction. Breunig et al., [LOF SIGMOD 2000](https://www.dbs.ifi.lmu.de/Publikationen/Papers/LOF.pdf#page=3), Definition 5 (PDF p.3, lines 251–255) gives `reach-dist_k(p,o)=max{k-distance(o),d(p,o)}`. |

## Dependency and gaps

P05 style audit flags 557 as S2 due to unequal option length and a single explicit mapping. It flags 287 as S2 due to the universal claim about adding an out-of-vocabulary word. P09 roadmap identifies 466, 720, and 918 as candidate replacements. Original source labels in bank.json point to course PDFs whose pages were not available in this checkout. Therefore the official links above support the concepts, while claims tied to the course’s exact page numbers remain **needs-source** until those PDFs are supplied. No evidence was found that 287’s fixed-vocabulary behavior or 557’s permutation check is blocked.

**Overall** `PASS` for all five concept checks, with the source-page limitation recorded as an issue. No deployment, web edit, or commit was performed.

## Independent review correction

The first draft misstated the ε=2 core set. The correct ε=2 cores are 3, 12 and 13, with 6 and 8 as noise. At ε=3, 14 is also core. The least-integer result ε=3 is unchanged. This correction was checked against the ten values in Q466's table and the DBSCAN definitions cited above.
