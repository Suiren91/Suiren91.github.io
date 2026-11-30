---
title: '"コンピュータシステムの理論と実装"の実装(1章)'
description: "ブール論理"
date: 2026-11-30
draft: false
tags: [nand2tetris]
---

なんとなく"コンピュータシステムの理論と実装"を買ってみたので実装してみます．全12章あるので1章ずつやっていきます．
## 実装を理解する意味とは?
この本はNandゲートという1つのチップから計算機，メモリ，OSなどをつくり，最終的にはテトリスを実行すること[^1]を目標としています．  
この本の触れ込みは"コンピュータを理解する最善の方法はコンピュータを作ること"とありますが，そもそも**コンピュータを理解する意味**とはなんでしょうか?  
[^1]: そのためこのプロジェクト自体はNand to tetrisまたはnand2tetrisと通称されています． 

自分はそもそも興味本位なので意味もくそもないですが，本書には"低レイヤの世界を熟知しているかどうかが，平凡なプログラマーと優れた開発者を分ける試金石"，"コンピュータのプロフェッショナルになるための優れた基盤"と，かなり強気なことが書かれています．  
また本書は抽象と実装をかなり丁寧に分別しており，モジュールを構成要素として使うとき，"モジュールが何をするか(What)"のみに目を向け，"それをどのように行うか(How)"には目を向ける必要がないとしています．  
だからこそNandゲートから1つのコンピュータを作り出せるわけですし[^2]，私たちが普段プログラミングする時も"Nandチップの挙動が~"とか"コンパイルするとCPU命令はこうなるから~"というのはあまり考えないはずです[^3]．  
[^2]: PCの設計をすべてNandゲートのみで行っていたら膨大な時間がかかるほか，ミスにも気づきづらいはずです．
[^3]: 組み込みプログラミングの事情は詳しくありません．

この問題について文献を知っているわけでも，知見があるわけでもないのでAIとバトってみましたが，結論**抽象化は'考えなくて良い'という保証ではなく，'普段は考えなくて良い'という近似**という言葉がしっくりきました．  
普段からアセンブリで書くよりCやJavaで書いた方が高速かつ安全に開発できるでしょうが，プログラム(やコンパイラ)が想定しない挙動をするとき，アセンブリを理解できるとトラブルシューティングがしやすいでしょう.  
TCPは"信頼できるバイトストリーム"として振る舞いますが，パケットロス時に遅延が増加する理由や対処法は，内部実装を知らないと理解できないと思われます[^4]．
[^4]: このほか，バイブコーディングに対するプログラミング学習の必要性や，生成AI自体の振る舞いに対しても同じことが言えそうです．

生成AIの台頭で基礎学習をする意味を見失いがちですが，依然価値はありそうです．安心して取り組みましょう．  

## なぜNandゲートから始めるのか?
論理ゲートにおけるすべてのゲートを1つのゲートから作り出すとき，なぜAndやOrでなくNandゲートを用いるのでしょうか?  
学校で電子回路を~下手に~かじった人間だと，AndやOrから始める方が自然に見えます．Nandというのはあまり馴染みがないです．  

ただこれに関しては簡単な話で，"否定"の要素が欲しかったからです．否定から肯定を作るには二重否定するだけですが，肯定から否定は作れません．NandとはすなわちNot Andなので，入力と出力の過程で肯定が否定に(もしくは否定が肯定に)入れ替わります．  
なのでまあNor(Not Or)でも構わないそうですが，歴史的経緯や現場でNandが使われがちなので[^5]，本書ではNandから始めることにしたそうです．
[^5]: ここも正直AI談で，納得はしていますが確証のある情報ではありません．

