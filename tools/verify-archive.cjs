'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {hash, readArchive, verifyPacked} = require('../src/patch.cjs');
const manifests = ['../patches/7.2.1.json', '../patches/7.0.6.json']
  .map(p => path.resolve(__dirname, p))
  .filter(p => fs.existsSync(p))
  .map(p => JSON.parse(fs.readFileSync(p, 'utf8')));
try {
  if (process.argv.length !== 3) throw Error('Usage: node tools/verify-archive.cjs OUTPUT.asar');
  const bytes = fs.readFileSync(process.argv[2]);
  const digest = hash(bytes);
  const manifest = manifests.find(m => m.targetSha256 === digest && m.targetSize === bytes.length);
  if (!manifest) throw Error('Archive does not match any supported release (2.0.0 / 7.2.1 or 1.0.1 / 7.0.6)');
  const {header, dataStart} = readArchive(bytes);
  console.log(JSON.stringify({appVersion:manifest.appVersion, patchVersion:manifest.patchVersion, sha256:digest, bytes:bytes.length, ...verifyPacked(bytes, header, dataStart)}, null, 2));
} catch (error) {console.error(error.message); process.exitCode = 1;}
