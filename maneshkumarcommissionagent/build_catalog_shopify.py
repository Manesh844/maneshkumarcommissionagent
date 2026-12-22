#!/usr/bin/env python3
"""
Rebuild catalog.js from the Shopify-format CSV export in ../csvfiles/
(shopify_products_part_1.csv .. part_4.csv).

Owner rules (2026-12-22):
  - REPLACE the whole catalog with the new CSV products (no merge with the old WooCommerce catalog).
  - Prices EXACTLY as in the CSV `Variant Price` column — no markup, no calibration, no discount math.
  - The new CSV has NO Categories column, so category is auto-assigned from keywords
    in Title (weighted highest) + Handle + Body + short Product Tags text.
  - `Store` column is kept as the supplier/store field (it is NOT a category).

CSV shape (one row per variant/image, grouped by Handle):
  Handle, Title, Body (HTML), Product Tags, Published,
  Option1 Name, Option1 Value, Variant Price,
  Image Src, Image Position, Store, Status, Weight

Output schema matches what app.js norm() expects:
  id, name, cat, catLabel, emoji, cost, price, img, gal, desc, short,
  stock, store, vars[{la,pr}], tags, g, c, t, m, new

Notes:
  - cost = price, because the CSV carries no cost column (same convention as the
    old data/parse_part.py). Admin can edit cost later in the panel.
  - stock = 60 for every active/published product (no inventory column in CSV;
    old pipeline used 60 for in-stock items). Status != active or Published != True -> 0.
  - vars: distinct Option1 Values with their exact CSV prices. A single distinct
    option is dropped (it is just the default variant, forcing a picker for one
    choice only blocked checkout).
  - Product Tags in this export mostly contain description prose, not tags, so it is
    only kept in `tags` when it looks like a short label (<= 60 chars).
"""
import csv
import glob
import html
import json
import os
import re
import sys
from collections import Counter, OrderedDict

HERE = os.path.dirname(os.path.abspath(__file__))
REPO_ROOT = os.path.dirname(HERE)
CSV_GLOB = os.path.join(REPO_ROOT, "csvfiles", "shopify_products_part_*.csv")
OUT_CATALOG = os.path.join(HERE, "catalog.js")
OUT_SUMMARY = os.path.join(HERE, "catalog_summary.json")

