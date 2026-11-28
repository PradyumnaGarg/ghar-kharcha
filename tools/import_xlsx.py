#!/usr/bin/env python3
"""Convert the old Expense Sheet.xlsx into a Ghar Kharcha backup file.

Usage: python3 -I tools/import_xlsx.py "<Expense Sheet.xlsx>" data/backup.json [--current YYYY-MM]
"""
import datetime
import json
import re
import sys
import zipfile
import xml.etree.ElementTree as ET

M = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
NS = {"m": M}
FIRST_MONTH = (2024, 6)
DEFAULT_BUDGET = 25000


def read_rows(path):
    z = zipfile.ZipFile(path)
    strings = [
        "".join(t.text or "" for t in si.iter("{%s}t" % M))
        for si in ET.fromstring(z.read("xl/sharedStrings.xml")).findall("m:si", NS)
    ]
    sheet = ET.fromstring(z.read("xl/worksheets/sheet1.xml"))
    rows = {}
    for row in sheet.findall("m:sheetData/m:row", NS):
        cells = {}
        for c in row.findall("m:c", NS):
            v = c.find("m:v", NS)
            if v is None or v.text is None:
                continue
            val = strings[int(v.text)] if c.attrib.get("t") == "s" else v.text
            if str(val).strip():
                cells[re.match(r"[A-Z]+", c.attrib["r"]).group()] = str(val).strip()
        if cells:
            rows[int(row.attrib["r"])] = cells
    return rows


def num(text):
    if text is None:
        return None
    try:
        return float(str(text).replace(",", "").strip())
    except ValueError:
        return None


def clean_name(name):
    name = re.sub(r"\s+", " ", name).strip()
    fixes = {
        "dudh": "Dudh",
        "outher exp.": "Other Expenses",
        "outher exp": "Other Expenses",
        "other exp.": "Other Expenses",
        "sip": "SIP",
        "tailor": "Tailor",
        "sahara lic kist": "Sahara LIC Kist",
        "bank loker": "Bank Locker",
        "gardenr exp.": "Gardener Expenses",
        "extra expenses": "Other Expenses",
        "others": "Other Expenses",
        "ghaas": "Grass",
        "grass": "Grass",
        "dawai arvind": "Dawai (Arvind)",
        "sim acvtave kan": "SIM Recharge",
        "manas (alka madical": "Manas (Alka Medical)",
        "jio tv & net": "Jio TV & Net",
        "water bill": "Water Bill",
        "property tax": "Property Tax",
        "cable": "Cable",
        "hospital": "Hospital",
        "books": "Books",
    }
    key = name.lower()
    if key in fixes:
        return fixes[key]
    return name.title() if name.isupper() else name


def fix_date(raw, year, month):
    """Excel stored many dd/mm dates as mm/dd. Return ISO date or ''."""
    if raw is None:
        return ""
    day = None
    serial = num(raw)
    if serial and serial > 40000:
        d = datetime.date(1899, 12, 30) + datetime.timedelta(days=int(serial))
        if d.day == month and d.month != month:
            day = d.month
        elif d.month == month:
            day = d.day
        elif d.day == month:
            day = d.month
    else:
        m = re.match(r"^\s*(\d{1,2})[/\\.-](\d{1,2})", raw)
        if m and int(m.group(2)) == month:
            day = int(m.group(1))
    if not day:
        return ""
    try:
        return datetime.date(year, month, day).isoformat()
    except ValueError:
        return ""


def mode_of(e, g):
    note = (g or "").lower()
    if "phone" in note:
        return "phonepe"
    if "cash" in note:
        return "cash"
    if "online" in note:
        return "online"
    kind = (e or "").lower()
    if kind == "cash":
        return "cash"
    if kind == "online":
        return "online"
    return ""


def main():
    src, out = sys.argv[1], sys.argv[2]
    today = datetime.date.today()
    current = "%04d-%02d" % (today.year, today.month)
    if "--current" in sys.argv:
        current = sys.argv[sys.argv.index("--current") + 1]

    rows = read_rows(src)
    headers = sorted(r for r, c in rows.items() if c.get("B") == "Expense Name")
    months = {}
    uid = 0
    for i, start in enumerate(headers):
        y = FIRST_MONTH[0] + (FIRST_MONTH[1] - 1 + i) // 12
        mo = (FIRST_MONTH[1] - 1 + i) % 12 + 1
        key = "%04d-%02d" % (y, mo)
        end = headers[i + 1] if i + 1 < len(headers) else max(rows) + 1

        budget = DEFAULT_BUDGET
        for r in (start - 1, start - 2):
            for col in ("E", "F"):
                v = num(rows.get(r, {}).get(col))
                if v and v >= 1000:
                    budget = int(v)

        label = " ".join(
            rows.get(r, {}).get(c, "") for r in range(start - 4, start) for c in ("B", "C")
        ).strip()

        items = []
        for r in range(start + 1, end):
            c = rows.get(r)
            if not c or "B" not in c:
                continue
            raw_name = c["B"]
            if "final balance" in raw_name.lower():
                break
            if "bank" in raw_name.lower() and "balance" in raw_name.lower():
                continue
            if raw_name.lower().strip(" .:") in ("total", "starting balance"):
                continue
            if num(raw_name) is not None or re.search(r"20\d\d", raw_name):
                continue
            amount = abs(num(c.get("C")) or 0)
            if amount <= 2:  # -1 / -2 were placeholders to keep formulas alive
                amount = 0
            if key < current:
                paid = amount > 0
            elif key == current:
                paid = amount > 0 and c.get("F") == "1"
            else:
                paid = False
            uid += 1
            items.append(
                {
                    "id": "x%d" % uid,
                    "name": clean_name(raw_name),
                    "amount": int(amount) if amount == int(amount) else amount,
                    "paid": paid,
                    "mode": mode_of(c.get("E"), c.get("G")),
                    "date": fix_date(c.get("A"), y, mo) if paid else "",
                    "note": "",
                    "recurring": True,
                }
            )
        months[key] = {"budget": budget, "items": items, "_label": label, "_row": start}

    # one-off items: anything that did not carry on into the latest month
    last_names = {it["name"] for it in months[max(months)]["items"]}
    for mdata in months.values():
        for it in mdata["items"]:
            it["recurring"] = it["name"] in last_names

    for key in sorted(months):
        mdata = months[key]
        spent = sum(it["amount"] for it in mdata["items"] if it["paid"])
        print(
            "%s row %-4d label=%-22r items=%-2d paid=%-6d budget=%d"
            % (key, mdata.pop("_row"), mdata.pop("_label")[:20], len(mdata["items"]), spent, mdata["budget"])
        )

    backup = {"app": "ghar-kharcha", "v": 1, "budget": DEFAULT_BUDGET, "lang": "en", "months": months}
    with open(out, "w") as f:
        json.dump(backup, f, ensure_ascii=False, indent=1)
    print("wrote", out, "months:", len(months))


if __name__ == "__main__":
    main()
