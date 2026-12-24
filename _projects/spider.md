---
title: Spider
permalink: /work/spider/
description: A small programming language, written in Go to find out how languages work.
facts:
  Status: Interpreter done, compiler in progress
  Built with: Go
links:
  Source: https://github.com/JudahSan/spider
---

Spider has integers, strings, arrays, hashes, conditionals, first-class functions and closures. You can try it in a REPL:

```
>> let x = 5;
>> let add = fn(a, b) { a + b; };
>> add(x, 10);
15
```

It follows Thorsten Ball's _Writing an Interpreter in Go_ and _Writing a Compiler in Go_, with some changes of my own.

## The interpreter

Source text goes through a lexer and a Pratt parser to become a syntax tree, and the evaluator walks that tree directly. It's the simplest way to get a language running.

## The compiler

I'm now working on a second way to run the same language: compiling it to bytecode for a small stack-based virtual machine. So far it handles arithmetic, booleans, comparisons and prefix operators. This part isn't public yet.
