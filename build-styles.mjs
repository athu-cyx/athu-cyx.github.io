// Run node build-styles.mjs from the repository root after editing a source stylesheet.
import {readFileSync,writeFileSync} from 'node:fs';
const sources=['violet.css', 'studies.css', 'lab63.css', 'cosmos66.css', 'polish73.css', 'v3.css'];
writeFileSync('portfolio91.css',sources.map(f=>'/* '+f+' */\n'+readFileSync(f,'utf8')).join('\n'));
