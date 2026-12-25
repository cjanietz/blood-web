# GraphQL to HTML in Blood

[**Run a query in your browser**](https://cjanietz.github.io/blood-web/) · [Read the Blood implementation](demo.blood) · [See the tests](test.mjs)

What happens to the ampersand in `Ada & Lin` between a GraphQL query and an HTML heading?
Edit the query to follow the same string through three MIT-licensed [Blood](https://blood-lang.org/) libraries.
The parser, server core and renderer run as WebAssembly in your browser. The demo sends no query to a backend.

| Library | Try it | Use it in your own project |
| --- | --- | --- |
| [graphql.blood](https://github.com/cjanietz/graphql.blood) | [Find a missing brace](https://cjanietz.github.io/blood-web/#syntax) | [Parse documents and inspect syntax trees](https://github.com/cjanietz/graphql.blood/blob/main/docs/ast.md) |
| [graphql-server.blood](https://github.com/cjanietz/graphql-server.blood) | [Ask for an unknown field](https://cjanietz.github.io/blood-web/#field) | [Compile a schema and implement a resolver](https://github.com/cjanietz/graphql-server.blood/blob/main/examples/query.blood.example) |
| [html.blood](https://github.com/cjanietz/html.blood) | [Escape angle brackets](https://cjanietz.github.io/blood-web/#aliases) | [Build a page with typed elements](https://github.com/cjanietz/html.blood/blob/main/docs/tutorials/first-page.md) |

## Follow one query

The schema has one application field, `type Query { greet(name: String!): String! }`.

```graphql
{
  greet(name: "Ada & Lin")
}
```

The parser accepts one definition. The server validates the field against the schema, calls the resolver and returns the original ampersand in JSON.

```json
{"data":{"greet":"Hello, Ada & Lin!"}}
```

The renderer takes each top-level string in the result and writes it as heading text. The playground displays the resulting markup as source.

```html
<h1>Hello, Ada &amp; Lin!</h1>
```

Try changing `greet` to `missing`. The document still parses, but validation stops execution. Remove the closing brace to see a syntax error instead. Use **Ctrl/⌘ + Enter** to run again.

## Run locally

Use Node.js 22 to check the bundled WebAssembly. Python 3 can serve the static files at <http://127.0.0.1:8000/>.

```sh
git clone https://github.com/cjanietz/blood-web.git
cd blood-web
node test.mjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

## Rebuild from source

Use [Blood 0.0.20](https://github.com/anomalyco/blood/releases/tag/v0.0.20) with its matching std-store, Clang, wasm-ld and Node.js 22. Set `BLOOD_WASM_LD` to the path of wasm-ld if it is outside your PATH. The [manifest](package.blood) and [lockfile](package.lock) pin the three public Git revisions.

```sh
blood pkg fetch
sh build.sh
```

This is a small example on a pre-alpha compiler. The playground limits input to 1,024 UTF-8 bytes, 96 tokens, 16 comments and depth 8. It runs one operation without a variables panel or network listener. See the [HTTP adapter](https://github.com/cjanietz/graphql-server.blood/blob/main/docs/http.md) for a separate server example.

[MIT license](LICENSE) · [Blood runtime notices](notices/blood/) · [HTML notices](notices/html.txt) · [Font licenses](docs/fonts/)
