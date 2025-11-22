DROP TABLE IF EXISTS users;

CREATE TABLE IF NOT EXISTS users(
user_id INT PRIMARY KEY,
name VARCHAR(50) NOT NULL,
email VARCHAR(100) NOT NULL,
age INT,
city VARCHAR(50)
);




SELECT *
FROM customers;


INSERT INTO users (user_id, name, email, age, city) VALUES
(1, 'Ajit Sharma', 'ajit.sharma@example.com', 28, 'Delhi'),
(2, 'Sneha Patel', 'sneha.patel@example.com', 32, 'Ahmedabad'),
(3, 'Ravi Kumar', 'ravi.kumar@example.com', 25, 'Bengaluru'),
(4, 'Priya Mehta', 'priya.mehta@example.com', 30, 'Mumbai'),
(5, 'Mohit Verma', 'mohit.verma@example.com', 35, 'Chandigarh');

--  alter table users 
--  RENAME name TO username;

SELECT username,city,age FROM users;

UPDATE users
SET age=28
WHERE username='Sneha Patel'; 

SELECT * FROM users ORDER BY user_id ASC;


UPDATE users 
SET city='Chennai'
Where age>=30;

UPDATE users 
SET age=31,city='kolkata'
WHERE username='Ajit Sharma'

UPDATE users
SET age=age+1
WHERE email LIKE '%@example.com';


Delete From users where user_id=6; 



-- to rename username column

ALTER TABLE users
RENAME COLUMN username TO full_name


-- To change datatype column data for ex it to SMALLINT

ALTER TABLE users
ALTER COLUMN age TYPE SMALLINT;

-- to add contraint city column
ALTER TABLE users 
ALTER COLUMN city SET NOT NULL;

ALTER TABLE users
DROP CONSTRAINT age;

-- to adding check contraint to age column 
ALTER TABLE users
ADD CONSTRAINT age check(age>=18);
 

INSERT INTO USERS(user_id,full_name,email,age,city) 
VALUES(6,'Vinod','rajesh@gmail.com',18,'Mumbai'); 


ALTER TABLE users
RENAME To customers;


