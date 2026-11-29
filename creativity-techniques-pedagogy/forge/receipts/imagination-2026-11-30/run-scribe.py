"""Run one grounded paragraph per call; preserve raw local-model drafts."""
from pathlib import Path
import json, subprocess, uuid, sys

HERE = Path(__file__).resolve().parent
MEMORY = Path('/Users/ruvebal/src/deviac/fine-tuning/thessia-tuning-memory')
WRAPPER = '/Users/ruvebal/src/deviac/fine-tuning/scripts/thessia_generate.py'
slug = sys.argv[1]
records = []
for i, (heading, claim, cite, coat, node) in enumerate(json.loads((HERE / f'{slug}-ideas.json').read_text()), 1):
    record = MEMORY / f'2026-11-28-{str(uuid.uuid4())[:8]}-ct-{slug}-idea{i}'
    record.mkdir(parents=True)
    db = next(Path('/Users/ruvebal/ahmes-library/scholar/documents').glob(f'*{coat}/extract/extraction.db'))
    import sqlite3
    con = sqlite3.connect(f'file:{db}?mode=ro', uri=True)
    source = con.execute('SELECT markdown_content FROM fission_node WHERE node_id=?', (node,)).fetchone()[0]
    brief = f'# {heading}\n\nTHESIS: imagination as a deliberate design practice linking U2, U3 and U6.\n\nGROUNDED PATH: {claim}\nVerified public citation: {cite}.\nAhmes: {db}:{node}\nFull node: {source}\n\nATHANOR FINDINGS: See neural-bachelard.json, neural-material.json and neural-chekhov.json in the lesson receipt. DevIAC adds moral imagination as an adjacency, not proof. No direct Chekhov/Bachelard influence established; no measured learning-effect claim.\n'
    prompt = f'Write one English lesson paragraph for third-year design students. Four sentences, labelled [S1] [S2] [S3] [S4]. First: concrete surprising claim. Second: explanation with the supplied real example. Third: an open question. Fourth: a limitation that keeps discussion open. Plain, precise, occasionally lyrical. Do not name rhetorical techniques. No quotations, no invented facts, no citations in output (the editor attaches the verified citation). Do not impersonate an author.\n\n{brief}\nReturn only the four sentences.'
    (record / 'BRIEF.md').write_text(brief)
    (record / 'prompt.md').write_text(prompt)
    (record / 'verbatims.json').write_text('[]\n')
    cmd = ['uv', 'run', '--with', 'ollama', '--with', 'pyyaml', 'python', WRAPPER, '--prompt', prompt, '--brief', str(record/'BRIEF.md'), '--out', str(record/'thessia-raw.md'), '--model', 'thessia-scholar-v3', '--num-predict', '512', '--expected-sentences', '4']
    with (record/'generate.log').open('w') as log:
        result = subprocess.run(cmd, stdout=log, stderr=subprocess.STDOUT)
    (record/'provenance.json').write_text(json.dumps({'db':str(db),'node':node,'citation':cite,'heading':heading,'exit_code':result.returncode},indent=2))
    records.append(str(record))
    (HERE/f'{slug}-scribe-records.json').write_text(json.dumps(records,indent=2))
    print(heading, result.returncode, record, flush=True)
