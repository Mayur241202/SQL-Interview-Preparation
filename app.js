// --- DATA: SQL INTERVIEW QUESTIONS ---
const questionsData = [
    // ⭐ SQL Basics
    {
        category: "Basics",
        q: "What is SQL?",
        a: "SQL (Structured Query Language) is a standard language for managing and manipulating relational databases. It's used to query, insert, update, and delete data, as well as create and modify database structures.",
        code: `-- Basic SQL query
SELECT name, email FROM users WHERE age > 25;`
    },
    {
        category: "Basics",
        q: "What are the types of SQL commands?",
        a: "DDL (Data Definition Language): CREATE, ALTER, DROP. DML (Data Manipulation Language): SELECT, INSERT, UPDATE, DELETE. DCL (Data Control Language): GRANT, REVOKE. TCL (Transaction Control Language): COMMIT, ROLLBACK, SAVEPOINT.",
        code: `-- DDL
CREATE TABLE users (id INT, name VARCHAR(100));

-- DML
SELECT * FROM users;

-- DCL
GRANT SELECT ON users TO user1;

-- TCL
BEGIN TRANSACTION;
UPDATE users SET name = 'John' WHERE id = 1;
COMMIT;`
    },
    {
        category: "Basics",
        q: "What is a database?",
        a: "A database is an organized collection of structured data stored electronically in a computer system. It allows for efficient data storage, retrieval, and management through a Database Management System (DBMS).",
        code: `-- Creating a database
CREATE DATABASE CompanyDB;

-- Using a database
USE CompanyDB;`
    },
    {
        category: "Basics",
        q: "What is a table?",
        a: "A table is a collection of related data organized in rows and columns within a database. Each row represents a record, and each column represents a field or attribute of that record.",
        code: `-- Creating a table
CREATE TABLE Employees (
    EmployeeID INT PRIMARY KEY,
    Name VARCHAR(100),
    Department VARCHAR(50),
    Salary DECIMAL(10,2)
);`
    },
    {
        category: "Basics",
        q: "What is a primary key?",
        a: "A Primary Key is a column (or set of columns) that uniquely identifies each record in a table. It must contain unique values and cannot contain NULL values. Each table can have only one primary key.",
        code: `-- Primary Key Definition
CREATE TABLE Students (
    StudentID INT PRIMARY KEY,
    Name VARCHAR(100),
    Email VARCHAR(100) UNIQUE
);

-- Alternative syntax
CREATE TABLE Students (
    StudentID INT,
    Name VARCHAR(100),
    PRIMARY KEY (StudentID)
);`
    },
    {
        category: "Basics",
        q: "What is a foreign key?",
        a: "A Foreign Key is a column (or set of columns) that establishes a link between two tables. It references the Primary Key of another table, ensuring referential integrity between the related tables.",
        code: `-- Creating tables with Foreign Key
CREATE TABLE Departments (
    DepartmentID INT PRIMARY KEY,
    DepartmentName VARCHAR(100)
);

CREATE TABLE Employees (
    EmployeeID INT PRIMARY KEY,
    Name VARCHAR(100),
    DepartmentID INT,
    FOREIGN KEY (DepartmentID) REFERENCES Departments(DepartmentID)
);`
    },
    {
        category: "Basics",
        q: "Difference between DBMS and RDBMS?",
        a: "DBMS (Database Management System) stores data as files with no relationship between them. RDBMS (Relational DBMS) stores data in tables with relationships defined through keys. RDBMS supports normalization, ACID properties, and complex queries using SQL. Examples: DBMS - XML, MS Access; RDBMS - MySQL, PostgreSQL, Oracle.",
        code: `-- RDBMS Example: Relationship between tables
CREATE TABLE Orders (
    OrderID INT PRIMARY KEY,
    CustomerID INT,
    OrderDate DATE,
    FOREIGN KEY (CustomerID) REFERENCES Customers(CustomerID)
);

-- This relationship concept doesn't exist in traditional DBMS`
    },
    {
        category: "Basics",
        q: "What is a constraint?",
        a: "Constraints are rules enforced on data columns in a table to ensure data accuracy and integrity. Common constraints include NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK, and DEFAULT.",
        code: `-- Various constraints
CREATE TABLE Users (
    UserID INT PRIMARY KEY,
    Username VARCHAR(50) NOT NULL UNIQUE,
    Email VARCHAR(100) NOT NULL UNIQUE,
    Age INT CHECK (Age >= 18),
    Status VARCHAR(20) DEFAULT 'Active',
    CreatedDate DATE NOT NULL
);`
    },
    {
        category: "Basics",
        q: "What is NULL value?",
        a: "NULL represents the absence of a value or unknown data. It is not the same as zero, empty string, or space. NULL means 'no data' or 'data not available'. You cannot use = to compare NULL; instead, use IS NULL or IS NOT NULL.",
        code: `-- Working with NULL
SELECT * FROM Employees WHERE ManagerID IS NULL;

SELECT * FROM Employees WHERE ManagerID IS NOT NULL;

-- Using COALESCE to handle NULL
SELECT Name, COALESCE(Phone, 'No Phone') AS PhoneNumber 
FROM Employees;`
    },

    // ⭐ SQL Commands
    {
        category: "Commands",
        q: "What is DDL?",
        a: "DDL (Data Definition Language) consists of commands that define or modify database structure. Main commands: CREATE (creates objects), ALTER (modifies structure), DROP (deletes objects), TRUNCATE (removes all records but keeps structure).",
        code: `-- DDL Examples
CREATE TABLE Products (ProductID INT, Name VARCHAR(100));

ALTER TABLE Products ADD Price DECIMAL(10,2);

DROP TABLE Products;

TRUNCATE TABLE Products;`
    },
    {
        category: "Commands",
        q: "What is DML?",
        a: "DML (Data Manipulation Language) consists of commands used to manipulate data within database objects. Main commands: SELECT (retrieve data), INSERT (add new records), UPDATE (modify existing records), DELETE (remove records).",
        code: `-- DML Examples
INSERT INTO Employees (Name, Salary) VALUES ('John', 50000);

SELECT Name, Salary FROM Employees WHERE Salary > 40000;

UPDATE Employees SET Salary = 55000 WHERE Name = 'John';

DELETE FROM Employees WHERE EmployeeID = 5;`
    },
    {
        category: "Commands",
        q: "What is DCL?",
        a: "DCL (Data Control Language) consists of commands that control access to data in the database. Main commands: GRANT (gives users access privileges), REVOKE (removes access privileges).",
        code: `-- DCL Examples
GRANT SELECT, INSERT ON Employees TO user1;

GRANT ALL PRIVILEGES ON DATABASE CompanyDB TO admin_user;

REVOKE INSERT ON Employees FROM user1;`
    },
    {
        category: "Commands",
        q: "What is TCL?",
        a: "TCL (Transaction Control Language) consists of commands that manage transactions in the database. Main commands: COMMIT (saves changes permanently), ROLLBACK (undoes changes), SAVEPOINT (creates a point to rollback to).",
        code: `-- TCL Examples
START TRANSACTION;

UPDATE Accounts SET Balance = Balance - 100 WHERE AccountID = 1;
UPDATE Accounts SET Balance = Balance + 100 WHERE AccountID = 2;

COMMIT;

-- With Rollback
START TRANSACTION;
DELETE FROM Employees WHERE EmployeeID = 10;
ROLLBACK;`
    },
    {
        category: "Commands",
        q: "Difference between DELETE, TRUNCATE, and DROP?",
        a: "DELETE removes rows one by one and can have a WHERE clause (DML, slower, can be rolled back). TRUNCATE removes all rows at once without logging individual deletions (DDL, faster, cannot be rolled back easily). DROP removes the entire table structure and data (DDL, cannot be rolled back).",
        code: `-- DELETE (removes specific rows)
DELETE FROM Employees WHERE Department = 'HR';

-- TRUNCATE (removes all rows, keeps structure)
TRUNCATE TABLE Employees;

-- DROP (removes table completely)
DROP TABLE Employees;`
    },
    {
        category: "Commands",
        q: "Difference between WHERE and HAVING?",
        a: "WHERE filters rows before grouping (used with individual rows). HAVING filters groups after GROUP BY (used with aggregate functions). WHERE cannot use aggregate functions; HAVING can. WHERE is processed before GROUP BY; HAVING is processed after.",
        code: `-- WHERE (filters individual rows)
SELECT * FROM Employees WHERE Salary > 50000;

-- HAVING (filters grouped results)
SELECT Department, AVG(Salary) as AvgSalary
FROM Employees
GROUP BY Department
HAVING AVG(Salary) > 50000;

-- Using both together
SELECT Department, COUNT(*) as EmpCount
FROM Employees
WHERE Status = 'Active'
GROUP BY Department
HAVING COUNT(*) > 5;`
    },
    {
        category: "Commands",
        q: "What is DISTINCT?",
        a: "DISTINCT is used to return only unique values from a column, eliminating duplicate rows from the result set. It can be applied to one or multiple columns.",
        code: `-- Get unique departments
SELECT DISTINCT Department FROM Employees;

-- Get unique combinations
SELECT DISTINCT Department, City FROM Employees;

-- Count unique values
SELECT COUNT(DISTINCT Department) as UniqueDepartments 
FROM Employees;`
    },
    {
        category: "Commands",
        q: "What is ORDER BY?",
        a: "ORDER BY is used to sort the result set in ascending (ASC) or descending (DESC) order based on one or more columns. Default is ascending order. It's always used at the end of a query.",
        code: `-- Ascending order (default)
SELECT Name, Salary FROM Employees ORDER BY Salary;

-- Descending order
SELECT Name, Salary FROM Employees ORDER BY Salary DESC;

-- Multiple columns
SELECT Name, Department, Salary 
FROM Employees 
ORDER BY Department ASC, Salary DESC;`
    },
    {
        category: "Commands",
        q: "What is GROUP BY?",
        a: "GROUP BY is used to group rows that have the same values in specified columns into summary rows. It's typically used with aggregate functions (COUNT, SUM, AVG, MAX, MIN) to perform calculations on each group.",
        code: `-- Count employees per department
SELECT Department, COUNT(*) as EmployeeCount
FROM Employees
GROUP BY Department;

-- Average salary by department
SELECT Department, AVG(Salary) as AvgSalary
FROM Employees
GROUP BY Department;

-- Multiple columns grouping
SELECT Department, City, COUNT(*) as Count
FROM Employees
GROUP BY Department, City;`
    },

    // ⭐ Joins (Very Important)
    {
        category: "Joins",
        q: "What is a JOIN?",
        a: "A JOIN is used to combine rows from two or more tables based on a related column between them. It allows you to retrieve data from multiple tables in a single query by establishing relationships.",
        code: `-- Basic JOIN example
SELECT e.Name, d.DepartmentName
FROM Employees e
JOIN Departments d ON e.DepartmentID = d.DepartmentID;`
    },
    {
        category: "Joins",
        q: "Types of JOINs in SQL?",
        a: "Main types: INNER JOIN (returns matching rows from both tables), LEFT JOIN (all rows from left + matching from right), RIGHT JOIN (all rows from right + matching from left), FULL OUTER JOIN (all rows from both tables), SELF JOIN (table joined with itself), CROSS JOIN (Cartesian product).",
        code: `-- INNER JOIN
SELECT * FROM A INNER JOIN B ON A.id = B.id;

-- LEFT JOIN
SELECT * FROM A LEFT JOIN B ON A.id = B.id;

-- RIGHT JOIN
SELECT * FROM A RIGHT JOIN B ON A.id = B.id;

-- FULL OUTER JOIN
SELECT * FROM A FULL OUTER JOIN B ON A.id = B.id;`
    },
    {
        category: "Joins",
        q: "Difference between INNER JOIN and LEFT JOIN?",
        a: "INNER JOIN returns only the rows that have matching values in both tables (intersection). LEFT JOIN returns all rows from the left table and matching rows from the right table; if no match, NULL values are returned for right table columns.",
        code: `-- INNER JOIN (only matching records)
SELECT s.Name, c.CourseName
FROM Students s
INNER JOIN Courses c ON s.CourseID = c.CourseID;

-- LEFT JOIN (all students, even without courses)
SELECT s.Name, c.CourseName
FROM Students s
LEFT JOIN Courses c ON s.CourseID = c.CourseID;`
    },
    {
        category: "Joins",
        q: "Difference between LEFT JOIN and RIGHT JOIN?",
        a: "LEFT JOIN returns all rows from the left table and matching rows from the right table (NULLs for non-matching right rows). RIGHT JOIN returns all rows from the right table and matching rows from the left table (NULLs for non-matching left rows). They are mirror images of each other.",
        code: `-- LEFT JOIN
SELECT e.Name, d.DepartmentName
FROM Employees e
LEFT JOIN Departments d ON e.DepartmentID = d.DepartmentID;

-- RIGHT JOIN (equivalent by swapping tables)
SELECT e.Name, d.DepartmentName
FROM Employees e
RIGHT JOIN Departments d ON e.DepartmentID = d.DepartmentID;`
    },
    {
        category: "Joins",
        q: "What is FULL OUTER JOIN?",
        a: "FULL OUTER JOIN returns all records when there is a match in either the left or the right table. It combines the results of both LEFT JOIN and RIGHT JOIN. Rows without matches show NULL for the non-matching table's columns. Note: MySQL doesn't support FULL OUTER JOIN directly; use UNION of LEFT and RIGHT JOIN.",
        code: `-- Standard SQL (PostgreSQL, SQL Server)
SELECT * FROM Customers
FULL OUTER JOIN Orders ON Customers.ID = Orders.CustomerID;

-- MySQL Workaround
SELECT * FROM Customers
LEFT JOIN Orders ON Customers.ID = Orders.CustomerID
UNION
SELECT * FROM Customers
RIGHT JOIN Orders ON Customers.ID = Orders.CustomerID;`
    },
    {
        category: "Joins",
        q: "What is SELF JOIN?",
        a: "A SELF JOIN is a regular join where a table is joined with itself. It's primarily used to query hierarchical data or to compare rows within the same table. You must use aliases to distinguish between the two instances of the same table.",
        code: `-- Employee-Manager Hierarchy
SELECT e.Name AS EmployeeName, m.Name AS ManagerName
FROM Employees e
INNER JOIN Employees m ON e.ManagerID = m.EmployeeID;

-- Find employees in the same city
SELECT A.Name AS Employee1, B.Name AS Employee2, A.City
FROM Employees A
INNER JOIN Employees B 
    ON A.City = B.City 
    AND A.EmployeeID < B.EmployeeID;`
    },

    // ⭐ Functions
    {
        category: "Functions",
        q: "What are aggregate functions?",
        a: "Aggregate functions are mathematical functions that take a collection of values (usually a column) as input and calculate a single summary value as output. The Big 5 are: COUNT(), SUM(), AVG(), MAX(), MIN(). They are frequently used with GROUP BY to provide summaries per category.",
        code: `-- Basic aggregate functions
SELECT 
    COUNT(*) AS TotalStudents,
    AVG(Score) AS AverageScore,
    MAX(Score) AS HighestScore,
    MIN(Score) AS LowestScore,
    SUM(Score) AS TotalScore
FROM Students;

-- With GROUP BY
SELECT Department, 
       MAX(Salary) AS HighestSalary,
       MIN(Salary) AS LowestSalary
FROM Employees
GROUP BY Department;`
    },
    {
        category: "Functions",
        q: "What is COUNT()?",
        a: "COUNT() returns the number of rows that match a specified criterion. COUNT(*) counts all rows including NULLs. COUNT(column) counts non-NULL values in that column. COUNT(DISTINCT column) counts unique non-NULL values.",
        code: `-- Count all rows
SELECT COUNT(*) AS TotalEmployees FROM Employees;

-- Count non-NULL values
SELECT COUNT(ManagerID) AS EmployeesWithManager FROM Employees;

-- Count unique values
SELECT COUNT(DISTINCT Department) AS UniqueDepartments 
FROM Employees;`
    },
    {
        category: "Functions",
        q: "What is SUM()?",
        a: "SUM() returns the total sum of a numeric column. It ignores NULL values. It's commonly used to calculate totals like total sales, total salary, etc.",
        code: `-- Total salary of all employees
SELECT SUM(Salary) AS TotalSalary FROM Employees;

-- Sum by department
SELECT Department, SUM(Salary) AS DepartmentTotal
FROM Employees
GROUP BY Department;`
    },
    {
        category: "Functions",
        q: "What is AVG()?",
        a: "AVG() returns the average value of a numeric column. It ignores NULL values in the calculation. It's used to find mean values like average salary, average score, etc.",
        code: `-- Average salary
SELECT AVG(Salary) AS AverageSalary FROM Employees;

-- Average by department
SELECT Department, AVG(Salary) AS AvgSalary
FROM Employees
GROUP BY Department;

-- Average with condition
SELECT AVG(Salary) AS AvgSalary 
FROM Employees 
WHERE Department = 'IT';`
    },
    {
        category: "Functions",
        q: "What is MAX() and MIN()?",
        a: "MAX() returns the highest value in a column. MIN() returns the lowest value in a column. Both work with numeric, date, and string data types (for strings, it uses alphabetical order).",
        code: `-- Find highest and lowest salary
SELECT MAX(Salary) AS HighestSalary, 
       MIN(Salary) AS LowestSalary 
FROM Employees;

-- Per department
SELECT Department, 
       MAX(Salary) AS MaxSalary,
       MIN(Salary) AS MinSalary
FROM Employees
GROUP BY Department;`
    },
    {
        category: "Functions",
        q: "What are string functions in SQL?",
        a: "String functions are built-in tools to manipulate and process text data. Common ones: CONCAT() (joins strings), LENGTH() (string length), UPPER()/LOWER() (case conversion), SUBSTRING() (extract portion), TRIM() (remove spaces), REPLACE() (swap text).",
        code: `-- Concatenation
SELECT CONCAT(FirstName, ' ', LastName) AS FullName FROM Employees;

-- Case conversion
SELECT LOWER(Email) AS CleanEmail FROM Users;

-- Substring extraction
SELECT SUBSTRING('2024-Semester1', 1, 4) AS Year;

-- Length
SELECT Username FROM Users WHERE LENGTH(Password) < 8;

-- Replace
SELECT REPLACE(Phone, '-', '') AS CleanPhone FROM Contacts;`
    },

    // ⭐ Subqueries & Views
    {
        category: "Subqueries",
        q: "What is a subquery?",
        a: "A subquery, also known as a nested query or inner query, is a query embedded within another SQL query. The inner query executes first, and its result is passed to the outer query to be used as a filter or condition. Types: Scalar (single value), Row (single row), Table (multiple rows).",
        code: `-- Scalar subquery (single value)
SELECT Name, Salary
FROM Employees
WHERE Salary > (SELECT AVG(Salary) FROM Employees);

-- Subquery with IN (list of values)
SELECT CustomerName
FROM Customers
WHERE CustomerID IN (
    SELECT CustomerID FROM Orders WHERE City = 'New York'
);

-- Subquery in FROM clause
SELECT Department, AvgSalary
FROM (
    SELECT Department, AVG(Salary) as AvgSalary
    FROM Employees
    GROUP BY Department
) AS DeptStats
WHERE AvgSalary > 50000;`
    },
    {
        category: "Subqueries",
        q: "Difference between subquery and join?",
        a: "JOIN combines columns from multiple tables into a single result set side-by-side. SUBQUERY (nested query) returns data to be used by the main query for filtering/conditions but doesn't necessarily display that data. JOINs are generally faster for large datasets. Use JOIN when you need data from both tables; use SUBQUERY when you only need to filter based on another table.",
        code: `-- Using JOIN (displaying data from both tables)
SELECT Students.Name, Courses.CourseName
FROM Students
INNER JOIN Courses ON Students.CourseID = Courses.CourseID;

-- Using SUBQUERY (filtering only, no course name shown)
SELECT Name
FROM Students
WHERE CourseID IN (SELECT CourseID FROM Courses);`
    },
    {
        category: "Views",
        q: "What is a view?",
        a: "A View is a virtual table based on the result-set of an SQL statement. It doesn't store data physically; it stores the query definition. Views are used for security (restrict access to specific columns), simplicity (encapsulate complex queries), and consistency. Data in a view is always up-to-date with underlying tables.",
        code: `-- Creating a view (hiding salary column)
CREATE VIEW PublicEmployeeInfo AS
SELECT EmployeeID, Name, Email
FROM Employees;

-- Using the view
SELECT * FROM PublicEmployeeInfo;

-- Complex join as a view
CREATE VIEW StudentCourseList AS
SELECT s.Name AS StudentName, c.CourseName
FROM Students s
JOIN Courses c ON s.CourseID = c.CourseID;

-- Dropping a view
DROP VIEW PublicEmployeeInfo;`
    },
    {
        category: "Indexing",
        q: "What is an index?",
        a: "An index is a data structure (usually a B-tree) that improves the speed of data retrieval operations on a table. It works like the index at the back of a textbook—instead of scanning every row (full table scan), the database jumps directly to the correct location.",
        code: `-- Creating an index
CREATE INDEX idx_email ON Users(Email);

-- Creating a unique index
CREATE UNIQUE INDEX idx_username ON Users(Username);

-- Composite index (multiple columns)
CREATE INDEX idx_name_dept ON Employees(LastName, Department);

-- Dropping an index
DROP INDEX idx_email ON Users;`
    },
    {
        category: "Indexing",
        q: "Why are indexes used?",
        a: "Indexes are used to: 1) Drastically speed up SELECT queries (data retrieval), 2) Reduce disk I/O by avoiding full table scans, 3) Improve performance of WHERE, JOIN, and ORDER BY operations. Trade-offs: they slow down INSERT, UPDATE, DELETE (must update both table and index) and consume extra storage space.",
        code: `-- Without index (slow for large tables)
SELECT * FROM Users WHERE Email = 'john@example.com';

-- After creating index (fast)
CREATE INDEX idx_email ON Users(Email);
SELECT * FROM Users WHERE Email = 'john@example.com';

-- Index helps with ORDER BY
SELECT Name, Salary FROM Employees ORDER BY Salary DESC;
-- If index exists on Salary, sorting is much faster`
    },

    // ⭐ Normalization & Keys
    {
        category: "Normalization",
        q: "What is normalization?",
        a: "Normalization is the process of organizing data in a database to reduce redundancy (duplicates) and improve data integrity. It involves breaking down large tables into smaller, related tables. Main goal: ensure data is stored logically, preventing update, delete, and insert anomalies. Most practical applications aim for 3NF (Third Normal Form).",
        code: `-- Before Normalization (Bad Design)
CREATE TABLE UnnormalizedStudent (
    StudentID INT,
    StudentName VARCHAR(100),
    ClassName VARCHAR(50),
    ClassRoom VARCHAR(10)
);
-- Problem: If 30 students are in 'Math', we repeat 'Room 101' 30 times

-- After Normalization (Good Design)
CREATE TABLE Classes (
    ClassID INT PRIMARY KEY,
    ClassName VARCHAR(50),
    ClassRoom VARCHAR(10)
);

CREATE TABLE Students (
    StudentID INT PRIMARY KEY,
    StudentName VARCHAR(100),
    ClassID INT,
    FOREIGN KEY (ClassID) REFERENCES Classes(ClassID)
);`
    },
    {
        category: "Normalization",
        q: "Types of normalization?",
        a: "1NF (First Normal Form): Each cell contains atomic (single) values, no repeating groups. 2NF (Second Normal Form): Must be in 1NF + no partial dependencies (all non-key columns depend on the entire primary key). 3NF (Third Normal Form): Must be in 2NF + no transitive dependencies (non-key columns don't depend on other non-key columns). BCNF (Boyce-Codd): Stricter version of 3NF.",
        code: `-- 1NF Violation (Bad)
CREATE TABLE StudentSubjects (
    ID INT,
    Subjects VARCHAR(100) -- Stores "Math, Science"
);

-- 1NF Solution (Good)
CREATE TABLE StudentSubjects (
    ID INT,
    Subject VARCHAR(50) -- Stores "Math" in one row, "Science" in another
);

-- 3NF Violation (Bad)
CREATE TABLE StudentAddress (
    ID INT PRIMARY KEY,
    ZipCode VARCHAR(10),
    City VARCHAR(50) -- City depends on ZipCode, not ID
);

-- 3NF Solution (Good)
CREATE TABLE Students (
    ID INT PRIMARY KEY,
    ZipCode VARCHAR(10)
);

CREATE TABLE ZipCodes (
    ZipCode VARCHAR(10) PRIMARY KEY,
    City VARCHAR(50)
);`
    },
    {
        category: "Normalization",
        q: "What is denormalization?",
        a: "Denormalization is a database optimization technique where we intentionally add redundant data to a normalized database to improve read performance. By duplicating data or pre-calculating values, we reduce the number of complex joins needed for frequent queries. Trade-off: faster reads but slower writes and more storage. Commonly used in Data Warehouses (OLAP) or heavy reporting systems.",
        code: `-- Normalized (Slow Read)
-- Query runs every time a profile page loads
SELECT COUNT(*) FROM Posts WHERE UserID = 101;

-- Denormalized (Fast Read)
CREATE TABLE Users (
    UserID INT PRIMARY KEY,
    UserName VARCHAR(50),
    PostCount INT DEFAULT 0 -- Redundant data stored
);

-- Now the query is instant
SELECT PostCount FROM Users WHERE UserID = 101;

-- Note: Must update PostCount every time a user creates a post`
    },
    {
        category: "Keys",
        q: "What is a candidate key?",
        a: "A Candidate Key is a column, or set of columns, that can uniquely identify a record in a table. It's essentially a 'candidate' for the Primary Key position. A table can have multiple candidate keys (e.g., EmployeeID, Email, SocialSecurityNumber). We pick one as the Primary Key; the others become Alternate Keys. Rule: It must be unique and minimal.",
        code: `-- Multiple candidate keys
CREATE TABLE Users (
    UserID INT PRIMARY KEY,      -- Selected Candidate Key
    Email VARCHAR(100) UNIQUE,   -- Alternate Candidate Key
    Phone VARCHAR(20) UNIQUE,    -- Alternate Candidate Key
    Name VARCHAR(50)
);

-- All three (UserID, Email, Phone) are candidate keys
-- We chose UserID as the Primary Key`
    },
    {
        category: "Keys",
        q: "What is a composite key?",
        a: "A Composite Key is a key that consists of two or more columns combined to create a unique identity. We use it when a single column isn't enough to uniquely identify a record. Common example: StudentCourses table where neither StudentID nor CourseID alone is unique, but the combination (StudentID, CourseID) is unique.",
        code: `-- Composite Primary Key
CREATE TABLE StudentGrades (
    StudentID INT,
    CourseID INT,
    Grade CHAR(1),
    PRIMARY KEY (StudentID, CourseID)
);

-- This ensures a student can only have ONE grade per course
-- Trying to insert (101, 201) twice will fail`
    },

    // ⭐ Transactions
    {
        category: "Transactions",
        q: "What is a transaction?",
        a: "A transaction is a single logical unit of work that typically consists of multiple database operations. The defining characteristic is that it is atomic—it follows the 'all-or-nothing' principle. Example: Bank transfer (deduct from Account A, add to Account B). If any part fails, the entire transaction is rolled back. Transactions follow ACID properties.",
        code: `-- Basic Transaction (Money Transfer)
START TRANSACTION;

UPDATE Accounts SET Balance = Balance - 100 WHERE AccountID = 'A';
UPDATE Accounts SET Balance = Balance + 100 WHERE AccountID = 'B';

COMMIT; -- Save permanently

-- Handling Errors
START TRANSACTION;

UPDATE Inventory SET Stock = Stock - 1 WHERE ItemID = 101;
-- Oops, user has no credit!
ROLLBACK; -- Cancel everything`
    },
    {
        category: "Transactions",
        q: "What are ACID properties?",
        a: "ACID stands for Atomicity, Consistency, Isolation, Durability—the four key properties that ensure reliable processing of database transactions. Atomicity: All-or-nothing (transaction is indivisible). Consistency: Database goes from one valid state to another (constraints satisfied). Isolation: Concurrent transactions don't interfere. Durability: Once committed, changes are permanent even after system failure.",
        code: `-- Demonstrating ACID
START TRANSACTION;

-- Atomicity: Both updates succeed together or fail together
UPDATE Accounts SET Balance = Balance - 100 WHERE ID = 1;
UPDATE Accounts SET Balance = Balance + 100 WHERE ID = 2;

-- Consistency: If ID 2 doesn't exist, FK violation, whole transaction fails

COMMIT; -- Durability: Changes are permanent

-- Isolation: Other users don't see partial results (just one account debited)`
    },
    {
        category: "Transactions",
        q: "What is COMMIT?",
        a: "COMMIT is used to permanently save the changes made during the current transaction. Once executed, the changes are written to the database and cannot be undone. It also releases any locks the transaction was holding on the data. Think of it as hitting 'Save' in a video game.",
        code: `-- Commit example
START TRANSACTION;

INSERT INTO Orders (OrderID, CustomerID, Total) 
VALUES (1001, 5, 250.00);

COMMIT; -- The order is now permanently saved

-- After COMMIT, you cannot ROLLBACK`
    },
    {
        category: "Transactions",
        q: "What is ROLLBACK?",
        a: "ROLLBACK is the undo button. It reverts all changes made since the start of the transaction (or the last commit), restoring the database to its previous state. It's typically used when an error occurs during a transaction. Think of it as 'Load Last Save' in a video game.",
        code: `-- Rollback example
START TRANSACTION;

DELETE FROM Students WHERE StudentID = 101;

-- Realize it was a mistake!
ROLLBACK; -- The student is back, nothing happened

-- Correct deletion
START TRANSACTION;
DELETE FROM Students WHERE StudentID = 101;
COMMIT; -- Now the student is gone forever`
    },
    {
        category: "Transactions",
        q: "What is SAVEPOINT?",
        a: "SAVEPOINT creates an intermediate marker or 'checkpoint' within a transaction. This allows us to perform a partial rollback—undoing changes only back to that specific point without discarding the entire transaction. Think of it as a 'Quick Save' before a boss fight in a video game.",
        code: `-- Savepoint example
START TRANSACTION;

INSERT INTO Classes (ClassName) VALUES ('Math 101');
SAVEPOINT class_created; -- Quick Save

INSERT INTO Students (Name, ClassID) VALUES ('John', 1);

-- Oops! Wrong student name
ROLLBACK TO SAVEPOINT class_created;

-- Now we're back to just having 'Math 101' created
INSERT INTO Students (Name, ClassID) VALUES ('Jane', 1);

COMMIT;`
    },

    // ⭐ Window Functions
    {
        category: "Window Functions",
        q: "What is a window function?",
        a: "A Window Function performs a calculation across a set of table rows that are related to the current row. Unlike GROUP BY which collapses rows, window functions keep all original rows and add a new column with the calculated result (like running total or rank). Defined using OVER() clause with optional PARTITION BY and ORDER BY.",
        code: `-- Assigning a Rank
SELECT
    Name,
    Department,
    Salary,
    ROW_NUMBER() OVER (PARTITION BY Department ORDER BY Salary DESC) AS Rank
FROM Employees;

-- Running Total
SELECT
    Date,
    DailySales,
    SUM(DailySales) OVER (ORDER BY Date) AS RunningTotal
FROM Sales;

-- Compare to previous row
SELECT
    Date,
    Sales,
    LAG(Sales) OVER (ORDER BY Date) AS PreviousDaySales
FROM DailySales;`
    },
    {
        category: "Window Functions",
        q: "Difference between GROUP BY and window functions",
        a: "GROUP BY collapses multiple rows into a single summary row (reduces dimensionality). Window Functions retain the original rows and add the summary value as a new column (keeps dimensionality). Use GROUP BY for high-level reports; use Window Functions for row-level analysis with comparisons to aggregates.",
        code: `-- GROUP BY (Summary View - 3 rows)
SELECT Department, SUM(Salary) as TotalSalary
FROM Employees
GROUP BY Department;
-- Output: HR | 9000; IT | 12000; Sales | 8000

-- Window Function (Detailed View - 100 rows)
SELECT
    Name,
    Department,
    Salary,
    SUM(Salary) OVER (PARTITION BY Department) as DeptTotalSalary
FROM Employees;
-- Output: John | HR | 4000 | 9000; Jane | HR | 5000 | 9000; etc.`
    },
    {
        category: "Window Functions",
        q: "What does OVER() do?",
        a: "The OVER() clause is used with window functions to define the 'window' (or subset of rows) that the function should operate on. Without OVER(), SUM() is a regular aggregate. With OVER(), it becomes a window function that keeps rows visible. Inside OVER(), you can use PARTITION BY (groups), ORDER BY (sorts), and ROWS/RANGE (frames).",
        code: `-- Empty OVER() (entire result set)
SELECT
    Name,
    Salary,
    AVG(Salary) OVER() as CompanyAvgSalary
FROM Employees;

-- OVER(PARTITION BY ...) (per category)
SELECT
    Name,
    Department,
    Salary,
    AVG(Salary) OVER(PARTITION BY Department) as DeptAvgSalary
FROM Employees;

-- OVER(ORDER BY ...) (running/cumulative)
SELECT
    Date,
    Sales,
    SUM(Sales) OVER(ORDER BY Date) as RunningTotal
FROM DailySales;`
    },
    {
        category: "Window Functions",
        q: "Explain ROW_NUMBER()",
        a: "ROW_NUMBER() is a window function that assigns a unique, sequential integer to each row in a result set. It starts at 1 and increments by 1 for each row. Unlike RANK(), it does not handle ties—it forces a unique number for every row. Commonly used for pagination, deduplication, and finding top N records per group.",
        code: `-- Basic Numbering
SELECT
    Name,
    Salary,
    ROW_NUMBER() OVER (ORDER BY Salary DESC) AS Rank
FROM Employees;

-- Numbering with Partitions (resets per department)
SELECT
    Name,
    Department,
    Salary,
    ROW_NUMBER() OVER (PARTITION BY Department ORDER BY Salary DESC) AS Rank
FROM Employees;

-- Finding Duplicates (keep most recent)
SELECT * FROM (
    SELECT
        OrderID, CustomerID, OrderDate,
        ROW_NUMBER() OVER (PARTITION BY CustomerID ORDER BY OrderDate DESC) as rn
    FROM Orders
) AS RankedOrders
WHERE rn = 1;`
    },
    {
        category: "Window Functions",
        q: "RANK() vs DENSE_RANK()",
        a: "Both assign a rank to rows based on an ordered column. RANK() leaves gaps in ranking when there are ties (1, 1, 3, 4...). DENSE_RANK() does not leave gaps (1, 1, 2, 3...). Use DENSE_RANK() when you want to find the 'Second Highest Salary' and don't want to accidentally skip rank #2 due to ties.",
        code: `-- RANK() (with gaps)
SELECT
    Name,
    Score,
    RANK() OVER (ORDER BY Score DESC) as 'Rank'
FROM Players;
-- Result: Alice | 100 | 1; Bob | 100 | 1; Charlie | 90 | 3

-- DENSE_RANK() (no gaps)
SELECT
    Name,
    Score,
    DENSE_RANK() OVER (ORDER BY Score DESC) as 'DenseRank'
FROM Players;
-- Result: Alice | 100 | 1; Bob | 100 | 1; Charlie | 90 | 2`
    },
    {
        category: "Window Functions",
        q: "Basic PARTITION BY",
        a: "PARTITION BY is a clause used inside OVER() to divide the result set into groups (partitions) so that a calculation can be performed separately for each group. It's like GROUP BY but doesn't collapse rows. The window function is applied to each partition independently, and the counter/calculation resets for each new partition.",
        code: `-- Department Average (without collapsing rows)
SELECT
    Name,
    Department,
    Salary,
    AVG(Salary) OVER (PARTITION BY Department) AS DeptAvgSalary
FROM Employees;
-- John (HR) sees HR average; Bob (IT) sees IT average

-- Ranking within Department
SELECT
    Name,
    Department,
    Salary,
    RANK() OVER (PARTITION BY Department ORDER BY Salary DESC) AS RankInDept
FROM Employees;
-- Rank resets to 1 for each new department`
    },

    // ⭐ Practical / Scenario-Based
    {
        category: "Practical",
        q: "How do you find duplicate records in SQL?",
        a: "To find duplicate records, use GROUP BY combined with HAVING COUNT(*) > 1. Group by the column(s) that define uniqueness (like Email or Username), then filter for groups that have more than one entry. To delete duplicates while keeping one original, use a CTE with ROW_NUMBER() window function.",
        code: `-- Finding Duplicates
SELECT Email, COUNT(*) as Count
FROM Users
GROUP BY Email
HAVING COUNT(*) > 1;

-- Finding duplicate combinations (multiple columns)
SELECT Name, City, COUNT(*)
FROM Users
GROUP BY Name, City
HAVING COUNT(*) > 1;

-- Deleting Duplicates (using CTE & Window Function)
WITH DuplicateCTE AS (
    SELECT
        UserID,
        ROW_NUMBER() OVER (
            PARTITION BY Email
            ORDER BY UserID ASC
        ) AS RowNum
    FROM Users
)
DELETE FROM Users
WHERE UserID IN (
    SELECT UserID FROM DuplicateCTE WHERE RowNum > 1
);`
    },
    {
        category: "Practical",
        q: "How do you fetch the second highest salary?",
        a: "Three methods: 1) LIMIT/OFFSET (MySQL): Sort descending, skip first, take second. 2) Subquery: Find MAX salary less than the absolute MAX. 3) DENSE_RANK (most robust for ties): Assign dense ranks, filter for rank = 2. Method 3 is best when multiple employees share the top salary.",
        code: `-- Method 1: Limit/Offset (MySQL)
SELECT Salary
FROM Employees
ORDER BY Salary DESC
LIMIT 1 OFFSET 1;

-- Method 2: Subquery (Generic SQL)
SELECT MAX(Salary)
FROM Employees
WHERE Salary < (SELECT MAX(Salary) FROM Employees);

-- Method 3: Dense Rank (Handles Ties)
SELECT DISTINCT Salary
FROM (
    SELECT Salary, DENSE_RANK() OVER (ORDER BY Salary DESC) as RankVal
    FROM Employees
) as RankedSalaries
WHERE RankVal = 2;`
    },
    {
        category: "Practical",
        q: "How do you delete duplicate rows?",
        a: "With window functions: Use CTE with ROW_NUMBER() partitioned by duplicate columns, then delete where row number > 1. Without window functions: Use Self Join to identify and delete rows with higher IDs that have matching data, or use a Temporary Table to store unique records, truncate original, and insert back.",
        code: `-- Method 1: Window Function (Modern)
WITH DuplicateCTE AS (
    SELECT UserID,
           ROW_NUMBER() OVER (PARTITION BY Email ORDER BY UserID ASC) AS RowNum
    FROM Users
)
DELETE FROM Users
WHERE UserID IN (SELECT UserID FROM DuplicateCTE WHERE RowNum > 1);

-- Method 2: Self Join (Without Window Functions)
DELETE t1
FROM Users t1
INNER JOIN Users t2
WHERE
    t1.Email = t2.Email
    AND t1.ID > t2.ID;

-- Method 3: Temporary Table
CREATE TABLE TempUsers AS SELECT * FROM Users GROUP BY Email;
TRUNCATE TABLE Users;
INSERT INTO Users SELECT * FROM TempUsers;
DROP TABLE TempUsers;`
    },
    {
        category: "Practical",
        q: "Difference between CHAR and VARCHAR?",
        a: "CHAR is fixed-length: CHAR(10) always uses 10 bytes, padding short strings with spaces. Faster for retrieval but wastes space. Use for fixed-length data like country codes ('USA', 'IND'). VARCHAR is variable-length: VARCHAR(10) only uses needed bytes plus 1-2 bytes for length. Slower but space-efficient. Use for variable-length data like names, emails.",
        code: `-- Defining tables
CREATE TABLE UserData (
    CountryCode CHAR(3),         -- Always 3 letters
    FullName VARCHAR(100)        -- Varies from "Jo" to long names
);

-- Storage Comparison
-- Input: "Hi"
-- CHAR(5): Stores "Hi   " (5 bytes)
-- VARCHAR(5): Stores "Hi" + 1 length byte (3 bytes)`
    },
    {
        category: "Practical",
        q: "How do you optimize SQL queries?",
        a: "Key strategies: 1) Avoid SELECT * (fetch only needed columns). 2) Use Indexes on columns used in WHERE, JOIN, ORDER BY. 3) Avoid functions on indexed columns in WHERE (breaks index usage). 4) Use JOINs instead of correlated subqueries. 5) Use LIMIT for large results. 6) Use EXPLAIN to analyze query execution plan. 7) Optimize joins by ensuring Foreign Key columns are indexed.",
        code: `-- Bad: SELECT *
SELECT * FROM Employees;

-- Good: Specify columns
SELECT Name, Email FROM Employees;

-- Bad: Function on indexed column
SELECT * FROM Orders WHERE YEAR(OrderDate) = 2023;

-- Good: Use range (index-friendly)
SELECT * FROM Orders WHERE OrderDate BETWEEN '2023-01-01' AND '2023-12-31';

-- Creating index for optimization
CREATE INDEX idx_email ON Users(Email);

-- Using EXPLAIN to analyze
EXPLAIN SELECT * FROM Users WHERE Email = 'john@test.com';`
    },
    {
        category: "Practical",
        q: "How do you implement 'If-Else' logic in SQL? (CASE Statement)",
        a: "Use the CASE statement to create conditional logic (like if-else or switch) inside SQL queries. It evaluates conditions row-by-row and returns specific values based on those conditions. Commonly used to categorize data, create derived columns, or handle NULL values.",
        code: `-- Basic CASE
SELECT
    StudentName,
    Score,
    CASE
        WHEN Score >= 90 THEN 'A'
        WHEN Score >= 80 THEN 'B'
        WHEN Score >= 70 THEN 'C'
        ELSE 'F'
    END AS Grade
FROM Students;

-- CASE in WHERE clause
SELECT Name, Salary
FROM Employees
WHERE 
    CASE 
        WHEN Department = 'Sales' THEN Salary > 50000
        ELSE Salary > 40000
    END;

-- CASE for conditional aggregation
SELECT
    Department,
    SUM(CASE WHEN Gender = 'M' THEN 1 ELSE 0 END) AS MaleCount,
    SUM(CASE WHEN Gender = 'F' THEN 1 ELSE 0 END) AS FemaleCount
FROM Employees
GROUP BY Department;`
    },
    {
        category: "Practical",
        q: "Difference between UNION and UNION ALL?",
        a: "Both combine results of two queries vertically (stacking rows). UNION removes duplicate rows from the final result (slower, requires sorting/filtering). UNION ALL includes all rows including duplicates (faster, just appends). Use UNION when you need unique results; use UNION ALL when duplicates are acceptable or data is already unique.",
        code: `-- UNION (removes duplicates)
SELECT Name FROM Students
UNION
SELECT Name FROM Teachers;

-- UNION ALL (keeps duplicates)
SELECT Name FROM Students
UNION ALL
SELECT Name FROM Teachers;

-- Performance difference
-- If Students has "John" and Teachers has "John"
-- UNION returns one "John"
-- UNION ALL returns two "John" entries`
    },
    {
        category: "Practical",
        q: "Pattern Matching (Wildcards)",
        a: "Use LIKE operator with wildcards for pattern matching. % matches any sequence of characters (zero or more). _ (underscore) matches exactly one character. Commonly used to find records that start with, end with, or contain specific text.",
        code: `-- Starts with 'A'
SELECT * FROM Users WHERE Name LIKE 'A%';

-- Ends with 'son'
SELECT * FROM Users WHERE Name LIKE '%son';

-- Contains 'gmail'
SELECT * FROM Users WHERE Email LIKE '%gmail%';

-- Second letter is 'a'
SELECT * FROM Users WHERE Name LIKE '_a%';

-- Exactly 5 characters
SELECT * FROM Users WHERE Code LIKE '_____';

-- NOT LIKE
SELECT * FROM Users WHERE Email NOT LIKE '%spam%';`
    },
    {
        category: "Coding Problems",
        q: "Employees Earning More Than Their Managers",
        a: "Write a solution to find employees who earn more than their managers. This requires a Self Join where you treat the Employee table as two tables: one for employees and one for managers, then compare salaries.",
        code: `-- Table: Employee (id, name, salary, managerId)
SELECT e.name AS Employee
FROM Employee e
INNER JOIN Employee m
    ON e.managerId = m.id
WHERE e.salary > m.salary;`
    },
    {
        category: "Coding Problems",
        q: "Duplicate Emails",
        a: "Write a solution to report all duplicate emails. Group by email and use HAVING to find emails that appear more than once.",
        code: `-- Table: Person (id, email)
SELECT email
FROM Person
GROUP BY email
HAVING COUNT(email) > 1;`
    },
    {
        category: "Coding Problems",
        q: "Department Highest Salary",
        a: "Find employees who have the highest salary in each department. Use a window function (RANK or DENSE_RANK) partitioned by department, ordered by salary descending, then filter for rank = 1.",
        code: `-- Tables: Employee (id, name, salary, departmentId), Department (id, name)
SELECT Department, Employee, Salary
FROM (
    SELECT
        d.name AS Department,
        e.name AS Employee,
        e.salary AS Salary,
        RANK() OVER (PARTITION BY e.departmentId ORDER BY e.salary DESC) as rnk
    FROM Employee e
    JOIN Department d ON e.departmentId = d.id
) AS RankedTable
WHERE rnk = 1;`
    },
    {
        category: "Coding Problems",
        q: "Rising Temperature",
        a: "Find all dates with higher temperatures compared to the previous date (yesterday). Use Self Join with DATEDIFF to compare consecutive dates.",
        code: `-- Table: Weather (id, recordDate, temperature)
SELECT w1.id
FROM Weather w1
INNER JOIN Weather w2
    ON DATEDIFF(w1.recordDate, w2.recordDate) = 1
WHERE w1.temperature > w2.temperature;`
    },
    {
        category: "Coding Problems",
        q: "Swap Salary (Update Query)",
        a: "Write a single update statement to swap all 'f' and 'm' values in the sex column. Use CASE statement inside UPDATE to swap values without creating a temporary table.",
        code: `-- Table: Salary (id, name, sex, salary)
UPDATE Salary
SET sex = CASE
    WHEN sex = 'm' THEN 'f'
    WHEN sex = 'f' THEN 'm'
    ELSE sex
END;`
    },
    {
        category: "Coding Problems",
        q: "Department Highest Salary (Without Window Functions)",
        a: "Alternative solution for finding department highest salary without using window functions. Use a subquery with GROUP BY to find max salary per department, then use IN clause to filter for employees with those (department, salary) combinations.",
        code: `-- Alternative without Window Functions
SELECT
    d.Name AS Department,
    e.Name AS Employee,
    e.Salary
FROM Employee e
JOIN Department d ON e.DepartmentId = d.Id
WHERE (e.DepartmentId, e.Salary) IN (
    SELECT DepartmentId, MAX(Salary)
    FROM Employee
    GROUP BY DepartmentId
);

-- Note: This works for Top 1, but breaks for "Top 3"
-- Window functions with rank <= 3 are more flexible`
    }
];


