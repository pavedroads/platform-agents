// The drawing at the top of the README names every program that main.ts starts. The shared check compares the picture with its drawing, and each box with the file it leads to.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const read = (file: string) => readFileSync(new URL(`../../${file}`, import.meta.url), 'utf8')

test('the drawing has a box for every program of this repository', () => {
  const drawing = read('docs/drawings/one-task.drawio'), [, code = ''] = read('main.ts').split('const programs: Record<string, () => Promise<void>> = {')
  const programs = [...code.split('\n}\n')[0]!.matchAll(/^  (?:async )?'?([a-z-]+)'?(?:\(\)|:)/gm)].map(([, name]) => name!)
  assert.ok(programs.length > 4)
  assert.deepEqual(programs.filter(name => !drawing.includes(`&gt;${name}&lt;`)), [], 'They are not in docs/drawings/one-task.drawio')
})
