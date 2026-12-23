import { appendFile, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const file = join(tmpdir(), 'students.txt')

await writeFile(file, 'Anil Kumar\n')
await appendFile(file, 'Bhavya Sri\n')
console.log('File system -> contents:')
console.log(await readFile(file, 'utf8'))
await rm(file)
