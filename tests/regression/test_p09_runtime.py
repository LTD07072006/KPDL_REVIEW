from pathlib import Path

def test_p09_runtime_contract():
    s = Path("tools/audit/runtime.py").read_text(encoding="utf8")
    assert "for (let i=0;i<330;i++)" in s
    assert "SITE = Path(sys.argv[1]).resolve()" in s
    assert "reports/v16/QA.md" in s
