# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import unittest, sys, json, tempfile, zipfile, subprocess
from pathlib import Path
sys.path.insert(0,str(Path('scripts').resolve()))
from production import CLI, verify, fingerprint, arguments

class Queue(unittest.TestCase):
    def test_input(self):
        with self.assertRaises(ValueError):
            arguments({'json':'missing','prompt':'double'},Path.cwd())
        with self.assertRaises(ValueError):
            arguments({'prompt':'story','preset':'bad'},Path.cwd())

    def test_resume(self):
        with tempfile.TemporaryDirectory() as tmp:
            base=Path(tmp)
            queue=base/'jobs.json'
            queue.write_text(json.dumps([dict(id='later',json='later.json'),dict(id='first',json='first.json')]))
            story=json.dumps(dict(characters={'Ani':{}},shots=[dict(duration=.3,world='park',actors=[])]))
            (base/'first.json').write_text(story)
            root=base/'demo'
            def run(*flags):
                result=subprocess.run([sys.executable,CLI,'produce',root,'--queue',queue,*flags],capture_output=True,text=True)
                report=json.loads((root/'report.json').read_text())
                return result.returncode,[r['status'] for r in report['jobs']]
            self.assertEqual(run(),(1,['failed','ready']))
            archive=root/'first/project.zip'
            saved=fingerprint(archive)
            (base/'later.json').write_text(story)
            self.assertEqual(run('--resume'),(0,['ready','reused']))
            self.assertEqual(saved,fingerprint(archive))
            self.assertEqual(verify(archive)['checked'],9)
            (base/'first.json').write_text(story+' ')
            self.assertEqual(run('--resume'),(1,['reused','failed']))
            self.assertEqual(saved,fingerprint(archive))
            with zipfile.ZipFile(archive,'a') as z:z.writestr('unexpected','bad')
            with self.assertRaises(ValueError):verify(archive)

if __name__=='__main__':unittest.main()