# ---------------------------------------------------------------- categories
# (slug, label, emoji, keywords) — keyword hit in Title/Handle counts 3,
# in Body/Tags counts 1. First match wins ties, so order = priority.
CATEGORIES = [
    ("automotive", "Automotive", "🚗", [
        "car ", "cars ", " car ", "automotive", "vehicle", "motorcycle", "motorbike",
        "bike ", "bicycle", "tyre", "tire", "steering", "dashboard", "windshield",
        "wiper", "headlight", "tail light", "license plate", "auto ", "truck ",
        "accelerator", "brake ", "engine", "gear ", "scooter", "helmet", "foot pump",
        "air pump", "inflator", "vacuum cleaner for car",
    ]),
    ("electronics-appliances", "Electronics & Appliances", "📱", [
        "earbud", "earphone", "headphone", "headset", "bluetooth", "speaker",
        "charger", "charging", "cable", "usb", "phone ", "mobile", "smartphone",
        "tablet", "laptop", "computer", "keyboard", "mouse", "monitor", "camera",
        "led light", "led bulb", "lamp", "light bulb", "night bulb", "fan ",
        "humidifier", "air purifier", "water purifier", "electric", "electronic",
        "gadget", "power bank", "battery", "socket", "extension", "wireless",
        "microphone", "tripod", "ring light", "vlogging", "projector", "tv ",
        "television", "iron ", "kettle", "toaster", "blender", "juicer", "mixer",
        "grinder", "coffee maker", "air fryer", "microwave", "washing machine",
        "vacuum", "massager machine", "hair dryer", "trimmer", "shaver", "clipper",
        "cctv", "security camera", "router", "wifi", "hard disk", "ssd", "memory card",
        "pendrive", "calculator", "printer", "scanner",
    ]),
    ("health-beauty", "Health & Beauty", "💄", [
        "beauty", "skincare", "skin care", "cream", "serum", "moisturizer", "lotion",
        "face wash", "facial", "makeup", "lipstick", "mascara", "foundation",
        "concealer", "eyeshadow", "blush", "nail polish", "perfume", "fragrance",
        "shampoo", "conditioner", "hair oil", "hair care", "haircare", "hair serum",
        "soap", "body wash", "sunscreen", "sunblock", "whitening", "bleach",
        "toothpaste", "toothbrush", "tooth", "mouthwash", "dental", "massager",
        "gua sha", "jade roller", "face roller", "trimmer for", "shaver",
        "epilator", "wax", "razor", "ayurvedic", "herbal", "manjan", "medicine",
        "vitamin", "supplement", "weight loss", "slimming", "detox", "oil for hair",
        "beard", "aftershave", "deodorant", "talcum", "powder for face",
    ]),
    ("fashion-apparel", "Fashion & Apparel", "👗", [
        "dress", "kurti", "shalwar", "kameez", "lawn suit", "unstitched", "abaya",
        "hijab", "burqa", "saree", "lehenga", "shirt", "t-shirt", "tshirt", "hoodie",
        "jacket", "sweater", "cardigan", "trouser", "pants", "jeans", "shorts",
        "skirt", "leggings", "socks", "underwear", "bra ", "panty", "lingerie",
        "bikini", "sleepwear", "nightwear", "nighty", "track suit", "joggers",
        "shoes", "sneakers", "sandals", "slippers", "heels", "flip flop", "chappal",
        "khussa", "peshawari", "boot", "loafers", "handbag", "backpack", "wallet",
        "purse", "clutch", "belt ", "watch strap", "sunglasses", "eyeglasses",
        "cap ", "hat ", "beanie", "gloves", "scarf", "shawl", "dupatta", "tie ",
        "suit for men", "blazer", "waistcoat", "kurta", "shalwar kameez",
    ]),
    ("home-living", "Home & Living", "🏠", [
        "home decor", "wall art", "wall decor", "photo tile", "frame", "poster",
        "painting", "wall clock", "clock", "lamp", "candle", "vase", "flower pot",
        "plant pot", "bedsheet", "bed sheet", "bedding", "pillow", "cushion",
        "blanket", "quilt", "mattress", "sofa", "chair", "table", "desk", "bed ",
        "wardrobe", "cabinet", "shelf", "organizer", "storage box", "storage bag",
        "bathroom", "toilet", "shower", "towel", "bath mat", "kitchen", "cooking",
        "cookware", "utensil", "spatula", "knife", "cutting board", "bottle",
        "flask", "tumbler", "mug", "cup ", "plate", "bowl", "jar", "container",
        "dustbin", "broom", "mop", "cleaner", "cleaning", "detergent", "laundry",
        "iron board", "hanger", "curtain", "carpet", "rug ", "mat ", "door mat",
        "mosquito", "insect", "repellent", "humidifier", "diffuser", "aroma",
        "prayer mat", "janamaz", "extension board", "bulb", "tape", "glue",
    ]),
    ("islamic-cultural", "Islamic & Cultural", "🕌", [
        "islamic", "muslim", "quran", "koran", "prayer mat", "janamaz", "tasbeeh",
        "beads", "sejadah", "sajjada", "ramadan", "eid ", "hajj", "umrah", "kaaba",
        "mosque", "allah", "prophet", "hadith", "dua", "attar", "oud ", "bukhoor",
        "incense", "miswak", "topi ", "prayer cap",
    ]),
    ("toys-games", "Toys & Games", "🧸", [
        "toy", "game", "puzzle", "play ", "kids game", "remote control car",
        "rc car", "drone", "action figure", "doll", "teddy", "soft toy", "plush",
        "building block", "lego", "board game", "card game", "chess", "ludo",
        "yo-yo", "kite ", "bubble", "water gun", "nerf", "squishy", "fidget",
        "spinner", "piggy bank", "money box",
    ]),
    ("baby-kids-accessories", "Baby & Kids Accessories", "🧒", [
        "baby", "kids", "kid ", "children", "child ", "toddler", "newborn",
        "diaper", "nappy", "sippy", "feeding bottle", "pacifier", "stroller",
        "crib", "cot ", "baby clothes", "kids wear", "school bag", "lunch box for",
        "water bottle for kids", "hair clip for girls", "kids shoe",
    ]),
    ("pets-animals", "Pets & Animals", "🐾", [
        "pet ", "dog ", "cat ", "puppy", "kitten", "animal", "fish tank",
        "aquarium", "bird cage", "hamster", "rabbit", "pet food", "leash",
        "collar for dog", "litter",
    ]),
    ("books-stationery", "Books & Stationery", "📚", [
        "book", "novel", "notebook", "diary", "register", "stationery", "pen ",
        "pencil", "eraser", "sharpener", "ruler", "file cabinet", "folder",
        "binder", "stapler", "tape dispenser", "desk organizer", "study table",
        "educational", "learning", "abc", "alphabets", "drawing", "coloring",
        "sketch", "paint set", "art set", "calligraphy",
    ]),
    ("tools-diy", "Tools & DIY", "🔧", [
        "tool", "drill", "screwdriver", "hammer", "wrench", "pliers", "saw ",
        "repair", "diy", "hardware", "nails", "screws", "tape measure",
        "level ", "ladder", "paint brush", "spray paint", "glue gun", "wire ",
        "cutter", "scissor", "sewing", "thread", "needle", "button", "zipper",
        "embroidery", "knitting", "crochet", "craft",
    ]),
    ("travel-outdoor", "Travel & Outdoor", "🎒", [
        "travel", "camping", "hiking", "outdoor", "tent", "sleeping bag",
        "backpack", "trekking", "fishing", "waterproof bag", "raincoat",
        "umbrella", "swimming", "gym", "fitness", "yoga", "exercise", "workout",
        "dumbbell", "resistance band", "skipping rope", "sports", "cricket",
        "football", "badminton", "tennis", "bicycle pump", "luggage", "suitcase",
        "travel bag", "duffel",
    ]),
    ("events-gifting", "Events & Gifting", "🎁", [
        "gift", "birthday", "wedding", "party", "balloon", "decoration for party",
        "banner for", "anniversary", "baby shower", "bridal", "greeting card",
        "wrapping", "hamper", "bouquet", "cake topper",
    ]),
    ("groceries", "Groceries", "🛒", [
        "grocery", "food item", "snacks", "biscuits", "chocolate", "candy",
        "dry fruit", "dates ", "honey", "jam ", "sauce", "spice", "masala",
        "tea ", "coffee ", "oil for cooking", "ghee", "flour", "rice ", "atta",
    ]),
]

