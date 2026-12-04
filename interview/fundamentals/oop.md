# OOP in C++ and JS/TS (F-01, F-02, F-03): pass 1 card

Last updated: 2026-11-28 (rewritten the same day: simpler examples, TypeScript next to every C++ example). Covers F-01 (pillars), F-02 (overloading, overriding, virtual) and F-03 (other basics). Interviews at WAMO ask this in the classic C++/Java form, so each idea is shown in **TypeScript first** (you know it) and then in **C++**.

## What it is
**Object-oriented programming** organises code as **objects**: data plus the functions that work on that data, kept together. A **class** is the blueprint; an **object** is one thing built from it. Four ideas hold it together: **encapsulation, abstraction, inheritance, polymorphism**.

## How to read the C++ in this file
You only need this much:

| You see | Read it as |
|---|---|
| `class Name { ... };` | a JS/TS class. Note the `;` after the closing brace |
| `public:` / `private:` | every member below this label has that access, until the next label |
| `double balance` | a typed field, like TS `balance: number` |
| `void f()` / `int f()` | a function that returns nothing / returns a number |
| `cout << "hi";` | `console.log("hi")` (assume `using namespace std;` at the top) |
| `PaymentMethod& m` | "the real object that was passed in, not a copy". Read `&` as "the actual object" |
| `virtual`, `= 0`, `override` | explained in the sections below |

C++ is compiled and every variable has a type, like TypeScript with the types made compulsory.

---

## 1. Encapsulation
**In one sentence:** keep an object's data hidden, and let the outside change it only through methods that check the rules.

**Real life:** an ATM. You cannot reach into the vault; you press "withdraw" and the machine checks your balance first.

**The problem without it (TypeScript):**
```ts
class Wallet { balance = 0; }
const w = new Wallet();
w.balance = -500;            // anyone can break the rule "balance is never negative"
```

**With encapsulation (TypeScript):**
```ts
class Wallet {
  private balance = 0;                              // hidden: only code inside Wallet can touch it
  deposit(amount: number) {
    if (amount > 0) this.balance += amount;         // the rule is written here, once
  }
  getBalance() { return this.balance; }             // read-only way out
}
const w = new Wallet();
w.deposit(100);
w.balance = -500;            // compile error: 'balance' is private
```

**The same in C++:**
```cpp
class Wallet {
private:
    double balance = 0;                  // hidden
public:
    void deposit(double amount) {
        if (amount > 0) balance += amount;
    }
    double getBalance() { return balance; }
};

Wallet w;
w.deposit(100);
w.balance = -500;            // compile error: balance is private
```

**What to notice**
- The shape is identical. TS writes `private` on each member; C++ writes a label (`private:`) that covers everything under it.
- The rule "no negative balance" lives in **one** place (`deposit`). If the rule changes, you change one method, not every caller. Same idea as a service method that validates before saving: callers go through the method, not straight to the database.
- Honest detail: TypeScript's `private` exists only while compiling; at run time anyone can still reach it. Real JavaScript privacy is `#balance`.

**Access levels:** `public` (everyone), `protected` (the class and its children), `private` (the class only). In C++, `class` members default to private and `struct` members to public; that is the only difference between `class` and `struct`.

---

## 2. Abstraction
**In one sentence:** describe **what** something can do (a contract) without saying **how**; the people using it depend only on the contract.

**Real life:** a car's pedals. You know "accelerate" without knowing how the engine works.

**Example: every payment method can `pay`, but each pays differently.**

TypeScript:
```ts
abstract class PaymentMethod {
  abstract pay(amount: number): void;     // contract only: no body, children must provide one
}
// new PaymentMethod();                   // error: you cannot create an abstract class
```
A TS `interface` is the same idea with no code at all: `interface PaymentMethod { pay(amount: number): void; }`

C++:
```cpp
class PaymentMethod {
public:
    virtual void pay(double amount) = 0;  // "= 0" means: no body here, children MUST write one
};
// PaymentMethod p;                       // error: cannot create an object of an abstract class
```

**What to notice**
- `= 0` is C++'s way of writing `abstract`. A function written like that is a **pure virtual function**; a class with at least one is an **abstract class**.
- C++ has no `interface` keyword. An "interface" in C++ is an abstract class that has only `= 0` functions.
- **Encapsulation vs abstraction** (a favourite question): encapsulation **hides data** (control who can change it); abstraction **hides complexity** (show a simple contract). Different problems, so do not mix the words.

---

## 3. Inheritance
**In one sentence:** a new class gets everything an existing class has, and adds or changes things. It is an **"is-a"** relationship: a `CardPayment` **is a** `PaymentMethod`.

