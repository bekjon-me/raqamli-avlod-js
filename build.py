#!/usr/bin/env python3
"""Har bir darsdagi *.config.js dan mustaqil HTML sahifa yig'adi: python3 build.py"""
import pathlib, re
root = pathlib.Path(__file__).parent
tpl = (root / "_engine" / "template.html").read_text(encoding="utf-8")
for cfg in sorted(root.glob("dars-*/*.config.js")):
    src = cfg.read_text(encoding="utf-8")
    title = re.search(r'pageTitle:\s*"([^"]+)"', src).group(1)
    out = cfg.with_name(cfg.name.replace(".config.js", ".html"))
    out.write_text(tpl.replace("%%TITLE%%", title).replace("%%CONFIG%%", src), encoding="utf-8")
    print("✓", out.relative_to(root))
