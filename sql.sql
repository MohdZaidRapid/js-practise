Select * from employee;

INSERT INTO employee(name,position,department,hire_date,salary)
VALUES ('Ajit Sharma', 'Data Analyst', 'Data Scientist', '2022-05-15', 65000.00),
('Sneha Verma', 'Business Analyst', 'Product Manager', '2021-11-10', 72000.00),
('Ravi Iyer', 'Software Engineer', 'Senior Engineer', '2023-03-01', 88000.00),
('Neha Kapoor', 'UI/UX Designer', 'Lead Designer', '2020-07-25', 67000.00),
('Karan Mehta', 'DevOps Engineer', 'Cloud Architect', '2019-09-18', 95000.00);


TRUNCATE TABLE employee;

TRUNCATE TABLE employee RESTART IDENTITY;