TypeScript:
```ts
class CardPayment extends PaymentMethod {
  pay(amount: number) { console.log(`Charging card: ${amount}`); }
}
class CashPayment extends PaymentMethod {
  pay(amount: number) { console.log(`Taking cash: ${amount}`); }
}
```

C++:
```cpp
class CardPayment : public PaymentMethod {
public:
    void pay(double amount) { cout << "Charging card: " << amount; }
};
class CashPayment : public PaymentMethod {
public:
    void pay(double amount) { cout << "Taking cash: " << amount; }
};
```

**What to notice**
- `extends` in TS is `: public` in C++. Always write `public` for a normal "is-a".
- Two benefits: **reuse** (put shared code in the parent; children get it free) and a **shared type** (a `CardPayment` can be used anywhere a `PaymentMethod` is expected, which leads straight to polymorphism).
- **Multiple inheritance** (a class with two parents): allowed in C++, **not** in JavaScript or TypeScript. TS gets close with `implements A, B` for several interfaces.
- Trivia answer, one sentence: the **diamond problem** is when `D` inherits from `B` and `C` which both inherit from `A`, so `D` gets two copies of `A`; C++ solves it with **virtual inheritance**.
- Downside: a child is tied tightly to its parent, so a change in the parent can break every child. That is why "composition" (below) is often better.

---

## 4. Polymorphism
**In one sentence:** the **same call does different things depending on the real object**. "Poly" is many, "morph" is forms.

**Why it matters:** you write the code once against the contract, and it works for every kind, including kinds added later.

TypeScript:
```ts
function checkout(method: PaymentMethod, amount: number) {
  method.pay(amount);                 // we neither know nor care which kind it is
}
checkout(new CardPayment(), 50);      // Charging card: 50
checkout(new CashPayment(), 50);      // Taking cash: 50
```

C++:
```cpp
void checkout(PaymentMethod& method, double amount) {
    method.pay(amount);               // which pay() runs? decided while the program runs
}
CardPayment card;
CashPayment cash;
checkout(card, 50);                   // Charging card: 50
checkout(cash, 50);                   // Taking cash: 50
```

**What to notice**
- `PaymentMethod& method` means "any object that **is a** PaymentMethod". C++ only does this properly through a reference (`&`) or a pointer, never a copy.
- If tomorrow you add `CryptoPayment`, `checkout` does **not** change. That is the whole benefit (the "O" in SOLID below).
- Two kinds: **compile-time** polymorphism (overloading, templates: the compiler picks) and **run-time** polymorphism (overriding with `virtual`: the program picks while running).
- In JavaScript and TypeScript this works with no extra keyword, because every method call is looked up at run time. C++ needs `virtual` to switch that behaviour on (see the trap below).

---

## F-02: overriding vs overloading

### Overriding: a child replaces its parent's method
You already saw it: `CardPayment.pay` **overrides** the contract's `pay`. Same name, same parameters, different body, in a child class.

### Overloading: same name, different parameters, in one class
The compiler picks the version by looking at the arguments.

C++:
```cpp
class Printer {
public:
    void print(int n)    { cout << "number " << n; }
    void print(string s) { cout << "text " << s; }
};
Printer p;
p.print(5);        // number 5
p.print("hi");     // text hi
```

TypeScript has **overload signatures** (declarations only) and **one** real implementation:
```ts
class Printer {
  print(n: number): void;                 // signature 1
  print(s: string): void;                 // signature 2
  print(x: number | string) {             // the one real function
    if (typeof x === "number") console.log("number", x);
    else console.log("text", x);
  }
}
```
Plain **JavaScript has no overloading**: a second function with the same name just replaces the first. You check the arguments yourself, as the TS implementation does. TS overloads vanish when the code is compiled.

| | Overriding | Overloading |
|---|---|---|
| What | Child rewrites a parent method | Same name, different parameters |
| Parameters | Must be the **same** | Must **differ** (count or types) |
| Where | Parent and child (inheritance needed) | One class, no inheritance needed |
| Decided | At run time | At compile time |
| Kind of polymorphism | Run-time | Compile-time |

### The C++ trap: forgetting `virtual`
```cpp
class Animal { public: void speak() { cout << "..."; } };               // no virtual
class Dog : public Animal { public: void speak() { cout << "Woof"; } };

void talk(Animal& a) { a.speak(); }
Dog d;
talk(d);            // prints "..."  (surprise)
```
`talk` only knows it received an `Animal&`, so the compiler fixes the call to `Animal::speak` while compiling. Fix it by writing `virtual void speak()` in `Animal`: now the call is decided while running, and it prints "Woof". In `Dog`, also write `void speak() override`: the keyword `override` makes the compiler complain if you did not really override anything (a typo in the name, a different parameter). JS/TS never has this trap.

