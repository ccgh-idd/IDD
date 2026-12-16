"""Refresh impact-data.js, the automatically collected numbers of the Impact section.

Collects partner countries (PubMed), citations (OpenAlex), repositories (GitHub) and
B-IDDE / PING meetings (their websites). Runs every three months through
.github/workflows/update-impact.yml, or by hand:

    pip install json5 pycountry
    python scripts/update_impact.py

Policy documents, committees, conference talks and workshops are maintained by hand in impact.js.
"""
import collections
import datetime
import json
import os
import re
import sys
import time
import unicodedata
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

import json5
import pycountry

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "impact-data.js"
TODAY = datetime.date.today()
# "Last 5 years" starts at the 1 January closest to five years ago
SINCE = TODAY.year - 5 + (TODAY.month > 6)
EUTILS = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/"
MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august",
          "september", "october", "november", "december"]


def get(url, data=None, headers=None):
    for attempt in range(5):
        try:
            request = urllib.request.Request(url, data=data, headers={"User-Agent": "Mozilla/5.0", **(headers or {})})
            with urllib.request.urlopen(request, timeout=90) as response:
                return response.read().decode("utf-8")
        except OSError:
            if attempt == 4:
                raise
            time.sleep(5 * (attempt + 1))


def norm(s):
    s = unicodedata.normalize("NFD", s or "")
    return "".join(c for c in s if not unicodedata.combining(c)).lower()


# ---------- Papers (same team list and rules as publications.js) ----------
def team_names():
    """(last name, first names) of everyone on the team list in publications.js."""
    source = (ROOT / "publications.js").read_text(encoding="utf-8")
    block = re.search(r"const team = \[(.*?)\n\s*\];", source, re.S).group(1)
    return re.findall(r"\['([^']+)', '([^']+)'\]", block)


def team_papers():
    team = team_names()
    names = " OR ".join(f'"{last}, {first}"[fau]' for last, first in team)
    term = f'(Flasche S[au] OR {names}) AND (Charite[ad] OR "London School of Hygiene"[ad])'
    search = json.loads(get(f"{EUTILS}esearch.fcgi?db=pubmed&retmode=json&retmax=2000&term={urllib.parse.quote(term)}"))
    ids = search["esearchresult"]["idlist"]

    def first_name(s):
        return re.split(r"[\s.]", norm(s))[0]

    def is_member(author):
        last = author.findtext("LastName") or ""
        fore = author.findtext("ForeName") or author.findtext("Initials") or ""
        if norm(last) == "flasche":
            return True
        own = re.search("charit|london school of hygiene|lshtm", affiliation_text(author), re.I)
        return bool(own) and any(norm(l) == norm(last) and first_name(f) == first_name(fore) for l, f in team)

    papers = []
    for i in range(0, len(ids), 150):
        body = urllib.parse.urlencode({"db": "pubmed", "retmode": "xml", "id": ",".join(ids[i:i + 150])}).encode()
        for art in ET.fromstring(get(EUTILS + "efetch.fcgi", body)).iter("PubmedArticle"):
            authors = art.findall(".//AuthorList/Author")
            types = {t.text for t in art.iter("PublicationType")}
            if "Published Erratum" in types or not any(is_member(a) for a in authors):
                continue
            year = (art.findtext(".//JournalIssue/PubDate/Year")
                    or (art.findtext(".//JournalIssue/PubDate/MedlineDate") or "0")[:4])
            papers.append({
                "pmid": art.findtext(".//PMID"),
                "year": int(year) if year.isdigit() else 0,
                "title": "".join(art.find(".//ArticleTitle").itertext()).strip().rstrip("."),
                "affiliations": [x.text or "" for a in authors for x in a.iter("Affiliation")],
            })
        time.sleep(0.5)
    return papers


def affiliation_text(author):
    return " ".join(x.text or "" for x in author.iter("Affiliation"))