CATEGORY_INDEX = [(slug, label, emoji, kws) for slug, label, emoji, kws in CATEGORIES]
OTHER = ("other", "Other", "📦")


def clean_text(x):
    """Strip HTML -> plain text (same intent as app.js cleanDesc)."""
    if not x:
        return ""
    x = html.unescape(x)
    x = re.sub(r"(?is)<(script|style)\b.*?>.*?</\1>", " ", x)
    x = re.sub(r"(?i)<br\s*/?>", "\n", x)
    x = re.sub(r"(?i)</(p|div|li|tr|h\d)>", "\n", x)
    x = re.sub(r"<[^>]+>", " ", x)
    x = html.unescape(x)
    x = x.replace("\r", "")
    x = re.sub(r"[ \t]+", " ", x)
    x = re.sub(r"\n{3,}", "\n\n", x)
    return x.strip()


def handle_words(handle):
    return re.sub(r"[^a-z0-9]+", " ", (handle or "").lower()).strip()


def categorize(title, handle, body, tags_text):
    t = " " + re.sub(r"\s+", " ", (title or "").lower()) + " "
    h = " " + handle_words(handle) + " "
    b = " " + re.sub(r"\s+", " ", (body or "").lower())[:4000] + " "
    g = " " + re.sub(r"\s+", " ", (tags_text or "").lower())[:500] + " "
    best, best_score = OTHER, 0
    scores = {}
    for slug, label, emoji, kws in CATEGORY_INDEX:
        score = 0
        for kw in kws:
            if kw in t:
                score += 3
            if kw in h:
                score += 2
            if kw in b:
                score += 1
            if kw in g:
                score += 1
        scores[slug] = score
        if score > best_score:  # strictly greater: earlier (priority) category wins ties
            best, best_score = (slug, label, emoji), score
    return best, scores