// --- RENDER LOGIC ---
const qList = document.getElementById('questions-list');

function renderQuestions(filter = "") {
    qList.innerHTML = "";
    questionsData.forEach((item, index) => {
        if (item.q.toLowerCase().includes(filter) || item.a.toLowerCase().includes(filter)) {
            let tagClass = "tag-core";
            if (item.category === "Joins") tagClass = "tag-web";
            if (item.category === "Window Functions") tagClass = "tag-async";
            if (item.category === "Aggregation") tagClass = "tag-data";
            if (item.category === "Coding") tagClass = "tag-practical";
            if (item.category === "Optimization") tagClass = "tag-security";
            if (item.category === "Advanced") tagClass = "tag-modules";

            const html = `
                <div class="accordion-item">
                    <div class="accordion-header" onclick="toggleQ(this)">
                        <span><span class="tag ${tagClass}">${item.category}</span>${index + 1}. ${item.q}</span>
                        <span class="icon">+</span>
                    </div>
                    <div class="accordion-body">
                        <div class="accordion-content">
                            <p>${item.a}</p>
                            <div class="code-container">
                                <button class="copy-btn" onclick="copyCode(this)">Copy Script</button>
                                <pre><code>${escapeHtml(item.code)}</code></pre>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            qList.insertAdjacentHTML('beforeend', html);
        }
    });
}

function escapeHtml(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// --- INTERACTION FUNCTIONS ---
function showTab(tabId) {
    document.querySelectorAll('.section').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    
    const btns = document.querySelectorAll('.tab-btn');
    if (tabId === 'theory') btns[0].classList.add('active');
    else btns[1].classList.add('active');
    
    window.scrollTo(0, 0);
}

function toggleQ(header) {
    const body = header.nextElementSibling;
    const icon = header.querySelector('.icon');
    
    if (body.style.maxHeight) {
        body.style.maxHeight = null;
        icon.innerText = "+";
    } else {
        body.style.maxHeight = body.scrollHeight + "px";
        icon.innerText = "-";
    }
}

function copyCode(btn) {
    const codeBlock = btn.nextElementSibling;
    const codeText = codeBlock.innerText;
    
    navigator.clipboard.writeText(codeText).then(() => {
        const originalText = btn.innerText;
        btn.innerText = "Copied!";
        btn.style.background = "#10b981";
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.background = "var(--accent)";
        }, 2000);
    });
}

function filterQuestions() {
    const input = document.getElementById('search').value.toLowerCase();
    renderQuestions(input);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    document.getElementById('theme-icon').innerText = newTheme === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('theme', newTheme);
}

// Scroll to top functionality
window.onscroll = function() {
    const scrollBtn = document.getElementById('scrollToTop');
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        scrollBtn.classList.add('show');
    } else {
        scrollBtn.classList.remove('show');
    }
};

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Load theme preference
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
document.getElementById('theme-icon').innerText = savedTheme === 'dark' ? '☀️' : '🌙';

// Initial Render
renderQuestions();
