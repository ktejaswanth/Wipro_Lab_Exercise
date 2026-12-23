import { Readable, Transform } from 'node:stream'
import { pipeline } from 'node:stream/promises'

// data is processed chunk by chunk instead of loading everything at once
const upperCase = new Transform({
  transform(chunk, encoding, done) {
    done(null, chunk.toString().toUpperCase())
  },
})

await pipeline(Readable.from(['anil\n', 'bhavya\n', 'charan\n']), upperCase, process.stdout, { end: false })
