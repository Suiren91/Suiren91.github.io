---
title: 'Implementing "The Elements of Computing Systems" (Chapter 1) [MACHINE TRANSLATION]'
description: "Boolean Logic"
date: 2026-11-30
draft: false
tags: [nand2tetris]
---

I bought "The Elements of Computing Systems" on a whim, so I'm going to implement it. There are 12 chapters, so I'll do one chapter at a time.
## What is the point of understanding the implementation?
The goal of this book is to build a computer, memory, an OS, and so on from a single chip, the Nand gate, and ultimately run Tetris[^1].  
The book's pitch is "the best way to understand a computer is to build one," but what does it actually mean to **understand a computer** in the first place?  
[^1]: That's why the project itself is commonly called Nand to Tetris, or nand2tetris.

I'm only doing this out of curiosity, so there's no point to speak of, but the book makes some pretty bold claims: "knowing the low-level world well is the litmus test that separates ordinary programmers from excellent developers" and "an excellent foundation for becoming a computer professional."  
The book also separates abstraction from implementation very carefully: when you use a module as a building block, you only need to look at "what the module does (What)" and not at "how it does it (How)."  
That is exactly why a whole computer can be built from Nand gates[^2], and when we program day to day we hardly think about "how the Nand chip behaves" or "what CPU instructions this compiles to"[^3].  
[^2]: Designing an entire PC using nothing but Nand gates would take an enormous amount of time, and mistakes would be hard to notice.
[^3]: I'm not familiar with embedded programming.

I don't know the literature on this question and have no expertise in it, so I battled it out with AI, and the conclusion that resonated with me was **abstraction is not a guarantee that "you don't have to think about it," but an approximation that "you don't normally have to think about it."**  
Writing in C or Java is usually faster and safer than writing in assembly, but when a program (or compiler) behaves in a way you didn't expect, understanding assembly makes troubleshooting easier.  
TCP behaves as a "reliable byte stream," but why latency increases on packet loss, and how to deal with it, probably can't be understood without knowing the internals[^4].
[^4]: The same seems to apply to the need to study programming in the age of vibe coding, and to the behavior of generative AI itself.

With the rise of generative AI it's easy to lose sight of why we study the fundamentals, but they still seem to be worth it. Let's work on them with peace of mind.  

## Why start from the Nand gate?
When building every logic gate from a single gate, why use Nand rather than And or Or?  
For someone who has (poorly) dabbled in electronic circuits at school, starting from And or Or seems more natural. Nand is not very familiar.  

The reason is simple, though: they wanted the element of "negation." Getting affirmation from negation only takes a double negation, but you can't make negation from affirmation. Nand is Not And, so between input and output, affirmation turns into negation (or negation into affirmation).  
So Nor (Not Or) would apparently work too, but because of historical reasons and the fact that Nand tends to be used in practice[^5], the book decided to start from Nand.
[^5]: Honestly this is also from AI. It makes sense to me, but it isn't information I can vouch for.