**How `virtual` works (one paragraph):** every object of a class with virtual functions secretly holds a pointer to a table of that class's functions (the **vtable**). A virtual call looks the function up in that table while running. The cost is one extra pointer per object. JavaScript does the equivalent through the prototype chain.

**Virtual destructor (a favourite question):** a **destructor** (`~Name()`) is a function C++ runs automatically when an object is destroyed, to clean up. JavaScript has none, because the garbage collector does the cleaning. Rule: a class meant to be a parent should have `virtual ~Animal() {}`. Without it, destroying a child through a parent reference or pointer runs only the parent's cleanup, and the child's is skipped (undefined behaviour).

---

## F-03: other basics

**Constructor:** a function that runs when an object is created and sets it up.
```ts
class Wallet {
  owner: string;
  constructor(name: string) { this.owner = name; }
}
const w = new Wallet("Moon");
```
```cpp
class Wallet {
public:
    string owner;
    Wallet(string name) { owner = name; }   // constructor: same name as the class, no return type
    ~Wallet() { }                            // destructor: runs when the object is destroyed
};
Wallet w("Moon");
```

**Shallow vs deep copy:** a shallow copy copies the top level only, so nested things are **shared**; a deep copy duplicates everything. You know this already:
```ts
const a = { name: "x", tags: ["t1"] };
const shallow = { ...a };               // shallow.tags is the SAME array as a.tags
const deep = structuredClone(a);        // deep.tags is its own copy
```
C++ has the same split for objects that own memory. If your class owns memory you write the **copy constructor**, **copy assignment** and **destructor** yourself (the "rule of three").

**Composition vs inheritance:** inheritance is "is-a"; **composition is "has-a"**: one object holds another.
```ts
class Engine { start() { console.log("vroom"); } }
class Car {
  private engine = new Engine();            // a Car HAS an Engine
  drive() { this.engine.start(); }
}
```
A `Car` is not an `Engine`, so inheriting would be wrong. Rule of thumb: **prefer composition** unless it is truly "is-a"; it is looser and easier to change. React says the same: build components by putting components inside components, not by inheriting.

**Abstract class vs interface:** an abstract class can hold data and ordinary methods as well as the `= 0` ones; an interface has contract only. In C++ an "interface" is just an abstract class with only `= 0` functions; in TS you have both `abstract class` and `interface`.

**SOLID, one line each**
- **S**ingle responsibility: a class has one reason to change.
- **O**pen/closed: open for extension, closed for modification (adding `CryptoPayment` without touching `checkout`).
- **L**iskov substitution: a child must work anywhere its parent works.
- **I**nterface segregation: several small contracts beat one big one.
- **D**ependency inversion: depend on the contract, not the concrete class. NestJS dependency injection is this idea.

---

## Say it in one line (what to say aloud)
- **Encapsulation:** hide the data, expose methods that enforce the rules.
- **Abstraction:** show what it does, hide how.
- **Inheritance:** a child reuses and extends a parent ("is-a").
- **Polymorphism:** the same call behaves differently depending on the real object.
- **Overloading vs overriding:** overloading is the same name with different parameters, decided at compile time; overriding is a child redefining a parent method with the same signature, decided at run time.
- **Why virtual?** Without it C++ picks the function from the reference's type at compile time; with it, from the real object at run time.
- **Why a virtual destructor?** So deleting a child through a parent reference runs the child's cleanup too.
- **JS and overloading:** JavaScript has none; TypeScript has overload signatures, which exist only at compile time.

## Quick check (answer from memory, before looking back)
1. Name the four pillars and say each in one sentence.
2. Encapsulation vs abstraction: one sentence each.
3. Overloading vs overriding: give three differences.
4. What prints here, and what one change makes it print "Child"?
   ```cpp
   class Parent { public: void hi() { cout << "Parent"; } };
   class Child : public Parent { public: void hi() { cout << "Child"; } };
   void call(Parent& p) { p.hi(); }
   Child c;
   call(c);
   ```
5. Why should a parent class have a virtual destructor?
6. Abstract class vs interface: what is the difference, and how do you write each in TypeScript?
7. How do you get "overloading" in JavaScript, and in TypeScript?
8. Give an example where composition is better than inheritance.

## Go deeper later (pass 2)
Virtual inheritance and the diamond in detail; rule of five and move semantics; operator overloading and templates; smart pointers; Liskov with a worked example; design patterns; object slicing; TypeScript's structural typing against C++'s nominal typing.
