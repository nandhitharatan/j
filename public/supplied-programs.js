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
    code: String.raw`import javax.swing.*; // Imports Swing classes used to create GUI components like JFrame, JLabel, JButton, JTextField, etc.
import java.awt.*; // Imports AWT classes used for layouts, colors, fonts, and other GUI features.

public class StudentRegistrationForm { // Declares a public class named StudentRegistrationForm.

    public static void main(String[] args) { // Main method: execution of the Java program starts here.

        // Create Frame
        JFrame frame = new JFrame("Student Registration Form"); // Creates a window with the title Student Registration Form.
        frame.setSize(450, 400); // Sets the width of the window to 450 pixels and height to 400 pixels.
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE); // Closes the application when the user clicks the close button.

        // Layout Manager
        frame.setLayout(new GridLayout(8, 2, 10, 10)); // Arranges components in 8 rows and 2 columns with 10-pixel horizontal and vertical gaps.

        // Student Name
        JLabel lblName = new JLabel("Student Name:"); // Creates a label displaying Student Name.
        JTextField txtName = new JTextField(); // Creates a text field where the student enters their name.

        // Roll Number
        JLabel lblRoll = new JLabel("Roll Number:"); // Creates a label displaying Roll Number.
        JTextField txtRoll = new JTextField(); // Creates a text field where the student enters their roll number.

        // Gender
        JLabel lblGender = new JLabel("Gender:"); // Creates a label displaying Gender.
        JPanel genderPanel = new JPanel(); // Creates a panel to hold the gender radio buttons.

        JRadioButton male = new JRadioButton("Male"); // Creates a radio button with the text Male.
        JRadioButton female = new JRadioButton("Female"); // Creates a radio button with the text Female.

        ButtonGroup bg = new ButtonGroup(); // Creates a group to ensure only one gender radio button can be selected.
        bg.add(male); // Adds the Male radio button to the ButtonGroup.
        bg.add(female); // Adds the Female radio button to the ButtonGroup.

        genderPanel.add(male); // Adds the Male radio button to the gender panel.
        genderPanel.add(female); // Adds the Female radio button to the gender panel.

        // Course
        JLabel lblCourse = new JLabel("Course:"); // Creates a label displaying Course.
        String courses[] = {"CSE", "ECE", "EEE", "MECH", "CIVIL"}; // Creates a string array containing the available courses.

        JComboBox<String> comboCourse = new JComboBox<>(courses); // Creates a drop-down list containing the courses from the array.

        // Buttons
        JButton btnSubmit = new JButton("Submit"); // Creates a Submit button.
        JButton btnClear = new JButton("Clear"); // Creates a Clear button.

        // Output Area
        JTextArea output = new JTextArea(); // Creates a text area to display the registered student details.
        output.setEditable(false); // Prevents the user from manually editing the output text area.

        // Add Components
        frame.add(lblName); // Adds the Student Name label to the frame.
        frame.add(txtName); // Adds the Name text field to the frame.

        frame.add(lblRoll); // Adds the Roll Number label to the frame.
        frame.add(txtRoll); // Adds the Roll Number text field to the frame.

        frame.add(lblGender); // Adds the Gender label to the frame.
        frame.add(genderPanel); // Adds the panel containing the gender radio buttons to the frame.

        frame.add(lblCourse); // Adds the Course label to the frame.
        frame.add(comboCourse); // Adds the Course drop-down list to the frame.

        frame.add(btnSubmit); // Adds the Submit button to the frame.
        frame.add(btnClear); // Adds the Clear button to the frame.

        frame.add(new JLabel("Student Details:")); // Creates and adds a label displaying Student Details.
        frame.add(new JScrollPane(output)); // Adds the output text area inside a scroll pane.

        // Submit Button Event
        btnSubmit.addActionListener(e -> { // Registers an action listener that executes when the Submit button is clicked.

            String name = txtName.getText(); // Gets the entered student name from the Name text field.
            String roll = txtRoll.getText(); // Gets the entered roll number from the Roll Number text field.

            String gender = ""; // Declares a string variable for gender and initializes it with an empty string.

            if (male.isSelected()) // Checks whether the Male radio button is selected.
                gender = "Male"; // Assigns Male to the gender variable if Male is selected.
            else if (female.isSelected()) // Checks whether the Female radio button is selected if Male is not selected.
                gender = "Female"; // Assigns Female to the gender variable if Female is selected.

            String course = comboCourse.getSelectedItem().toString(); // Gets the selected course from the drop-down list and converts it to a String.

            output.setText( // Sets the text displayed in the output text area.
                "Student Registration Successful\n\n" + // Displays a success message followed by two newline characters.
                "Name : " + name + // Displays the student name by joining the text with the name variable.
                "\nRoll No: " + roll + // Displays the roll number on a new line.
                "\nGender : " + gender + // Displays the selected gender on a new line.
                "\nCourse : " + course // Displays the selected course on a new line.
            ); // Ends the setText() statement.
        }); // Ends the Submit button's action listener.

        // Clear Button Event
        btnClear.addActionListener(e -> { // Registers an action listener that executes when the Clear button is clicked.

            txtName.setText(""); // Clears the Name text field.
            txtRoll.setText(""); // Clears the Roll Number text field.
            bg.clearSelection(); // Removes the selected gender radio button.
            comboCourse.setSelectedIndex(0); // Selects the first course in the drop-down list, which is CSE.
            output.setText(""); // Clears the student details displayed in the output area.

        }); // Ends the Clear button's action listener.

        // Display Frame
        frame.setVisible(true); // Makes the registration form window visible on the screen.
    } // Ends the main() method.
} // Ends the StudentRegistrationForm class.`,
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
}());
