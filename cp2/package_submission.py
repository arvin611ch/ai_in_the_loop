"""Create a repeatable source/evidence ZIP; omit databases and Git metadata."""
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'cp2' / 'Group15_CP2.zip'


def main():
    files = [ROOT / name for name in (
        'README.md', 'AI_USAGE_GUIDELINES.md', 'DECISIONS.md',
        'EVALUATION_PLAN.md', '.gitignore', '.github/pull_request_template.md')]
    for directory in ('app', 'tests', 'cp1', 'cp2', 'docs', 'prompt_logs', 'deployment'):
        files.extend(p for p in (ROOT / directory).rglob('*')
                     if p.is_file() and p.name != 'PR_DESCRIPTION.md'
                     and not {'__pycache__', 'node_modules', 'dist', '.git'}.intersection(p.parts)
                     and p.suffix not in ('.zip', '.pyc', '.sqlite3'))
    with ZipFile(OUTPUT, 'w', ZIP_DEFLATED) as archive:
        for path in sorted(set(files)):
            archive.write(path, Path('Group15_CP2') / path.relative_to(ROOT))
        archive.write(ROOT / 'cp2' / 'repository.txt', 'Group15_CP2/repository.txt')
        archive.writestr('Group15_CP2/START_HERE.txt', (
            'Group 15 - CSIC30216 Checkpoint 2\n\n'
            'Main report: cp2/Group15_CP2.md\n'
            'Final rubric checklist: cp2/FINAL_CHECK.md\n'
            'Run/setup: README.md\n'
            'Evidence index: cp2/evidence/README.md\n'
            'Prototype: https://xiaoce.me/study-board/\n'
            'Repository: https://github.com/arvin611ch/ai_in_the_loop\n\n'
            'This interim package documents working software and remaining human-evaluation/team-evidence gaps.\n'
        ))
        assert archive.testzip() is None
    print(f'{OUTPUT}: {len(set(files)) + 2} files')


if __name__ == '__main__':
    main()
