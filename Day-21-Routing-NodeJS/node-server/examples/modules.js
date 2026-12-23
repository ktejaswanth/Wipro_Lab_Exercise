import os from 'node:os' // built-in module
import average, { total } from './math-utils.js' // our own module

const marks = [78, 85, 69]
console.log('Modules -> total:', total(marks), 'average:', average(marks).toFixed(2))
console.log('Modules -> platform from the os module:', os.platform())
