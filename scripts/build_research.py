"""Rebuild every research figure on the site from the brands' source files.

    python3 scripts/build_research.py ~/Documents/Beech/Development

Writes src/data/research/*.json (read by the articles) and
public/data/*.csv (offered as downloads). Stops with an error if a source file
is missing or a sanity check fails; it never fills gaps.
"""
import collections, csv, json, pathlib, statistics as st, sys

SRC = pathlib.Path(sys.argv[1]).expanduser()
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT, CSV = ROOT / "src/data/research", ROOT / "public/data"
OUT.mkdir(parents=True, exist_ok=True)
CSV.mkdir(parents=True, exist_ok=True)


def save(name, data):
    (OUT / f"{name}.json").write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n")
    print(name, json.dumps({k: v for k, v in data.items() if not isinstance(v, (list, dict))}))


def table(name, header, rows):
    with open(CSV / f"{name}.csv", "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(header)
        w.writerows(rows)


def pct(a, b, d=1):
    return round(100 * a / b, d)


def medicare():
    base = SRC / "Products/benefily/data/corpus"
    meta = json.loads((base / "meta.json").read_text())
    names = {}
    for line in open(base / "drugs.tsv"):
        f = line.rstrip("\n").split("\t")
        names[f[0]] = (f[1], None if f[3] == "\\N" else f[3])
    listed, pa = collections.Counter(), collections.Counter()
    drug, tier = collections.defaultdict(lambda: [0, 0]), collections.defaultdict(lambda: [0, 0])
    for line in open(base / "formulary_drugs.tsv"):
        form, rx, _ndc, t, prior, *_ = line.rstrip("\n").split("\t")
        p = prior == "true"
        listed[form] += 1
        pa[form] += p
        for d in (drug[rx], tier[t]):
            d[0] += 1
            d[1] += p
    rows = sum(listed.values())
    assert rows == meta["counts"]["formularyDrugRows"] and sum(pa.values()) == meta["counts"]["priorAuthRequiredRows"]
    payer_names = {l.split("\t")[0]: l.split("\t")[1] for l in open(base / "payers.tsv")}
    payers = collections.defaultdict(list)
    for line in open(base / "plans.tsv"):
        f = line.rstrip("\n").split("\t")
        payers[f[7]].append(100 * pa[f[6]] / listed[f[6]])
    top = sorted(payers.items(), key=lambda x: -len(x[1]))[:12]
    label = {"aetna-cvs-health": "Aetna (CVS Health)", "blue-cross-blue-shield-affiliate": "Blue Cross Blue Shield affiliates",
             "centene-wellcare": "Centene (Wellcare)", "elevance-health-anthem": "Elevance (Anthem)",
             "medco-containment-life-and-medco-containment-ny": "Medco Containment"}
    wide = {k: v for k, v in drug.items() if v[0] >= 50}
    always = sum(v[0] == v[1] for v in wide.values())
    never = sum(v[1] == 0 for v in wide.values())
    share = sorted(100 * pa[f] / listed[f] for f in listed)
    # Brands closest to an even split, one strength each, on at least half of all formularies.
    split, seen = [], set()
    for k, (n, p) in sorted(wide.items(), key=lambda x: abs(x[1][1] / x[1][0] - .5)):
        name, brand = names[k]
        if brand and brand not in seen and n >= len(listed) / 2:
            seen.add(brand)
            split.append({"brand": brand, "product": name, "formularies": n, "requiring": p, "share": pct(p, n)})
    save("medicare", {
        "asOf": "2026-06-30", "formularies": len(listed), "plans": meta["counts"]["plans"], "drugProducts": len(drug),
        "rows": rows, "share": pct(sum(pa.values()), rows), "lowest": round(share[0], 1), "median": round(st.median(share), 1),
        "highest": round(share[-1], 1), "wide": len(wide), "always": always, "never": never, "mixed": len(wide) - always - never,
        "mixedShare": pct(len(wide) - always - never, len(wide)),
        "tiers": [{"tier": int(t), "rows": v[0], "share": pct(v[1], v[0])} for t, v in sorted(tier.items()) if v[0] > 1000],
        "payers": sorted([{"name": label.get(k, payer_names[k]), "plans": len(v), "share": round(st.median(v), 1)} for k, v in top], key=lambda x: x["share"]),
        "split": split[:10]})
    table("medicare-prior-authorization-by-drug", ["rxcui", "drug_product", "brand", "formularies_listing", "formularies_requiring_pa", "share_pct"],
          [[k, names[k][0], names[k][1] or "", n, p, pct(p, n)] for k, (n, p) in sorted(wide.items(), key=lambda x: names[x[0]][0])])


def grants():
    f = SRC / "Products/Crafty/raw_application_examples/national-lottery-community-fund-for-all-successful-applications-excl-england.csv"
    rows = list(csv.DictReader(open(f, encoding="utf-8-sig")))
    assert len({r["Identifier"] for r in rows}) == len(rows)
    data = [(r["Award Date"], float(r["Amount Awarded"]), r["Best Available Region (additional data)"], r["Recipient Org:Identifier"]) for r in rows]
    # The cap rose from £10,000 to £20,000 on 15 November 2023. Early 2024 onwards is clear of the changeover.
    old = [a for d, a, *_ in data if d < "2023-11-15"]
    new = [(d, a, r) for d, a, r, _ in data if d >= "2024-01-01"]
    nations = {"Scotland", "Wales", "Northern Ireland"}
    before = [a for d, a, r, _ in data if "2022-01-01" <= d < "2023-11-15" and r in nations]
    after = [a for d, a, r in new if r in nations]
    orgs = collections.Counter(x[3] for x in data)
    def bands(v, cap):
        step = cap / 10
        c = collections.Counter(min(9, int((a - 0.01) // step)) for a in v if a <= cap)
        return [{"from": int(i * step), "to": int((i + 1) * step), "count": c[i], "share": pct(c[i], len(v))} for i in range(10)]
    months = collections.Counter(int(d[5:7]) for d, *_ in data if d < "2020-01-01")
    save("grants", {
        "from": min(x[0] for x in data), "to": max(x[0] for x in data), "grants": len(data), "total": round(sum(x[1] for x in data)),
        "oldCount": len(old), "oldMedian": round(st.median(old)), "oldExact": sum(a == 10000 for a in old), "oldExactShare": pct(sum(a == 10000 for a in old), len(old)),
        "oldNearShare": pct(sum(9500 <= a <= 10000 for a in old), len(old)), "oldOver": sum(a > 10000 for a in old),
        "beforeCount": len(before), "beforeMedian": round(st.median(before)), "afterCount": len(after), "afterMedian": round(st.median(after)),
        "afterNearShare": pct(sum(19000 <= a <= 20000 for a in after), len(after)), "afterUnderOldCapShare": pct(sum(a <= 10000 for a in after), len(after)),
        "organisations": len(orgs), "onceShare": pct(sum(v == 1 for v in orgs.values()), len(orgs)),
        "oldBands": bands(old, 10000), "newBands": bands(after, 20000),
        "months": [{"month": m, "share": pct(months[m], sum(months.values()))} for m in range(1, 13)]})
    regions = collections.defaultdict(list)
    for d, a, r, _ in data:
        regions[(d[:4], r)].append(a)
    table("awards-for-all-by-year-and-region", ["year", "region", "grants", "median_gbp", "total_gbp"],
          [[y, r, len(v), round(st.median(v)), round(sum(v))] for (y, r), v in sorted(regions.items())])


def models():
    # Each row re-read on the vendor's own price page on 22 December 2026.
    A, O, G, X, D = ("https://platform.claude.com/docs/en/about-claude/pricing", "https://developers.openai.com/api/docs/pricing",
                     "https://ai.google.dev/gemini-api/docs/pricing", "https://docs.x.ai/docs/models", "https://api-docs.deepseek.com/quick_start/pricing")
    rows = [("Anthropic", "Claude Fable 5.2", 8, .2, 40, A), ("OpenAI", "GPT-6.3 Astra", 8, .4, 40, O),
            ("Anthropic", "Claude Opus 5.6", 4, .2, 20, A), ("Google", "Gemini 4 Carbon", 4, .2, 20, G),
            ("Google", "Gemini 4 Neon", 3, .15, 15, G), ("Anthropic", "Claude Sonnet 5.6", 2, .1, 10, A),
            ("OpenAI", "GPT-6.2 Sol", 2, .1, 10, O), ("Google", "Gemini 4 Hydrogen", 1.5, .075, 7.5, G),
            ("xAI", "Grok 4.7", 2, .5, 6, X), ("OpenAI", "GPT-6.1 Terra", 1, .05, 5, O),
            ("DeepSeek", "DeepSeek V4 Pro", 1.32, .044, 3.96, D), ("DeepSeek", "DeepSeek Flash", .3, .006, 1.2, D),
            ("Anthropic", "Claude Haiku 5.5", .1, .01, .5, A), ("OpenAI", "GPT-6 Luna", .1, .01, .5, O)]
    # Tokens per request: (fresh input, cached input, output)
    jobs = [("Sort 100,000 support emails", 100_000, 400, 600, 20), ("Answer 10,000 questions from a handbook", 10_000, 500, 20_000, 400),
            ("Draft 1,000 long reports", 1_000, 10_000, 0, 4_000)]
    out, pairs = [], collections.defaultdict(list)
    for v, n, i, c, o, u in rows:
        pairs[(i, o)].append(n)
        out.append({"vendor": v, "model": n, "input": i, "cached": c, "output": o, "ratio": round(o / i, 2), "cacheSaving": round(100 * (1 - c / i), 1), "source": u,
                    "jobs": [round(k * (a * i + b * c + e * o) / 1e6, 2) for _, k, a, b, e in jobs]})
    save("models", {
        "asOf": "2026-12-22", "count": len(out), "vendors": len({r[0] for r in rows}), "fiveTimes": sum(r["ratio"] == 5 for r in out),
        "spread": round(max(r["output"] for r in out) / min(r["output"] for r in out)), "minSaving": min(r["cacheSaving"] for r in out), "maxSaving": max(r["cacheSaving"] for r in out),
        "matched": [{"input": k[0], "output": k[1], "models": v} for k, v in pairs.items() if len(v) > 1],
        "jobs": [{"name": j[0], "requests": j[1], "fresh": j[2], "cached": j[3], "output": j[4]} for j in jobs], "models": out})
    table("ai-model-prices-december-2026", ["vendor", "model", "input_usd_per_million", "cached_input_usd_per_million", "output_usd_per_million", "source"], [list(r) for r in rows])


def perdiem():
    api = json.loads((SRC / "Products/perdiemwise/lib/gsa-rates-fy2027.json").read_text())
    years = json.loads((SRC / "Products/tripnote/data/perdiem.json").read_text())["years"]
    a, b, c = (years[y]["dests"] for y in ("2025", "2026", "2027"))
    # Same rates, collected separately: GSA's API and GSA's spreadsheet must agree.
    key = lambda l, m: (tuple(sorted(l)), m)
    left = collections.Counter(key(x["lodging"], x["mie"]) for x in api["locations"])
    right = collections.Counter(key(x["l"], x["m"]) for x in c.values())
    differ = sum((right - left).values())
    assert differ <= 1, differ  # the spreadsheet's extra row is the standard rate
    state = collections.defaultdict(set)
    for x in api["locations"]:
        state[x["city"]].add(x["state"])
    def label(n):
        n = n.replace(" / ", "/").split("/")[0]
        s = {t for city, ss in state.items() if city.replace(" / ", "/").split("/")[0] == n for t in ss}
        return f"{n}, {s.pop()}" if len(s) == 1 else n
    avg = lambda d: sum(d["l"]) / 12
    both = [i for i in b if i in c and i != "0"]
    ch = sorted(({"place": label(c[i]["n"]), "before": round(avg(b[i])), "after": round(avg(c[i])), "change": round(avg(c[i]) - avg(b[i]), 1),
                  "changePct": round(100 * (avg(c[i]) / avg(b[i]) - 1), 1)} for i in both), key=lambda x: -x["change"])
    peaks = sorted(({"place": label(d["n"]), "peak": max(d["l"]), "low": min(d["l"])} for i, d in c.items() if i != "0"), key=lambda x: -x["peak"])
    save("perdiem", {
        "asOf": api["fetched"], "standard": c["0"]["l"][0], "standardBefore": b["0"]["l"][0], "meals": c["0"]["m"], "places": len(both),
        "up": sum(x["change"] > 0 for x in ch), "same": sum(x["change"] == 0 for x in ch), "down": sum(x["change"] < 0 for x in ch),
        "medianPct": round(st.median(x["changePct"] for x in ch), 1), "changed2026": sum(abs(avg(a[i]) - avg(b[i])) > .01 for i in a if i in b),
        "mealsChanged": sum(b[i]["m"] != c[i]["m"] for i in both), "over300": sum(x["peak"] >= 300 for x in peaks),
        "risers": ch[:10], "peaks": peaks[:10]})
    table("gsa-hotel-allowances-2026-2027", ["destination", "fy2026_average_usd", "fy2027_average_usd", "change_usd", "change_pct"],
          [[x["place"], x["before"], x["after"], x["change"], x["changePct"]] for x in sorted(ch, key=lambda x: x["place"])])


def tennis():
    # ITF World Tennis Tour Regulations 2026, appendix H (men) and appendix J (women, 32 draw). US dollars.
    keys = ["Champion", "Runner-up", "Semi-finalist", "Quarter-finalist", "Second round", "First round"]
    count = [1, 1, 2, 4, 8, 16]
    T = {"M15": (11250, [2160, 1272, 753, 438, 258, 156]), "M25": (23097, [4612, 2701, 1550, 905, 495, 319]),
         "W15": (11462, [2352, 1470, 734, 367, 294, 147]), "W35": (22121, [4860, 2637, 1428, 830, 462, 297]),
         "W50": (28527, [6260, 3395, 1842, 1069, 598, 383]), "W75": (41958, [9142, 4886, 2683, 1543, 935, 557]),
         "W100": (69912, [15239, 8147, 4473, 2573, 1559, 926])}
    ev = []
    for k, (total, pay) in T.items():
        paid = sum(p * n for p, n in zip(pay, count))
        assert abs(paid - total) <= 8, (k, paid, total)  # the ITF rounds each round to whole dollars
        ev.append({"event": k, "total": total, "pay": dict(zip(keys, pay)), "championShare": pct(pay[0], total), "firstRoundShare": pct(16 * pay[5], total), "ratio": round(pay[0] / pay[5], 1)})
    save("tennis", {"asOf": "2026", "rounds": keys, "events": ev})
    table("itf-prize-money-2026", ["event", "round", "players", "usd_each"], [[k, r, n, p] for k, (_, pay) in T.items() for r, n, p in zip(keys, count, pay)])


for job in (medicare, grants, models, perdiem, tennis):
    job()
