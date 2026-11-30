---
title: Usage
description: How to use the helpers of @zairakai/js-utils, in a bundler or in the browser, with examples.
---

## In the browser

The library is made for the web: ESM and CommonJS builds, no Node.js built-ins, `"sideEffects": false`. A bundler keeps only what you import. Import a helper from the root, or a family from its own entry point:

```js
import { strLimit } from '@zairakai/js-utils'
import { today } from '@zairakai/js-utils/datetime'
```

There is no minimum browser version: the library uses `structuredClone`, so the browsers that you target must have it (or a polyfill).

## Fluent strings

```typescript
import { str } from '@zairakai/js-utils'

const result = str('hello world').title().append(' extra').slug().get() // "hello-world-extra"
```

## Fluent numbers

```typescript
import { num } from '@zairakai/js-utils'

num(1024).fileSize() // "1 KB"
num(1500).abbreviate() // "1.5K"
num(10).add(5).mul(2).get() // 30
```

## State tracking: what changed

```typescript
import { obj } from '@zairakai/js-utils'

const user = obj({ name: 'John', status: 'active' })
user.dataSet('name', 'Jane')

user.isDirty() // true
user.getDirty() // { name: 'Jane' }
user.syncOriginal() // Mark as clean
```

## Validation

`validator` and `schemas` need `zod`, an optional peer dependency: `npm install zod`.

```typescript
import { validator } from '@zairakai/js-utils'
import { z } from 'zod'

const v = validator(data, {
  email: z.string().email(),
  age: z.number().min(18),
})

if (v.fails()) {
  console.log(v.errors())
}
```