# ---------- Partner countries ----------
# Patterns where the official name is not enough; None = not counted under that name
SPECIAL = {
    "United Kingdom": r"United Kingdom|\bUK\b|England|Scotland|Northern Ireland|London(?!, (Ontario|ON|Canada))",
    "United States": r"\bUSA?\b|United States(?! Minor)|\bU\.S\.A?",
    "Germany": r"Germany|Deutschland|Berlin",
    "China": r"\bChina\b",
    "Hong Kong": r"Hong Kong",
    "Viet Nam": r"Viet ?[Nn]am",
    "South Korea": r"South Korea|Republic of Korea|\bKorea\b",
    "North Korea": None,
    "The Gambia": r"\bGambia\b",
    "Somaliland": r"Somaliland",
    "Somalia": r"Somalia(?!land)",
    "DR Congo": r"Democratic Republic of (the )?Congo|\bDRC\b",
    "Congo": r"(?<!Democratic )Republic of (the )?Congo",
    "Guinea": r"(?<!New )(?<!Equatorial )\bGuinea\b(?!-)",
    "Georgia": r"Tbilisi",            # otherwise mostly the US state
    "Jersey": None,
    "Mexico": r"(?<!New )\bMexico\b",
    "Türkiye": r"Turkey|Türkiye",
    "Côte d'Ivoire": r"C[oô]te d.Ivoire|Ivory Coast",
    "Czechia": r"Czech",
}
OFFICIAL = {"GB": "United Kingdom", "US": "United States", "VN": "Viet Nam", "KR": "South Korea", "KP": "North Korea",
            "GM": "The Gambia", "CD": "DR Congo", "CG": "Congo", "TR": "Türkiye", "CI": "Côte d'Ivoire", "CZ": "Czechia"}


def country_patterns():
    patterns = dict(SPECIAL)
    for c in pycountry.countries:
        name = OFFICIAL.get(c.alpha_2) or getattr(c, "common_name", c.name).split(",")[0]
        patterns.setdefault(name, r"\b" + re.escape(name) + r"\b")
    return {name: re.compile(p) for name, p in patterns.items() if p}


def partner_places(papers):
    patterns = country_patterns()
    counts = collections.Counter()
    for paper in papers:
        found = set()
        for aff in paper["affiliations"]:
            hits = {name for name, p in patterns.items() if p.search(aff)}
            if "Hong Kong" in hits:
                hits.discard("China")
            if "Somaliland" in hits:
                hits.discard("Somalia")
            found |= hits
        counts.update(found)
    counts.pop("Germany", None)
    return sorted(([n, c] for n, c in counts.items()), key=lambda x: (-x[1], x[0]))


# ---------- Citations ----------
def citations(papers):
    years = collections.Counter({y: 0 for y in range(SINCE, TODAY.year + 1)})
    works = []
    ids = [p["pmid"] for p in papers]
    titles = {p["pmid"]: p["title"] for p in papers}
    for i in range(0, len(ids), 50):
        page = json.loads(get("https://api.openalex.org/works?per-page=100&filter=pmid:" + "|".join(ids[i:i + 50])))
        for w in page["results"]:
            recent = 0
            for c in w["counts_by_year"]:
                if c["year"] in years:
                    years[c["year"]] += c["cited_by_count"]
                    recent += c["cited_by_count"]
            source = (w.get("primary_location") or {}).get("source") or {}
            works.append({"title": titles.get(w["ids"]["pmid"].split("/")[-1], w["title"]), "citations": recent,
                          "journal": source.get("display_name") or "", "year": w["publication_year"],
                          "url": w["doi"] or w["ids"]["pmid"]})
    works.sort(key=lambda w: -w["citations"])
    return {"papers": len(works), "perYear": sorted(years.items()), "top": works[:5]}


# ---------- Repositories ----------
def repositories():
    token = os.environ.get("GITHUB_TOKEN")
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    repos = json.loads(get("https://api.github.com/orgs/ccgh-idd/repos?type=public&per_page=100", headers=headers))
    return sorted(({"name": r["name"], "description": r["description"] or ""} for r in repos
                   if not r["name"].startswith(".")), key=lambda r: r["name"].lower())


# ---------- Meetings ----------
def js_object(url, name):
    source = get(url)
    return json5.loads(re.search(rf"const {name} = (.*?);\s*$", source, re.S).group(1))


def past(year, month):
    """Both websites count a meeting as past from the 15th of its month."""
    return year >= SINCE and datetime.date(year, month, 15) <= TODAY


