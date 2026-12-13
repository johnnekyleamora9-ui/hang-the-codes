"use strict";

const BANK = {
  python: {
    beginner: [
      ["print", "Which function shows output on the screen?", "print() sends text to the console."],
      ["input", "Which function reads text typed by the user?", "input() pauses and returns what the user typed, always as a string."],
      ["list", "Which type stores an ordered, changeable collection in [ ]?", "Lists use square brackets and can be changed after creation."],
      ["def", "Which keyword starts a function definition?", "def name(params): begins a function body."],
      ["string", "Which type holds text such as \"hello\"?", "Strings are sequences of characters written in quotes.", ["str"]],
      ["loop", "What repeats a block of code, using for or while?", "Loops run a block again and again until a condition ends them.", ["loops"]],
      ["integer", "Which type holds whole numbers like 7?", "Integers (int) have no decimal part.", ["int"]],
      ["comment", "What starts with # and is ignored by Python?", "Comments are notes for humans; the interpreter skips them.", ["comments"]]
    ],
    intermediate: [
      ["dictionary", "Which type stores key-value pairs in { }?", "A dict looks up values by key, like a real dictionary.", ["dict"]],
      ["lambda", "Which keyword makes a small anonymous function?", "lambda x: x * 2 builds a one-expression function without a name."],
      ["tuple", "Which ordered collection cannot be changed after creation?", "Tuples are immutable, written with ( )."],
      ["import", "Which keyword loads a module into your code?", "import math makes the math module available."],
      ["set", "Which unordered collection keeps only unique values?", "Sets drop duplicates and support union and intersection."],
      ["slice", "What is list[1:3], which takes part of a sequence?", "Slicing returns a new sequence from the start index up to, not including, the end.", ["slicing"]],
      ["exception", "What is raised when an error happens at runtime and caught with try/except?", "Exceptions let you handle errors instead of crashing.", ["exceptions"]],
      ["module", "What is a .py file you can import called?", "A module is a file of Python code you can reuse.", ["modules"]]
    ],
    pro: [
      ["decorator", "What wraps a function using the @ syntax?", "A decorator takes a function and returns an extended version of it.", ["decorators"]],
      ["generator", "What kind of function uses yield to produce values lazily?", "Generators produce one value at a time, saving memory.", ["generators"]],
      ["comprehension", "What one-line syntax builds a list from a loop?", "[x * 2 for x in nums] builds a list in a single expression.", ["list comprehension"]],
      ["metaclass", "What is the class of a class?", "A metaclass controls how classes themselves are created."],
      ["gil", "Which lock lets only one thread run Python bytecode at a time in CPython?", "The Global Interpreter Lock simplifies memory management but limits CPU-bound threads.", ["global interpreter lock"]],
      ["iterator", "Which object implements __next__ to give items one at a time?", "Iterators power for loops; they raise StopIteration when finished.", ["iterators"]],
      ["context manager", "What do you call an object used with the with statement?", "Context managers define __enter__ and __exit__ to set up and clean up resources.", ["context managers"]],
      ["dunder", "What nickname describes methods like __init__ with double underscores?", "Dunder means double underscore; these methods hook into built-in behavior.", ["magic method", "magic methods"]]
    ]
  },
  javascript: {
    beginner: [
      ["alert", "Which function shows a popup message in the browser?", "alert() opens a simple dialog with your message."],
      ["console", "Which object has a log method for debugging?", "console.log() prints values to the developer console."],
      ["const", "Which keyword declares a variable that can't be reassigned?", "const binds a name once; the binding cannot be reassigned."],
      ["boolean", "Which type is either true or false?", "Booleans drive conditions in if statements and loops."],
      ["variable", "What is a named container for a value?", "Variables let you store and reuse data.", ["variables"]],
      ["array", "Which structure stores an ordered list in [ ]?", "Arrays hold items by position, starting at index 0.", ["arrays"]],
      ["string", "Which type holds text in quotes?", "Strings are text, written with single, double or backtick quotes."],
      ["function", "What is a reusable block of code you can call by name?", "Functions package steps so you can run them many times.", ["functions"]]
    ],
    intermediate: [
      ["callback", "What is a function passed into another function to run later?", "Callbacks let code run after something finishes, like a click or a download.", ["callbacks"]],
      ["promise", "Which object represents a value that will arrive in the future?", "A promise is pending, then fulfilled or rejected.", ["promises"]],
      ["arrow function", "Which short function syntax uses =>?", "Arrow functions are compact and keep the surrounding this.", ["arrow functions"]],
      ["json", "Which text format for data looks like JS objects?", "JSON is the standard text format for sending data between programs."],
      ["object", "What stores key-value pairs in { } in JavaScript?", "Objects group related data as properties.", ["objects"]],
      ["dom", "What is the browser's tree model of the page that JS can change?", "The Document Object Model lets scripts read and edit the page.", ["document object model"]],
      ["async", "Which keyword marks a function that can use await?", "An async function always returns a promise."],
      ["event", "What do addEventListener handlers respond to, like a click?", "Events are things that happen in the page: clicks, keys, loads.", ["events"]]
    ],
    pro: [
      ["closure", "What lets a function remember variables from its outer scope?", "A closure keeps access to the variables around where it was created.", ["closures"]],
      ["hoisting", "What moves declarations to the top of their scope?", "Declarations are processed before code runs, so they seem hoisted."],
      ["prototype", "What object do JS objects inherit properties from?", "Each object links to a prototype, forming the prototype chain.", ["prototypes"]],
      ["event loop", "What runs queued callbacks when the call stack is empty?", "The event loop is how single-threaded JS handles async work."],
      ["this", "Which keyword's value depends on how a function is called?", "this is set at call time, except in arrow functions."],
      ["currying", "What turns f(a, b) into f(a)(b)?", "Currying builds a chain of one-argument functions."],
      ["debounce", "What technique waits until events stop firing before running a function?", "Debouncing avoids running expensive code on every keystroke."],
      ["memoization", "What caches a function's results for repeated inputs?", "Memoization trades memory for speed by remembering answers.", ["memoisation"]]
    ]
  },
  java: {
    beginner: [
      ["class", "In Java, all code must live inside a what?", "Every Java program is built from classes."],
      ["main", "Which method does a Java program start running from?", "public static void main(String[] args) is the entry point."],
      ["int", "Which primitive type holds whole numbers?", "int stores 32-bit whole numbers."],
      ["println", "Which method prints a line of text to the console?", "System.out.println() prints text and moves to a new line."],
      ["boolean", "Which primitive is either true or false?", "boolean is used for conditions."],
      ["double", "Which primitive holds decimal numbers?", "double stores 64-bit floating point numbers."],
      ["scanner", "Which class reads keyboard input from System.in?", "new Scanner(System.in) lets you read what the user types."],
      ["void", "Which return type means a method returns nothing?", "void methods do work but give back no value."]
    ],
    intermediate: [
      ["interface", "What defines methods a class promises to implement?", "An interface lists behavior; classes implement it."],
      ["arraylist", "Which resizable list class lives in java.util?", "ArrayList grows automatically as you add items."],
      ["static", "Which keyword makes a member belong to the class, not an object?", "Static members are shared by all instances."],
      ["extends", "Which keyword makes a class inherit from another?", "class Dog extends Animal reuses Animal's members."],
      ["constructor", "What special method creates an object and is named like the class?", "Constructors set up a new object's starting state.", ["constructors"]],
      ["polymorphism", "What lets one type take many forms through overriding?", "The same method call can behave differently per object."],
      ["encapsulation", "What hides fields behind getters and setters?", "Encapsulation protects data by controlling access."],
      ["exception", "What is thrown on an error and handled with try/catch?", "Exceptions separate error handling from normal code.", ["exceptions"]]
    ],
    pro: [
      ["generics", "What lets a class work with types like List<String>?", "Generics give compile-time type safety for collections.", ["generic"]],
      ["garbage collector", "What frees memory from objects no longer used?", "The JVM finds unreachable objects and reclaims their memory.", ["garbage collection"]],
      ["synchronized", "Which keyword locks a method to one thread at a time?", "synchronized prevents threads from corrupting shared data."],
      ["annotation", "What metadata starts with @, like @Override?", "Annotations tag code for the compiler or frameworks.", ["annotations"]],
      ["lambda", "What is the arrow-based anonymous function added in Java 8?", "Lambdas implement functional interfaces concisely.", ["lambdas"]],
      ["stream", "Which API processes collections with map and filter pipelines?", "Streams describe data processing as a chain of steps.", ["streams", "stream api"]],
      ["reflection", "What lets code inspect classes and methods at runtime?", "Reflection powers many frameworks and testing tools."],
      ["volatile", "Which keyword makes a field always read from main memory?", "volatile makes changes visible across threads."]
    ]
  },
  cpp: {
    beginner: [
      ["cout", "Which stream object prints output in C++?", "std::cout << sends values to the console."],
      ["cin", "Which stream object reads keyboard input?", "std::cin >> reads a value into a variable."],
      ["include", "Which directive adds a header file with #?", "#include pulls in declarations from a header."],
      ["double", "Which type holds decimal numbers with double precision?", "double is the usual choice for decimals."],
      ["main", "Which function is the entry point of a C++ program?", "Execution starts at int main()."],
      ["string", "Which std type holds text?", "std::string manages text for you."],
      ["bool", "Which type holds true or false?", "bool is used in conditions.", ["boolean"]],
      ["semicolon", "Which character ends most C++ statements?", "A semicolon marks the end of a statement.", ["semi colon"]]
    ],
    intermediate: [
      ["pointer", "Which variable stores a memory address?", "A pointer holds the address of another variable.", ["pointers"]],
      ["reference", "What is an alias for an existing variable, made with &?", "References let you use another name for the same object.", ["references"]],
      ["vector", "Which standard container is a resizable array?", "std::vector grows as you push_back items.", ["vectors"]],
      ["namespace", "What groups names to avoid clashes, like std?", "Namespaces keep identically named things apart."],
      ["class", "What do you define to bundle data and functions into a type?", "Classes are the basis of object-oriented C++.", ["classes"]],
      ["constructor", "Which special function initializes an object when it is created?", "A constructor shares the class name and has no return type.", ["constructors"]],
      ["array", "Which fixed-size sequence is declared like int a[5]?", "Arrays have a size fixed at compile time.", ["arrays"]],
      ["iterator", "What object steps through a container's elements, like begin()?", "Iterators work like pointers into a container.", ["iterators"]]
    ],
    pro: [
      ["template", "What lets you write code that works for any type?", "Templates generate code for each type you use."],
      ["destructor", "Which special method runs when an object is destroyed?", "Destructors release resources, written ~ClassName().", ["destructors"]],
      ["virtual", "Which keyword allows a method to be overridden at runtime?", "virtual enables dynamic dispatch through base pointers."],
      ["smart pointer", "What frees memory automatically, like unique_ptr?", "Smart pointers delete their object when no longer owned.", ["smart pointers"]],
      ["raii", "What idiom ties a resource's lifetime to an object's lifetime?", "Resource Acquisition Is Initialization: acquire in the constructor, release in the destructor.", ["resource acquisition is initialization"]],
      ["lvalue", "What kind of expression has an identifiable memory address?", "An lvalue names a location; temporaries are rvalues.", ["l value"]],
      ["move semantics", "What transfers resources instead of copying, using std::move?", "Moving steals a temporary's internals and avoids costly copies.", ["move"]],
      ["constexpr", "Which keyword requests evaluation at compile time?", "constexpr values and functions can be computed by the compiler."]
    ]
  }
};

