#!/bin/sh
set -eu
blood check
blood --frozen build client --target wasm32-unknown-unknown --emit cdylib --opt s -o docs/blood.wasm
chmod 644 docs/blood.wasm
node test.mjs
