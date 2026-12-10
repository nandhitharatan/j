(function () {
  function experiment(id) {
    return LAB_EXPERIMENTS.find(function (item) { return item.id === id; });
  }

  function replaceProgram(experimentId, index, details) {
    const item = experiment(experimentId);
    item.programs[index] = Object.assign({}, item.programs[index], details);
  }

  function addProgram(experimentId, details, index) {
    const programs = experiment(experimentId).programs;
    programs.splice(index === undefined ? programs.length : index, 0, details);
  }

  // Programs supplied by the student. The code below is kept as provided.
  replaceProgram(1, 0, {
    label: "Method Overloading (Overload.java)",
    aim: "To demonstrate method overloading.",
    code: String.raw`class Overloaddemo{
void test()
{
System.out.println("no parameters");
}
void test(int a)
{ 
System.out.println("a:" + a);
}
 void test(int a , int b)
{
System.out.println("a and b:"  + a+" "+ b);
}
double test(double a)
{System.out.println("double a:"+ a);
return a ;
}
}
class Overload{
public static void main (String args[] ){
Overloaddemo ob =new Overloaddemo ();
ob.test( );
ob.test(10);
ob.test(10,120);
ob.test(12.6);
}}`,
    output: "no parameters\na:10\na and b:10 120\ndouble a:12.6"
  });

  replaceProgram(1, 1, {
    label: "Constructor Overloading (Test.java)",
    aim: "To demonstrate constructor overloading.",
    code: String.raw`class Box {
double width, height, length;
Box( double  w, double h, double l){ //constructor 
width = w; 
height = h; 
length= l;
}
Box(){// constructor
width=height= length=0;
}
Box(double len){// constructor
width=height= length=len;
}
double volume(){//method 
return width*height*length;
}
}
class Test{
public static void main(String args[])
{
 Box ob1 = new Box(10,20,30);
 Box ob2 = new Box();
Box ob3 = new Box(3.09);
System.out.println(" parameter constructor :" + ob1.volume());
System.out.println("default constructor:" + ob2.volume());
System.out.println("one parameter constructor:" + ob3.volume());
}
}`,
    output: "parameter constructor :6000.0\ndefault constructor:0.0\none parameter constructor:29.503628999999997"
  });

  replaceProgram(2, 0, {
    label: "Single Inheritance (SingleInheritance.java)",
    aim: "To demonstrate single inheritance.",
    code: String.raw`class Employee{
 float salary=20000;}
class Programmer extends Employee
{ int bonus=5000;}
class SingleInheritance{
public static void main(String args[]){
Programmer p= new Programmer();
System.out.println("programmer salary:"+p.salary);
System.out.println("bonus:"+p.bonus);
}}`,
    output: "programmer salary:20000.0\nbonus:5000"
  });

  addProgram(2, {
    label: "Multilevel Inheritance (MultilevelInheritance.java)",
    aim: "To demonstrate multilevel inheritance.",
    code: String.raw`class Animal{
void eat(){
System.out.println("eating....");
}
}
class Dogs extends Animal{
void Bark(){
System.out.println("Barking....");
}
}
class BabyDog extends Dogs{
void weep()
{
System.out.println("weeping....");
}
}
class MultilevelInheritance{
public static void main(String args[]){
BabyDog d = new BabyDog();
d.eat();
d.Bark();
d.weep();
}
}`,
    output: "eating....\nBarking....\nweeping...."
  }, 1);

  replaceProgram(2, 2, {
    label: "Method Overriding (Overridding.java)",
    aim: "To demonstrate method overriding.",
    code: String.raw`class Animals {
void sounds(){
System.out.println("an animal makes sound");
}
}
class Dog extends Animals{
void sounds(){
System.out.println("dog braks....");
}
}
class Cat extends Animals{
void sounds(){
System.out.println("cat meow....");
}
}
class Overridding
{
public static void main(String args[]){
Animals a = new Animals();
Dog d = new Dog();
Cat c = new Cat();
a.sounds();
d.sounds();
c.sounds();
}
}`,
    output: "an animal makes sound\ndog braks....\ncat meow...."
  });

  replaceProgram(3, 0, {
    label: "Abstract Shapes (Abstractshapes.java)",
    aim: "To demonstrate abstract classes and abstract methods.",
    code: String.raw`// Abstract class
abstract class Shape {

    abstract void area();       // Abstract method to calculate area
    abstract void perimeter();  // Abstract method to calculate perimeter
}

// Circle class inherits Shape
class Circle extends Shape {

    void area() {               // Implementing area() method

        int r = 4;              // Radius of circle
        System.out.println("Area of circle: " + (3.14 * r * r));
    }

    void perimeter() {          // Implementing perimeter() method

        int r = 4;              // Radius of circle
        System.out.println("Perimeter of circle: " + (2 * 3.14 * r));
    }
}

// Triangle class inherits Shape
class Triangle extends Shape {

    void area() {               // Implementing area() method

        int b = 3, h = 4;       // Base and height of triangle
        System.out.println("Area of triangle: " + (0.5 * b * h));
    }

    void perimeter() {          // Implementing perimeter() method

        int a = 2, b = 4, c = 3; // Three sides of triangle
        System.out.println("Perimeter of triangle: " + (a + b + c));
    }
}

// Main class
public class Abstractshapes {

    public static void main(String args[]) {

        Shape s = new Circle(); // Parent reference refers to Circle object

        s.area();               // Calls Circle's area() method
        s.perimeter();          // Calls Circle's perimeter() method

        s = new Triangle();     // Same reference now refers to Triangle object

        s.area();               // Calls Triangle's area() method
        s.perimeter();          // Calls Triangle's perimeter() method
    }
}`,
    output: "Area of circle: 50.24\nPerimeter of circle: 25.12\nArea of triangle: 6.0\nPerimeter of triangle: 9"
  });

  replaceProgram(4, 0, {
    label: "Interface Shape (DemoShape.java)",
    aim: "To demonstrate interfaces.",
    code: String.raw`interface  shape{
double getarea();
}
class Rectangle implements shape{
double length=10, breadth= 5;
public double getarea(){
return length*breadth;
}
}
class Circle implements shape{
double radius =5;
public double getarea(){
return (3.14*radius*radius);
}
}
class Triangle implements shape{
double height=10, base= 5;
public double getarea(){
return (0.5*height*base);
}
}
public class  DemoShape{
public static void main( String args[]){
shape r = new Rectangle();
shape c = new Circle();
shape t= new Triangle(); 
System.out.println(  "the area of rectangles=" + r.getarea());
System.out.println( "the area of Circle=" + c.getarea());
System.out.println( "the area of Triangle =" + t.getarea());
}
}`,
    output: "the area of rectangles=50.0\nthe area of Circle=78.5\nthe area of Triangle =25.0"
  });

  replaceProgram(4, 1, {
    label: "Package Example (A.java and B.java)",
    aim: "To demonstrate creation and use of a package.",
    code: String.raw`// mypackage/A.java
package mypackage;
public class A{
public void add( int a, int b){
System.out.println(a+b);
}
public static void main(String args[])
{
  A ob= new A();
ob.add(1,3);
}
}

// B.java
import mypackage.A;
public class B{
public static void main(String args[]){
A obj = new A();
obj.add(1,2);
}
}
// compilation of A  javac  -d . mypackage\A.java`,
    output: "3"
  });

  replaceProgram(5, 0, {
    label: "Checked Exception (Checkedexcep.java)",
    aim: "To demonstrate handling of a checked exception.",
    code: String.raw`import java.io.*;
public class Checkedexcep
{
	public static void main(String[] args)
	{
		try
		{
			FileInputStream file = new FileInputStream("nonexistent.txt");
		}
		catch(IOException e)
     		{
		 	System.out.println("Caught IOException: "+e.getMessage());
		}
	 }
}`,
    output: "Caught IOException: nonexistent.txt (The system cannot find the file specified)"
  });

  replaceProgram(5, 1, {
    label: "Arithmetic Exception (Aedemo.java)",
    aim: "To demonstrate handling of an arithmetic exception.",
    code: String.raw`public class Aedemo
{	
	public static void main(String[] arg)
       {
		try{
			int x=100/0;
		}
		catch(ArithmeticException ae)
  		{
			System.out.println(ae);
		}
        }
}`,
    output: "java.lang.ArithmeticException: / by zero"
  });

  replaceProgram(5, 2, {
    label: "Custom Exception (ExceptionCustom.java)",
    aim: "To demonstrate a user-defined exception.",
    code: String.raw`class InvalidAgeException extends Exception
{
 	public InvalidAgeException(String m)
       {
	  super(m);
	}
}
public class ExceptionCustom
{
     public static void validate(int age) throws InvalidAgeException
    {
   	if(age<18)
        {
                throw new InvalidAgeException("Age must be 18 or above.");
         }
         System.out.println("valid age:"+age);
     }
     public static void main(String[] args)
     {
         try{
		validate(21);
              }
           catch(InvalidAgeException e)
           {
               System.out.println("caught Exception:" + e.getMessage());
            }
      }
}`,
    output: "valid age:21"
  });

  replaceProgram(6, 0, {
    label: "Thread Class (Restaurant.java)",
    aim: "To demonstrate creating threads by extending the Thread class.",
    code: String.raw`class CookingTask extends Thread
{
  private String task;
 CookingTask(String task){
this.task=task;
}
public void run(){
System.out.println(task + " is being prepared by" +  Thread.currentThread().getName()); 
}
}
public class Restaurant{
public static void main (String args[])
{
 Thread t1 = new CookingTask("Pasta");
Thread t2 = new CookingTask("Salad");
Thread t3 = new CookingTask("dessert");
Thread t4 = new CookingTask("Rice");
t1.run();
t2.run();
t3.run();
t4.run();
}}`,
    output: "Pasta is being prepared bymain\nSalad is being prepared bymain\ndessert is being prepared bymain\nRice is being prepared bymain"
  });

  replaceProgram(6, 2, {
    label: "Thread Synchronization (Simple.java)",
    aim: "To demonstrate thread synchronization.",
    code: String.raw`class Counter
{
    private int count = 0;

    public synchronized void increment()
    {
        count++;
    }

    public int getCount()
    {
        return count;
    }
}

public class Simple
{
    public static void main(String args[]) throws InterruptedException
    {
        Counter counter = new Counter();

        Thread t1 = new Thread(() ->
        {
            for(int i = 0; i < 100; i++)
            {
                counter.increment();
            }
        });

        Thread t2 = new Thread(() ->
        {
            for(int i = 0; i < 100; i++)
            {
                counter.increment();
            }
        });

        t1.start();
        t2.start();

        t1.join();
        t2.join();

        System.out.println("FINAL COUNT = " + counter.getCount());
    }
}`,
    output: "FINAL COUNT = 200"
  });

  replaceProgram(9, 0, {
    label: "Lambda Addition (Exp9a.java)",
    aim: "To demonstrate a lambda expression for addition.",
    code: String.raw`interface Add
{
int addition(int a, int b);
}
public class Demo
{
public static void main(String[] args)
{

 // Lambda expression to add two numbers
 Add add = (a, b) -> a + b;
 int result = add.addition(10, 20);
 System.out.println("Sum: " + result);
 }
}`,
    output: "Sum: 30"
  });

  addProgram(9, {
    label: "Functional Interface Lambda (Exp9a.java)",
    aim: "To demonstrate a lambda expression with a functional interface.",
    code: String.raw`interface FuncInterface{

 void abstractFun(int x);
 default void normalFun(){
 System.out.println("Hello");
 }
}
public class Exp9a{

 public static void main(String[] args){

 FuncInterface fobj = (int x) -> System.out.println(2 * x);
 fobj.abstractFun(5);
 }
}`,
    output: "10"
  }, 1);

  replaceProgram(10, 0, {
    label: "Student Registration Form (StudentRegistrationForm.java)",
    aim: "To create a student registration form using Swing.",
    code: String.raw`import javax.swing.*;
import java.awt.*;

public class StudentRegistrationForm {
    public static void main(String[] args) {
        // Frame and layout
        JFrame frame = new JFrame("Student Registration Form");
        frame.setSize(450, 400);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        frame.setLayout(new GridLayout(8, 2, 10, 10));

        // Form input components
        JLabel lblName = new JLabel("Student Name:");
        JTextField txtName = new JTextField();
        JLabel lblRoll = new JLabel("Roll Number:");
        JTextField txtRoll = new JTextField();
        JLabel lblGender = new JLabel("Gender:");
        JPanel genderPanel = new JPanel();
        JRadioButton male = new JRadioButton("Male");
        JRadioButton female = new JRadioButton("Female");
        ButtonGroup bg = new ButtonGroup();
        bg.add(male);
        bg.add(female);
        genderPanel.add(male);
        genderPanel.add(female);

        // Course, buttons and output area
        JLabel lblCourse = new JLabel("Course:");
        String courses[] = {"CSE", "ECE", "EEE", "MECH", "CIVIL"};
        JComboBox<String> comboCourse = new JComboBox<>(courses);
        JButton btnSubmit = new JButton("Submit");
        JButton btnClear = new JButton("Clear");
        JTextArea output = new JTextArea();
        output.setEditable(false);

        // Add all components to the frame
        frame.add(lblName);
        frame.add(txtName);
        frame.add(lblRoll);
        frame.add(txtRoll);
        frame.add(lblGender);
        frame.add(genderPanel);
        frame.add(lblCourse);
        frame.add(comboCourse);
        frame.add(btnSubmit);
        frame.add(btnClear);
        frame.add(new JLabel("Student Details:"));
        frame.add(new JScrollPane(output));

        // Submit button action
        btnSubmit.addActionListener(e -> {
            String name = txtName.getText();
            String roll = txtRoll.getText();
            String gender = "";

            if (male.isSelected())
                gender = "Male";
            else if (female.isSelected())
                gender = "Female";

            String course = comboCourse.getSelectedItem().toString();
            output.setText(
                "Student Registration Successful\n\n" +
                "Name : " + name +
                "\nRoll No: " + roll +
                "\nGender : " + gender +
                "\nCourse : " + course
            );
        });

        // Clear button action
        btnClear.addActionListener(e -> {
            txtName.setText("");
            txtRoll.setText("");
            bg.clearSelection();
            comboCourse.setSelectedIndex(0);
            output.setText("");
        });

        // Display the completed form
        frame.setVisible(true);
    }
}`,
    output: "A Student Registration Form window opens."
  });

  addProgram(10, {
    label: "GridBagLayout (GridBagDemo.java)",
    aim: "To demonstrate GridBagLayout using Swing.",
    code: String.raw`import java.awt.*;
import javax.swing.*;

class GridBagDemo {
    public static void main(String args[]) {
        JFrame f = new JFrame("GridBagLayout");

        f.setLayout(new GridBagLayout());

        GridBagConstraints c = new GridBagConstraints();

        c.gridx = 0;
        c.gridy = 0;
        f.add(new JButton("Button 1"), c);

        c.gridx = 1;
        c.gridy = 0;
        f.add(new JButton("Button 2"), c);

        c.gridx = 0;
        c.gridy = 1;
        c.gridwidth = 2;
        f.add(new JButton("Button 3"), c);

        f.setSize(300, 200);
        f.setVisible(true);
        f.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    }
}`,
    output: "A GridBagLayout window with three buttons opens."
  });
  // Syllabus corrections: retain one focused program for each required topic.
  replaceProgram(3, 0, {
    label: "Abstract Shape (area and perimeter)",
    aim: "To implement an abstract Shape class with calculateArea() and calculatePerimeter() methods.",
    code: String.raw`abstract class Shape {
    abstract void calculateArea();
    abstract void calculatePerimeter();
}

class Circle extends Shape {
    private final double radius = 4;

    void calculateArea() {
        System.out.println("Area of circle: " + (3.14 * radius * radius));
    }

    void calculatePerimeter() {
        System.out.println("Perimeter of circle: " + (2 * 3.14 * radius));
    }
}

class Triangle extends Shape {
    private final double base = 3;
    private final double height = 4;
    private final double side1 = 2;
    private final double side2 = 4;
    private final double side3 = 3;

    void calculateArea() {
        System.out.println("Area of triangle: " + (0.5 * base * height));
    }

    void calculatePerimeter() {
        System.out.println("Perimeter of triangle: " + (side1 + side2 + side3));
    }
}

public class AbstractShapes {
    public static void main(String[] args) {
        Shape circle = new Circle();
        circle.calculateArea();
        circle.calculatePerimeter();

        Shape triangle = new Triangle();
        triangle.calculateArea();
        triangle.calculatePerimeter();
    }
}`,
    output: "Area of circle: 50.24\nPerimeter of circle: 25.12\nArea of triangle: 6.0\nPerimeter of triangle: 9.0"
  });

  replaceProgram(4, 0, {
    label: "Shape Interface (getArea)",
    aim: "To implement the Shape interface using Rectangle, Circle and Triangle classes.",
    code: String.raw`interface Shape {
    double getArea();
}

class Rectangle implements Shape {
    private final double length = 10;
    private final double breadth = 5;

    public double getArea() {
        return length * breadth;
    }
}

class Circle implements Shape {
    private final double radius = 5;

    public double getArea() {
        return 3.14 * radius * radius;
    }
}

class Triangle implements Shape {
    private final double base = 5;
    private final double height = 10;

    public double getArea() {
        return 0.5 * base * height;
    }
}

public class DemoShape {
    public static void main(String[] args) {
        Shape rectangle = new Rectangle();
        Shape circle = new Circle();
        Shape triangle = new Triangle();

        System.out.println("Area of rectangle = " + rectangle.getArea());
        System.out.println("Area of circle = " + circle.getArea());
        System.out.println("Area of triangle = " + triangle.getArea());
    }
}`,
    output: "Area of rectangle = 50.0\nArea of circle = 78.5\nArea of triangle = 25.0"
  });

  // The checked, unchecked, custom, and logging examples are the four required exception topics.
  experiment(5).programs = [
    experiment(5).programs[0],
    experiment(5).programs[1],
    experiment(5).programs[2],
    experiment(5).programs[4]
  ];

  replaceProgram(6, 0, {
    label: "Thread Class",
    aim: "To create and run multiple threads by extending the Thread class.",
    code: String.raw`class CookingTask extends Thread {
    private final String task;

    CookingTask(String task) {
        this.task = task;
    }

    public void run() {
        System.out.println(task + " is being prepared by " + Thread.currentThread().getName());
    }
}

public class Restaurant {
    public static void main(String[] args) {
        Thread pasta = new CookingTask("Pasta");
        Thread salad = new CookingTask("Salad");
        Thread dessert = new CookingTask("Dessert");

        pasta.start();
        salad.start();
        dessert.start();
    }
}`,
    output: "The three preparation messages are printed in a non-deterministic order."
  });

  addProgram(6, {
    label: "Inter-thread Communication",
    aim: "To demonstrate inter-thread communication using wait() and notifyAll().",
    code: String.raw`class SharedMessage {
    private String message;
    private boolean available = false;

    synchronized void put(String value) throws InterruptedException {
        while (available) {
            wait();
        }
        message = value;
        available = true;
        System.out.println("Produced: " + message);
        notifyAll();
    }

    synchronized void get() throws InterruptedException {
        while (!available) {
            wait();
        }
        System.out.println("Consumed: " + message);
        available = false;
        notifyAll();
    }
}

public class InterThreadCommunication {
    public static void main(String[] args) {
        SharedMessage shared = new SharedMessage();

        Thread producer = new Thread(() -> {
            try {
                shared.put("Java Lab Message");
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });

        Thread consumer = new Thread(() -> {
            try {
                shared.get();
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });

        consumer.start();
        producer.start();
    }
}`,
    output: "Produced: Java Lab Message\nConsumed: Java Lab Message"
  });

  const collections = experiment(8);
  collections.programs = [
    collections.programs[0],
    collections.programs[1],
    {
      label: "HashSet Operations",
      aim: "To demonstrate insertion, deletion, searching and traversal using HashSet.",
      code: String.raw`import java.util.HashSet;

public class HashSetExample {
    public static void main(String[] args) {
        HashSet<String> courses = new HashSet<>();
        courses.add("Java");
        courses.add("Python");
        courses.add("C++");

        courses.remove("C++");
        System.out.println("Contains Java: " + courses.contains("Java"));

        for (String course : courses) {
            System.out.println(course);
        }
    }
}`,
      output: "Contains Java: true\nJava\nPython\n(The order of HashSet values can vary.)"
    },
    {
      label: "HashMap and TreeMap",
      aim: "To manage key-value data using HashMap and TreeMap.",
      code: String.raw`import java.util.HashMap;
import java.util.TreeMap;

public class MapExample {
    public static void main(String[] args) {
        HashMap<Integer, String> hashMap = new HashMap<>();
        hashMap.put(2, "Java");
        hashMap.put(1, "Python");

        TreeMap<Integer, String> treeMap = new TreeMap<>();
        treeMap.putAll(hashMap);

        System.out.println("HashMap: " + hashMap);
        System.out.println("TreeMap: " + treeMap);
    }
}`,
      output: "HashMap: {1=Python, 2=Java} (order can vary)\nTreeMap: {1=Python, 2=Java}"
    },
    {
      label: "Iterator and ListIterator",
      aim: "To traverse a collection using Iterator and ListIterator.",
      code: String.raw`import java.util.ArrayList;
import java.util.Iterator;
import java.util.ListIterator;

public class IteratorExample {
    public static void main(String[] args) {
        ArrayList<String> languages = new ArrayList<>();
        languages.add("Java");
        languages.add("Python");
        languages.add("C++");

        Iterator<String> iterator = languages.iterator();
        System.out.println("Forward using Iterator:");
        while (iterator.hasNext()) {
            System.out.println(iterator.next());
        }

        ListIterator<String> listIterator = languages.listIterator(languages.size());
        System.out.println("Backward using ListIterator:");
        while (listIterator.hasPrevious()) {
            System.out.println(listIterator.previous());
        }
    }
}`,
      output: "Forward using Iterator:\nJava\nPython\nC++\nBackward using ListIterator:\nC++\nPython\nJava"
    },
    {
      label: "Generic Class and Method",
      aim: "To demonstrate a type-safe generic class and generic method.",
      code: String.raw`class Box<T> {
    private final T value;

    Box(T value) {
        this.value = value;
    }

    void display() {
        System.out.println("Value: " + value);
    }
}

public class GenericExample {
    static <T> void printValue(T value) {
        System.out.println("Generic method: " + value);
    }

    public static void main(String[] args) {
        Box<Integer> integerBox = new Box<>(100);
        Box<String> stringBox = new Box<>("Java");

        integerBox.display();
        stringBox.display();
        printValue(95.5);
    }
}`,
      output: "Value: 100\nValue: Java\nGeneric method: 95.5"
    }
  ];

  // Keep exactly one program for each modern-Java syllabus topic.
  const modernJava = experiment(9);
  modernJava.programs = [
    modernJava.programs[1],
    modernJava.programs[2],
    modernJava.programs[3]
  ];

  // The Student Registration Form already covers Swing, layout, events, and lambda handling.
  experiment(10).programs = [experiment(10).programs[0]];

  // Use short, syllabus-focused names in the program index.
  experiment(5).programs[3].label = "Exception Logging";
  experiment(6).programs[1].label = "Runnable Interface";
  experiment(7).programs[0].label = "Byte Stream";
  experiment(7).programs[1].label = "Character Stream";
  experiment(7).programs[2].label = "Serialization and Deserialization";
  experiment(7).programs[3].label = "Try-with-resources";
}());