## Implementation
I'll implement things one by one in the order of the book. I'll use the HDL[^6] [^7] used in the book. Also, gates I've already implemented are used abstractly in later implementations.
[^6]: [Hardware description language - Wikipedia](https://en.wikipedia.org/wiki/Hardware_description_language)
[^7]: The Elements of Computing Systems, Appendix B: Hardware Description Language (pp. 369–388)
### What is Nand, anyway?
| a | b | Nand(a,b) |
| --- | --- | --- |
| 0 | 0 | 1 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

It outputs 0 when both inputs are 1, and 1 otherwise. As mentioned, it's the negation of And.

### Not
| in  | Not(in) |
| ---  | --- |
| 0 | 1 |
| 1 | 0 |

From the Nand truth table, `Nand(0,0)=1` and `Nand(1,1)=0`, so feeding the same input to both pins of a Nand gate should work.
```hdl title="Not.hdl"
CHIP Not {
    IN in;
    OUT out;

    PARTS:
    Nand(a=in, b=in, out=out);
}
```

![Image of the Not gate implementation](/images/nand2tetris_1/not.svg)

### And
| a | b | And(a,b) |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

By the definition of Nand, you get And by negating Nand.
```hdl title="And.hdl"
CHIP And {
    IN a, b;
    OUT out;
    
    PARTS:
    
    Nand(a=a, b=b, out=w);
    Not(in=w, out=out);
}
```
![Image of the And gate implementation](/images/nand2tetris_1/And.svg)

### Or
| a | b | Or(a,b) |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

I got stuck here. 😥️  
After about an hour of struggling, I read someone else's article and found that it's almost self-evident once you use **De Morgan's laws**[^8].  
$\overline{A \cap B} = \overline{A} \cup \overline{B}$  
In other words, `Not(And(Not(a),Not(b)))` gives you Or. When I actually fiddled with the inputs in the web simulator it really behaved like Or, which was a little moving.  
But thinking about it, `Nand returns 1 for everything except Nand(1,1)`, so just negating the two inputs and feeding them into Nand gets you there quite easily[^9].  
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
![Image of the Or gate implementation](/images/nand2tetris_1/Or.svg)

[^8]: Please look up the proof yourself.
[^9]: However, the book says it can be implemented with Not and And, so I avoided using Nand.

### Xor
| a | b | Xor(a,b) |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

It returns 1 when the two inputs differ. Prepare two And gates and negate one input of each, so that when the inputs differ one of the And gates outputs 1. Combining them with Or completes Xor.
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
![Image of the Xor gate implementation](/images/nand2tetris_1/Xor.svg)

### Mux
| sel  | Mux(a,b,sel) |
| ---  | --- |
| 0 | a |
| 1 | b |

A gate whose output changes depending on a selector.  
I personally found this implementation interesting. First, prepare two Or gates: feed a and sel into the first (call it Or1), and b and Not(sel) into the second (Or2). This way, when sel is 0 Or2 is always 1, and when sel is 1 Or1 is always 1, so that input becomes meaningless. Combining them (with And, in the code below) makes the output depend only on the input that hasn't been disabled.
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
![Image of the Mux gate implementation](/images/nand2tetris_1/Mux.svg)

### DMux
| sel | a | b |
| --- | --- | --- |
| 0 | in | 0 |
| 1 | 0 | in |

It routes the input to one of two outputs according to the selector.  
Both its behavior and implementation are like the reverse of the multiplexer. Prepare two And gates: feed in and Not(sel) into And1, and in and sel into And2. An And gate outputs 1 only when both inputs are 1, so the output on the side where sel is 0 is always 0. The other output simply follows in.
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
![Image of the DMux gate implementation](/images/nand2tetris_1/DMux.svg)

### Multi-bit Not, And, and Or gates
These are gates that take an array as input and output an array. I'll omit their truth tables and circuit images. Copy-pasting is tedious, but what they do is extremely simple.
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

### 8-way Or gate
A gate that outputs 1 if any of its 8 inputs is 1. The implementation chains the outputs of Or gates together in a row.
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

![Image of the Or8Way implementation](/images/nand2tetris_1/Or8Way.svg)
### Multi-bit multiplexers
I'll implement a 4-way 16-bit multiplexer and an 8-way 16-bit multiplexer. The truth table for the 4-way multiplexer is as follows.  
| sel[1] | sel[0] | out |
| --- | --- | --- |
| 0 | 0 | a |
| 0 | 1 | b |
| 1 | 0 | c |
| 1 | 1 | d | 

In the 4-way 16-bit multiplexer, two multiplexers first apply the lower bit of the selector, and one more multiplexer applies the upper bit. For example, if the selector is 00, the first two multiplexers pick a and c, and the last one picks a. The 8-way 16-bit multiplexer works on the same principle.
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
![Image of the Mux4Way16 implementation](/images/nand2tetris_1/Mux4Way16.svg)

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
![Image of the Mux8Way16 implementation](/images/nand2tetris_1/Mux8Way16.svg)

### Multi-way demultiplexers
I'll implement a 4-way 1-bit demultiplexer and an 8-way 1-bit demultiplexer. The truth table for the 4-way demultiplexer is as follows.
| sel[1] | sel[0] | a | b | c | d |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | in | 0 | 0 | 0 |
| 0 | 1 | 0 | in | 0 | 0 |
| 1 | 0 | 0 | 0 | in | 0 |
| 1 | 1 | 0 | 0 | 0 | in |

This is again just the reverse of the multiplexer. First one demultiplexer applies the lower bit of the selector, and then two more apply the upper bit. For example, if the selector is 11, the first demultiplexer picks internal pin b, the next one also picks internal pin b, and the signal is finally output to d.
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
![Image of the DMux4Way implementation](/images/nand2tetris_1/DMux4Way.svg)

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
![Image of the DMux8Way implementation](/images/nand2tetris_1/DMux8Way.svg)

## Thoughts and outlook
Setting aside And and Not, I was genuinely moved that even seemingly complex gates like Mux could be implemented from basic gates. Clicking through inputs in the simulator was fun, too.  
I felt that the effective part is not just learning how to implement something, but thinking for yourself and getting your hands dirty[^10]. The theory sinks in.  
[^10]: The book describes the behavior of the parts you need to implement, but not the crucial implementation itself. It doesn't tell you which parts to combine, or how, to make a Mux.

I wrote "outlook," but I don't really have one. I'm looking forward to Chapter 2.