def parse_price(raw):
    raw = (raw or "").strip().replace(",", "")
    if not raw:
        return 0
    try:
        return int(round(float(raw)))
    except ValueError:
        m = re.search(r"\d+(?:\.\d+)?", raw)
        return int(round(float(m.group(0)))) if m else 0


def main():
    csv_paths = sorted(glob.glob(CSV_GLOB))
    if not csv_paths:
        sys.exit("No CSV files found at " + CSV_GLOB)

    products = OrderedDict()  # handle -> accumulator, first-seen order

    for path in csv_paths:
        with open(path, encoding="utf-8-sig", newline="") as fh:
            for row in csv.DictReader(fh):
                handle = (row.get("Handle") or "").strip()
                if not handle:
                    continue
                acc = products.get(handle)
                if acc is None:
                    acc = {
                        "handle": handle, "title": "", "body": "", "tags_raw": "",
                        "store": "", "status": "", "published": "",
                        "prices": [], "opts": {}, "images": {},  # pos -> src
                    }
                    products[handle] = acc
                title = (row.get("Title") or "").strip()
                if title:
                    acc["title"] = title
                body = row.get("Body (HTML)") or ""
                if len(body) > len(acc["body"]):
                    acc["body"] = body
                tags = (row.get("Product Tags") or "").strip()
                if tags and len(tags) > len(acc["tags_raw"]):
                    acc["tags_raw"] = tags
                store = (row.get("Store") or "").strip()
                if store:
                    acc["store"] = store
                if (row.get("Status") or "").strip():
                    acc["status"] = (row.get("Status") or "").strip()
                if (row.get("Published") or "").strip():
                    acc["published"] = (row.get("Published") or "").strip()

                price = parse_price(row.get("Variant Price"))
                if price > 0:
                    acc["prices"].append(price)

                opt_name = (row.get("Option1 Name") or "").strip()
                opt_val = (row.get("Option1 Value") or "").strip()
                if opt_val and price > 0:
                    # keep the option-name only when a handle mixes several option names
                    acc["opts"].setdefault("_names", set()).add(opt_name.lower())
                    key = (opt_name.lower(), opt_val.lower())
                    # first-seen display label wins; exact CSV price is authoritative
                    if key not in acc["opts"]:
                        acc["opts"][key] = {"name": opt_name, "val": opt_val, "pr": price}

                src = (row.get("Image Src") or "").strip()
                if src:
                    raw_pos = (row.get("Image Position") or "").strip()
                    try:
                        pos = int(float(raw_pos)) if raw_pos else 0
                    except ValueError:
                        pos = 0
                    # rows repeat the same image at several positions: keep earliest spot
                    if src not in acc["images"].values():
                        acc["images"][pos if pos else max(acc["images"].keys(), default=0) + 1] = src

    out = []
    cat_counter = Counter()
    with_vars = 0
    with_image = 0
    skipped = 0

    for handle, acc in products.items():
        # ---- price: exact CSV Variant Price, no markup (owner rule) ----
        names = acc["opts"].pop("_names", set()) if "_names" in acc["opts"] else set()
        opt_items = list(acc["opts"].values())
        if opt_items:
            base_price = min(o["pr"] for o in opt_items)
        elif acc["prices"]:
            base_price = acc["prices"][0]
        else:
            skipped += 1
            continue

        vars_list = []
        if len(opt_items) > 1:
            multi_name = len(names) > 1
            seen = set()
            for o in opt_items:
                label = ("%s: %s" % (o["name"], o["val"])) if multi_name else o["val"]
                key = (label.lower(), o["pr"])
                if key in seen:
                    continue
                seen.add(key)
                vars_list.append({"la": label[:160], "pr": int(o["pr"])})
            vars_list.sort(key=lambda v: (v["pr"], v["la"].lower()))
            if len(vars_list) == 1:
                vars_list = []
                base_price = acc["prices"][0] if acc["prices"] else base_price
        if vars_list:
            with_vars += 1

        # ---- images in Position order ----
        imgs = [acc["images"][p] for p in sorted(acc["images"].keys())]
        img = imgs[0] if imgs else ""
        gal = imgs[1:9]  # gallery cap 8 (speed: smaller catalog.js)
        if img:
            with_image += 1

        desc = clean_text(acc["body"])
        # short = first meaningful sentence-ish chunk, capped (UI uses it in meta/cards)
        short_src = re.sub(r"\s+", " ", desc).strip()
        short = short_src[:140]

        tags_text = acc["tags_raw"] if len(acc["tags_raw"]) <= 500 else acc["tags_raw"][:500]
        (slug, label, emoji), _scores = categorize(acc["title"], handle, desc, tags_text)
        cat_counter[label] += 1

        tags_list = []
        if 0 < len(acc["tags_raw"]) <= 60:
            tags_list = [t.strip() for t in re.split(r"[,;]", acc["tags_raw"]) if t.strip()][:8]

        active = acc["status"].lower() == "active"
        published = acc["published"].lower() == "true"
        stock = 60 if (active and published) else 0

        out.append({
            "id": handle,
            "name": re.sub(r"\s+", " ", acc["title"]).strip() or handle,
            "cat": slug,
            "catLabel": label,
            "emoji": emoji,
            "cost": int(base_price),
            "price": int(base_price),
            "img": img,
            "desc": desc[:1000],  # cap for speed (smaller catalog.js)
            "short": short,
            "stock": stock,
            "store": acc["store"],
            "gal": gal,
            "vars": vars_list,
            "tags": tags_list,
            "g": 0, "c": 0, "t": 0, "m": 0,
            "new": 1,
        })

    header = ("/* Auto-generated from Shopify CSV export (csvfiles/shopify_products_part_*.csv) "
              "by build_catalog_shopify.py. Prices are EXACTLY the CSV Variant Price — do not edit by hand. */\n")
    with open(OUT_CATALOG, "w", encoding="utf-8") as fh:
        fh.write(header)
        fh.write("window.NUKTO_CATALOG=")
        json.dump(out, fh, ensure_ascii=False, separators=(",", ":"))
        fh.write(";\nwindow.NUKTA_CATALOG=window.NUKTO_CATALOG; /* legacy alias (old cached index.html) */\n")

    summary = {
        "total_products": len(out),
        "source": "csvfiles/shopify_products_part_1..4.csv (Shopify export, grouped by Handle)",
        "price_rule": "exact CSV Variant Price, no markup",
        "skipped_no_price": skipped,
        "with_image": with_image,
        "with_variants": with_vars,
        "by_category": dict(cat_counter.most_common()),
    }
    with open(OUT_SUMMARY, "w", encoding="utf-8") as fh:
        json.dump(summary, fh, ensure_ascii=False, indent=2)
        fh.write("\n")

    print("products:", len(out), "| with_image:", with_image, "| with_variants:", with_vars, "| skipped:", skipped)
    for label, n in cat_counter.most_common():
        print("  %-32s %d" % (label, n))
    print("catalog.js:", OUT_CATALOG)
    print("summary:", OUT_SUMMARY)


if __name__ == "__main__":
    main()