## 実装
本書の順序どおりにひとつひとつ実装していきます．実装には本書内で用いられているHDL[^6] [^7]を用います．また，すでに実装したゲートは以降の実装では抽象化して用います．
[^6]: [ハードウェア記述言語 - Wikipedia](https://ja.wikipedia.org/wiki/%E3%83%8F%E3%83%BC%E3%83%89%E3%82%A6%E3%82%A7%E3%82%A2%E8%A8%98%E8%BF%B0%E8%A8%80%E8%AA%9E)
[^7]: コンピュータシステムの理論と実装 付録B ハードウェア記述言語(p369~p388)
### そもそもNandとは
| a | b | Nand(a,b) |
| --- | --- | --- |
| 0 | 0 | 1 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

両方の入力が1のときは0，それ以外のときは1になります．先述の通りAndの否定です．

### Not
| in  | Not(in) |
| ---  | --- |
| 0 | 1 |
| 1 | 0 |

Nandの真理値より，`Nand(0,0)=1`, `Nand(1,1)=0`なので，Nandゲートに同じ入力を入れると良さそうです．
```hdl title="Not.hdl"
CHIP Not {
    IN in;
    OUT out;

    PARTS:
    Nand(a=in, b=in, out=out);
}
```

![Notゲートの実装の画像](/images/nand2tetris_1/not.svg)

### And
| a | b | And(a,b) |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

Nandの定義より，Nandを否定すれば得られる．
```hdl title="And.hdl"
CHIP And {
    IN a, b;
    OUT out;
    
    PARTS:
    
    Nand(a=a, b=b, out=w);
    Not(in=w, out=out);
}
```
![Andゲートの実装の画像](/images/nand2tetris_1/And.svg)

### Or
| a | b | Or(a,b) |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

ここで詰まりました.😥️  
1時間ほど悩んだ末に他の人の記事を読むと，**ド・モルガンの法則**[^8]を用いればほぼ自明ということがわかりました．  
$\overline{A \cap B} = \overline{A} \cup \overline{B}$  
つまり`Not(And(Not(a),Not(b)))`でOrを得られます．実際にWebのシミュレータ上で入力をかちゃかちゃすると本当にOrの挙動をするので少し感動．  
しかしよく考えれば，`NandはNand(1,1)`以外で1を返すので，2つの入力を否定してNandに入れるだけで意外と簡単に得られたなと思いました[^9]．  
```hdl title="Or.hdl"
CHIP Or {
    IN a, b;
    OUT out;

    PARTS:
    Not(in=a, out=nota);
    Not(in=b, out=notb);
    And(a=nota, b=notb, out=w);
    Not(in=w, out=out);
}
```
![Orゲートの実装の画像](/images/nand2tetris_1/Or.svg)

[^8]: 証明については各自で調べてください．
[^9]: ただ，本の中ではNotとAndで実装できるとあるので，Nandは使わないでみました．

### Xor
| a | b | Xor(a,b) |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

両方の入力が異なるときに1を返します．Andゲートを2つ用意し，入力の片方を否定させることで，2つの入力が異なるときにどちらかのAndゲートが1になります．それをOrでまとめることでXorが完成します．
```hdl title="Xor.hdl"
CHIP Xor {
    IN a, b;
    OUT out;

    
	PARTS:
    Not(in=a, out=nota);
    Not(in=b, out=notb);
    And(a=a, b=notb, out=w1);
    And(a=nota, b=b, out=w2);
    Or(a=w1, b=w2, out=out);
}
```
![Xorゲートの実装の画像](/images/nand2tetris_1/Xor.svg)

### Mux
| sel  | Mux(a,b,sel) |
| ---  | --- |
| 0 | a |
| 1 | b |

セレクタによって出力が変わるゲートです．  
この実装は個人的に興味深かったです．まず2つのOrゲートを用意し，1つ目(Or1とします)にaとsel, 2つ目(Or2)にbとNot(sel)を入力します．これによりselが0のときはOr2，selが1のときはOr1が常に1になり，入力の意味をなさなくなります．これをAndでまとめることで，無効化されていない入力によってのみ出力が左右されるようになります．
```hdl title="Mux.hdl"
CHIP Mux {
    IN a, b, sel;
    OUT out;

    PARTS:
    Not(in=sel, out=notsel);
    Or(a=a, b=sel, out=w1);
    Or(a=b, b=notsel, out=w2);
    And(a=w1, b=w2, out=out);
}
```
![Muxゲートの実装の画像](/images/nand2tetris_1/Mux.svg)

### DMux
| sel | a | b |
| --- | --- | --- |
| 0 | in | 0 |
| 1 | 0 | in |

入力をセレクタによって2つの出力に振り分けます．  
振る舞いも実装もマルチプレクサの逆のような感じです．2つのAndゲートを用意し，And1にはinとNot(sel)を，And2にはinとselを入力します．Andゲートは入力の両方が1の時のみ1を出力するので，selの入力が0になる方の出力は必ず0になります．もう一つの出力はinに従うということです．
```hdl title=DMux.hdl
CHIP DMux {
    IN in, sel;
    OUT a, b;

    PARTS:
    Not(in=sel, out=notsel);
    And(a=in, b=notsel, out=a);
    And(a=in, b=sel, out=b);
}
```
![DMuxゲートの実装の画像](/images/nand2tetris_1/DMux.svg)

### 複数ビットのNot, And, Orゲート
配列を入力し配列を出力するゲートです．これらの真理値表や回路の画像は省略します．コピペが面倒ですが，やってることは至極単純です．
```hdl title="Not16.hdl"
CHIP Not16 {
    IN in[16];
    OUT out[16];

    PARTS:
    Not(in=in[0], out=out[0]);
    Not(in=in[1], out=out[1]);
    Not(in=in[2], out=out[2]);
    Not(in=in[3], out=out[3]);
    Not(in=in[4], out=out[4]);
    Not(in=in[5], out=out[5]);
    Not(in=in[6], out=out[6]);
    Not(in=in[7], out=out[7]);
    Not(in=in[8], out=out[8]);
    Not(in=in[9], out=out[9]);
    Not(in=in[10], out=out[10]);
    Not(in=in[11], out=out[11]);
    Not(in=in[12], out=out[12]);
    Not(in=in[13], out=out[13]);
    Not(in=in[14], out=out[14]);
    Not(in=in[15], out=out[15]);
}
```

```hdl title="And16.hdl"
CHIP And16 {
    IN a[16], b[16];
    OUT out[16];

    PARTS:
    And(a=a[0], b=b[0], out=out[0]);
    And(a=a[1], b=b[1], out=out[1]);
    And(a=a[2], b=b[2], out=out[2]);
    And(a=a[3], b=b[3], out=out[3]);
    And(a=a[4], b=b[4], out=out[4]);
    And(a=a[5], b=b[5], out=out[5]);
    And(a=a[6], b=b[6], out=out[6]);
    And(a=a[7], b=b[7], out=out[7]);
    And(a=a[8], b=b[8], out=out[8]);
    And(a=a[9], b=b[9], out=out[9]);
    And(a=a[10], b=b[10], out=out[10]);
    And(a=a[11], b=b[11], out=out[11]);
    And(a=a[12], b=b[12], out=out[12]);
    And(a=a[13], b=b[13], out=out[13]);
    And(a=a[14], b=b[14], out=out[14]);
    And(a=a[15], b=b[15], out=out[15]);
}
```


```hdl title="Or16.hdl"
CHIP Or16 {
    IN a[16], b[16];
    OUT out[16];

    PARTS:
    Or(a=a[0], b=b[0], out=out[0]);
    Or(a=a[1], b=b[1], out=out[1]);
    Or(a=a[2], b=b[2], out=out[2]);
    Or(a=a[3], b=b[3], out=out[3]);
    Or(a=a[4], b=b[4], out=out[4]);
    Or(a=a[5], b=b[5], out=out[5]);
    Or(a=a[6], b=b[6], out=out[6]);
    Or(a=a[7], b=b[7], out=out[7]);
    Or(a=a[8], b=b[8], out=out[8]);
    Or(a=a[9], b=b[9], out=out[9]);
    Or(a=a[10], b=b[10], out=out[10]);
    Or(a=a[11], b=b[11], out=out[11]);
    Or(a=a[12], b=b[12], out=out[12]);
    Or(a=a[13], b=b[13], out=out[13]);
    Or(a=a[14], b=b[14], out=out[14]);
    Or(a=a[15], b=b[15], out=out[15]);
}
```

### 8入力Orゲート
8個の入力のうち1つでも1があれば1を出力するゲートです．実装はOrゲートの出力を数珠つなぎにするようなかたちです．
```hdl title="Or8Way.hdl"
CHIP Or8Way {
    IN in[8];
    OUT out;

    PARTS:
    Or(a=in[0], b=in[1], out=w1);
    Or(a=w1, b=in[2], out=w2);
    Or(a=w2, b=in[3], out=w3);
    Or(a=w3, b=in[4], out=w4);
    Or(a=w4, b=in[5], out=w5);
    Or(a=w5, b=in[6], out=w6);
    Or(a=w6, b=in[7], out=out);
}
```

![Or8Wayの実装の画像](/images/nand2tetris_1/Or8Way.svg)
### 複数ビットのマルチプレクサ
4入力16ビットのマルチプレクサと8入力16ビットのマルチプレクサを実装します．4入力のマルチプレクサの真理値は以下のとおり．  
| sel[1] | sel[0] | out |
| --- | --- | --- |
| 0 | 0 | a |
| 0 | 1 | b |
| 1 | 0 | c |
| 1 | 1 | d | 

4入力16ビットのマルチプレクサではまず2つのマルチプレクサを用いてセレクタの下位1桁を，もう1つマルチプレクサを用いて上位1桁を反映します．例えばセレクタが00であれば最初の2つのマルチプレクサでaとcが選ばれ，もう1つのマルチプレクサでaが選ばれます．8入力16ビットのマルチプレクサも原理は同じです．
```hdl title="Mux4Way16.hdl"
CHIP Mux4Way16 {
    IN a[16], b[16], c[16], d[16], sel[2];
    OUT out[16];

    PARTS:
    Mux16(a=a, b=b, sel=sel[0], out=w1);
    Mux16(a=c, b=d, sel=sel[0], out=w2);
    Mux16(a=w1, b=w2, sel=sel[1], out=out);
}
```
![Mux4Way16の実装の画像](/images/nand2tetris_1/Mux4Way16.svg)

```hdl title="Mux8Way16.hdl"
CHIP Mux8Way16 {
    IN a[16], b[16], c[16], d[16],
       e[16], f[16], g[16], h[16],
       sel[3];
    OUT out[16];

    PARTS:
    Mux16(a=a, b=b, sel=sel[0], out=w1);
    Mux16(a=c, b=d, sel=sel[0], out=w2);
    Mux16(a=e, b=f, sel=sel[0], out=w3);
    Mux16(a=g, b=h, sel=sel[0], out=w4);
    Mux16(a=w1, b=w2, sel=sel[1], out=w10);
    Mux16(a=w3, b=w4, sel=sel[1], out=w11);
    Mux16(a=w10, b=w11, sel=sel[2], out=out);
}
```
![Mux8Way16の実装の画像](/images/nand2tetris_1/Mux8Way16.svg)

### 複数ビットのデマルチプレクサ
4出力1ビットのデマルチプレクサと8出力1ビットのデマルチプレクサを実装します．4出力デマルチプレクサの真理値は以下のとおり．
| sel[1] | sel[0] | a | b | c | d |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | in | 0 | 0 | 0 |
| 0 | 1 | 0 | in | 0 | 0 |
| 1 | 0 | 0 | 0 | in | 0 |
| 1 | 1 | 0 | 0 | 0 | in |

これもマルチプレクサの逆をやるだけです．まず1つのデマルチプレクサでセレクタの下位1ビットを，その次に2つのデマルチプレクサで上位1ビットを反映します．例えばセレクタが11であれば，最初のデマルチプレクサで内部ピンbが選ばれ，次のデマルチプレクサでも内部ピンbが選ばれ，最終的にdに出力されます．
```hdl title="DMux4Way.hdl"
CHIP DMux4Way {
    IN in, sel[2];
    OUT a, b, c, d;

    PARTS:
    DMux(in=in, sel=sel[0], a=w1, b=w2);
    DMux(in=w1, sel=sel[1], a=a, b=c);
    DMux(in=w2, sel=sel[1], a=b, b=d);
}
```
![DMux4Wayの実装の画像](/images/nand2tetris_1/DMux4Way.svg)

```hdl title="DMux8Way.hdl"
CHIP DMux8Way {
    IN in, sel[3];
    OUT a, b, c, d, e, f, g, h;

    PARTS:
    //1bit
    DMux(in=in, sel=sel[0], a=wxx0, b=wxx1);
    //2bit
    DMux(in=wxx0, sel=sel[1], a=wx00, b=wx10);
    DMux(in=wxx1, sel=sel[1], a=wx01, b=wx11);
    //3bit
    DMux(in=wx00, sel=sel[2], a=a, b=e);
    DMux(in=wx01, sel=sel[2], a=b, b=f);
    DMux(in=wx10, sel=sel[2], a=c, b=g);
    DMux(in=wx11, sel=sel[2], a=d, b=h);
}
```
![DMux8Wayの実装の画像](/images/nand2tetris_1/DMux8Way.svg)

## 感想と展望
AndやNotはもとより，Muxのような一見複雑そうなゲートも基本的なゲートから実装できた点は素直に感動しました．シミュレータで入力ぽちぽちするの楽しかったし．  
やはりただ実装方法を知るのではなく，自分で考えて手を動かす点が効果的と感じました[^10]．理論が頭に染みつきます．  
[^10]: というのも，本には実装すべきパーツの振る舞いは書いていますが，肝心の実装内容については書いていません．どのパーツをどうすればMuxが作れるかは書いていないのです．

展望と書いていますが展望は特にないです．2章も楽しみです．
