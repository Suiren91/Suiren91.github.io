---
title: ポートフォリオを作りました
description: Astro と GitHub Pages でポートフォリオサイトを作った話。
date: 2026-10-30
draft: true
tags: [astro, meta]
---

Astro で作ったポートフォリオです。コードブロックはこのように表示されます。

```ts
const greet = (name: string) => `Hello, ${name}`;
```

ファイル名を付けることもできます。

```go title="main.go"
package main
import net/http
func main() {}
```

言語のロゴってかっこいいよね

```kotlin
fun main(){}
```

```cpp title="foo.cpp"
int main(){
  std::cout << "hello" << std::endl;
  return 0;
}
```

```txt title="foo.txt"
こんちゃ
```

```txt
plain text
```

```makefile
all:
	go build
```

```cmake
project(app)
```

```powershell
Get-Process
```

```hdl title="Xor.hdl"
PARTS: 
```


## 数式

インラインは $\overline{a \cdot b}$ のように書けます。ブロックはこうです。

$$
\mathrm{Nand}(a, b) = \overline{a \cdot b}
$$

## 表

| a | b | Nand(a, b) |
| --- | --- | --- |
| 0 | 0 | 1 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

## 注釈

本文中に注釈をつけられます[^1]。

[^1]: 注釈の内容は記事の末尾にまとめて表示されます。