# Materials that are not linked on the B-IDDE website
EXTRA_LINKS = {"Docker": "https://github.com/ccgh-idd/Docker-Workshop"}


def team_speakers(text, first_names_only=False):
    """Team members named in a speaker field, which may list several people."""
    found = []
    for part in re.split(r",|&|\band\b", text.replace("Kritznar", "Kriznar")):
        words = norm(part).split()
        for last, first in team_names():
            first = first.split()[0]
            if norm(first) in words and (norm(last) in words or (first_names_only and len(words) == 1)):
                found.append(f"{first} {last}")
    return found


def meetings():
    trainings, seminars, talks = [], [], {}

    def add_talk(series, ym, item, title, **kwargs):
        speaker = " and ".join(team_speakers(item.get("speaker", ""), **kwargs))
        title = (title[:1].upper() + title[1:]).rstrip(". ")
        # a talk moved to a later meeting is listed twice: keep the latest date
        key = series, speaker, norm(title)
        if speaker and ym > talks.get(key, {"ym": ""})["ym"]:
            talks[key] = {"ym": ym, "series": series, "speaker": speaker, "title": title}

    for e in js_object("https://bidde.ccgh-idd.de/events.js", "EVENTS_DATA")["events"]:
        month = MONTHS.index(e["month"].lower()) + 1
        if not past(e["year"], month):
            continue
        ym = f"{e['year']}-{month:02d}"
        for item in e.get("seminar") or []:
            add_talk("B-IDDE", ym, item, item.get("topic", ""), first_names_only=True)
        training = e.get("training")
        if training and training["title"].lower() != "tbc":
            trainings.append({"ym": ym, "title": training["title"],
                              "url": training.get("link") or EXTRA_LINKS.get(training["title"], ""),
                              "text": training.get("instructors", "").replace("Kritznar", "Kriznar")})
        else:
            seminars.append(ym)

    ping = []
    for m in js_object("https://ping.ccgh-idd.de/meetings.js", "MEETINGS"):
        match = re.search(r"([A-Za-z]+)\s+(\d{4})", m["date"])
        month = MONTHS.index(match.group(1).lower()) + 1
        if past(int(match.group(2)), month):
            ym = f"{match.group(2)}-{month:02d}"
            ping.append(ym)
            for item in m.get("talks") or []:
                add_talk("PING", ym, item, item.get("title", ""))
    return {"biddeTrainings": sorted(trainings, key=lambda t: t["ym"], reverse=True),
            "biddeSeminars": sorted(seminars, reverse=True), "ping": sorted(ping, reverse=True),
            "talks": sorted(talks.values(), key=lambda t: t["ym"], reverse=True)}


# ---------- Output ----------
def check(new):
    """Stop rather than publish numbers that look like a failed download."""
    sizes = lambda d: {"papers": d["papers"], "places": len(d["places"]), "cited papers": d["citations"]["papers"],
                       "citations": sum(n for _, n in d["citations"]["perYear"]), "repositories": len(d["repos"]),
                       "B-IDDE meetings": len(d["biddeTrainings"]) + len(d["biddeSeminars"]), "PING meetings": len(d["ping"]),
                       "B-IDDE and PING talks": len(d.get("talks", []))}
    now = sizes(new)
    print(f"Since {SINCE}:", now)
    old = {}
    if OUT.exists():
        old = sizes(json.loads(OUT.read_text(encoding="utf-8").split("window.impactData = ", 1)[1].rstrip().rstrip(";")))
    bad = [k for k, v in now.items() if v == 0 or v < 0.6 * old.get(k, 0)]
    if bad:
        sys.exit(f"Not updated, implausible drop in: {', '.join(bad)} (previously {old})")


def main():
    papers = team_papers()
    recent = [p for p in papers if p["year"] >= SINCE]
    data = {"updated": TODAY.isoformat(), "since": SINCE, "papers": len(recent), "places": partner_places(recent),
            "citations": citations(papers), "repos": repositories(), **meetings()}
    check(data)
    OUT.write_text("// Written by scripts/update_impact.py every three months. Do not edit by hand.\n"
                   "window.impactData = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")


if __name__ == "__main__":
    main()
