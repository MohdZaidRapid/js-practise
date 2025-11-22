

CREATE TABLE employee2(
	empoyee_id INT PRIMARY KEY,
	name VARCHAR(100) NOT NULL,
	position VARCHAR(50),
	department VARCHAR(50),
	hire_date DATE,
	salary NUMERIC(10,2)
);

SELECT * FROM employee2;
 ALTER TABLE employee2
RENAME empolyee_id TO employee_id

INSERT INTO employee2 (empolyee_id,name,position,department,hire_date,salary)
VALUES (101,'Ajit Sharma', 'Data Analyst', 'Data Scientist', '2022-05-15', 65000.00),
(102,'Sneha Verma', 'Business Analyst', 'Product Manager', '2021-11-10', 72000.00),
(103,'Ravi Iyer', 'Software Engineer', 'Senior Engineer', '2023-03-01', 88000.00),
(104,'Neha Kapoor', 'UI/UX Designer', 'Lead Designer', '2020-07-25', 67000.00),
(105,'Karan Mehta', 'DevOps Engineer', 'Cloud Architect', '2019-09-18', 95000.00);



DELETE FROM employee2 
WHERE employee_id=105;

ALTER TABLE employee2
DROP COLUMN salary;

DROP TABLE IF EXISTS employee2;

DROP DATABASE IF EXISTS company;