const CODE = {
  python: {
    beginner: [
      ["print", '____("Hello, world!")', "print() sends text to the console."],
      ["def", "____ add(a, b):\n    return a + b", "def starts a function definition."],
      ["input", 'name = ____("Your name: ")', "input() reads what the user types."],
      ["for", "____ i in range(3):\n    print(i)", "for loops over each item of a sequence."],
      ["if", '____ age >= 18:\n    print("adult")', "if runs its block only when the condition is true."],
      ["len", "count = ____([1, 2, 3])", "len() returns how many items a collection has."],
      ["return", "def double(n):\n    ____ n * 2", "return sends a value back to the caller."],
      ["str", "text = ____(42)", "str() converts a value to a string."]
    ],
    intermediate: [
      ["lambda", "square = ____ x: x * x", "lambda builds a small anonymous function."],
      ["import", "____ math\nprint(math.sqrt(16))", "import loads a module so you can use it."],
      ["range", "for i in ____(5):\n    print(i)", "range(5) gives 0 to 4."],
      ["try", "____:\n    risky()\nexcept ValueError:\n    pass", "try wraps code that might raise an exception."],
      ["append", "nums.____(4)", "append() adds an item to the end of a list."],
      ["self", 'class Dog:\n    def bark(____):\n        print("woof")', "self is the instance a method is called on."],
      ["sorted", "____([3, 1, 2])", "sorted() returns a new sorted list."],
      ["enumerate", "for i, x in ____(items):\n    print(i, x)", "enumerate() gives index and item together."]
    ],
    pro: [
      ["yield", "def count():\n    for i in range(3):\n        ____ i", "yield turns a function into a generator."],
      ["with", '____ open("a.txt") as f:\n    data = f.read()', "with closes the file for you, even on errors."],
      ["kwargs", "def show(**____):\n    return ____.items()", "**kwargs collects keyword arguments into a dict."],
      ["async", "____ def fetch():\n    await get()", "async def declares a coroutine."],
      ["staticmethod", "@____\ndef helper():\n    pass", "@staticmethod makes a method that needs no instance."],
      ["zip", "for a, b in ____(xs, ys):\n    print(a, b)", "zip() pairs up items from several sequences."],
      ["nonlocal", "def outer():\n    n = 0\n    def inner():\n        ____ n\n        n += 1", "nonlocal lets an inner function rebind an outer variable."],
      ["super", "class B(A):\n    def __init__(self):\n        ____().__init__()", "super() reaches the parent class."]
    ]
  },
  javascript: {
    beginner: [
      ["const", "____ pi = 3.14;", "const declares a binding that cannot be reassigned.", ["let", "var"]],
      ["log", 'console.____("Hi");', "console.log() prints to the developer console."],
      ["function", '____ greet() { return "hi"; }', "function declares a reusable block of code."],
      ["let", "____ count = 0;\ncount++;", "let declares a variable that can change.", ["var"]],
      ["if", "____ (score > 10) { win(); }", "if runs code only when its condition is true."],
      ["return", "function add(a, b) { ____ a + b; }", "return sends a value back from a function."],
      ["length", 'const n = "hello".____;', "length is the number of characters or items."],
      ["true", "let done = ____;", "true is one of the two boolean values."]
    ],
    intermediate: [
      ["map", "[1, 2, 3].____(n => n * 2);", "map() builds a new array by transforming each item.", ["foreach", "flatmap"]],
      ["await", "const res = ____ fetch(url);", "await pauses until a promise settles."],
      ["filter", "nums.____(n => n > 2);", "filter() keeps the items that pass a test.", ["find", "some", "every"]],
      ["push", "list.____(4);", "push() adds an item to the end of an array."],
      ["foreach", "nums.____(n => console.log(n));", "forEach() runs a function for each item.", ["map"]],
      ["try", "____ {\n  risky();\n} catch (e) { }", "try wraps code that might throw."],
      ["json", "const obj = ____.parse(text);", "JSON.parse() turns JSON text into an object."],
      ["then", "fetch(url).____(res => res.json());", "then() runs when a promise is fulfilled."]
    ],
    pro: [
      ["reduce", "nums.____((a, b) => a + b, 0);", "reduce() folds an array down to one value."],
      ["async", "____ function load() {\n  await fetch(url);\n}", "async lets a function use await."],
      ["bind", "const f = obj.method.____(obj);", "bind() fixes the value of this for later calls."],
      ["call", "fn.____(obj, 1, 2);", "call() runs a function with a chosen this and listed arguments."],
      ["symbol", 'const id = ____("id");', "Symbol() makes a unique, non-colliding key."],
      ["promise", "const p = new ____((resolve) => resolve(1));", "new Promise() wraps an async operation."],
      ["yield", "function* gen() {\n  ____ 1;\n}", "yield pauses a generator and hands out a value."],
      ["proxy", "const p = new ____(target, handler);", "Proxy intercepts operations on another object."]
    ]
  },
  java: {
    beginner: [
      ["class", "public ____ Main { }", "class declares a class, the basic building block."],
      ["int", "____ age = 20;", "int holds whole numbers.", ["long", "short"]],
      ["void", "public static ____ main(String[] args) { }", "void means the method returns nothing."],
      ["string", '____ name = "Ana";', "String holds text."],
      ["if", "____ (age > 17) { }", "if runs a block when its condition is true."],
      ["for", "____ (int i = 0; i < 3; i++) { }", "for repeats a block a set number of times."],
      ["return", "int add(int a, int b) { ____ a + b; }", "return gives a value back to the caller."],
      ["boolean", "____ done = true;", "boolean holds true or false."]
    ],
    intermediate: [
      ["extends", "class Dog ____ Animal { }", "extends makes a class inherit from another class."],
      ["new", "Dog d = ____ Dog();", "new creates an object and calls its constructor."],
      ["implements", "class Dog ____ Pet { }", "implements promises to provide an interface's methods."],
      ["static", "public ____ int max(int a, int b) { }", "static methods belong to the class, not to objects."],
      ["private", "____ int age;", "private limits access to inside the class."],
      ["super", "____.speak();", "super refers to the parent class."],
      ["try", "____ {\n  risky();\n} catch (Exception e) { }", "try guards code that might throw an exception."],
      ["this", "____.name = name;", "this is the current object."]
    ],
    pro: [
      ["synchronized", "public ____ void inc() { count++; }", "synchronized lets one thread at a time in."],
      ["override", '@____\npublic String toString() { return "x"; }', "@Override asks the compiler to check you really override a method."],
      ["throws", "void read() ____ IOException { }", "throws declares which checked exceptions a method may raise."],
      ["final", "____ int MAX = 10;", "final means the value cannot change after it is set."],
      ["instanceof", "if (a ____ Dog) { }", "instanceof tests an object's type at runtime."],
      ["volatile", "private ____ boolean running;", "volatile makes writes visible across threads."],
      ["abstract", "public ____ class Shape { }", "abstract classes cannot be instantiated directly."],
      ["default", "interface A {\n  ____ void hi() { }\n}", "default gives an interface method a body."]
    ]
  },
  cpp: {
    beginner: [
      ["cout", 'std::____ << "Hi";', "cout prints output to the console."],
      ["include", "#____ <iostream>", "#include adds a header to your file."],
      ["return", "int main() {\n  ____ 0;\n}", "return 0 tells the system the program succeeded."],
      ["int", "____ x = 5;", "int holds whole numbers."],
      ["cin", "std::____ >> x;", "cin reads input into a variable."],
      ["endl", 'std::cout << "Hi" << std::____;', "endl ends the line and flushes the output."],
      ["for", "____ (int i = 0; i < 3; i++) { }", "for repeats a block a set number of times."],
      ["if", "____ (x > 0) { }", "if runs a block when its condition is true."]
    ],
    intermediate: [
      ["vector", "std::____<int> nums = {1, 2, 3};", "std::vector is a resizable array.", ["list", "deque"]],
      ["namespace", "using ____ std;", "using namespace std; avoids typing std:: everywhere."],
      ["const", "____ int MAX = 10;", "const marks a value that cannot change.", ["constexpr"]],
      ["class", "____ Dog { };", "class defines a new type."],
      ["new", "int* p = ____ int(5);", "new allocates memory on the heap."],
      ["auto", "____ x = 3.5;", "auto lets the compiler deduce the type."],
      ["struct", "____ Point { int x; int y; };", "struct groups data; its members are public by default."],
      ["size", "nums.____();", "size() returns how many elements a container holds."]
    ],
    pro: [
      ["template", "____ <typename T>\nT add(T a, T b) { return a + b; }", "template makes code that works for any type."],
      ["virtual", "____ void speak() = 0;", "virtual allows overriding; = 0 makes it pure virtual."],
      ["delete", "____ ptr;", "delete frees memory allocated with new."],
      ["override", "void speak() ____ { }", "override makes the compiler verify you override a virtual function."],
      ["constexpr", "____ int sq(int x) { return x * x; }", "constexpr allows evaluation at compile time."],
      ["move", "auto b = std::____(a);", "std::move turns a into something that can be moved from."],
      ["nullptr", "int* p = ____;", "nullptr is the safe null pointer value."],
      ["friend", "____ class Logger;", "friend gives another class access to private members."]
    ]
  }
};
