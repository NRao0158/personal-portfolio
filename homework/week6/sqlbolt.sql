-- Lesson 1
-- Task 1
SELECT title FROM movies;

-- Task 2
SELECT director FROM movies;

-- Task 3
SELECT title, director FROM movies;

-- Task 4
SELECT title, year FROM movies;

-- Task 5
SELECT * FROM movies;

-- Lesson 2
-- Task 1
SELECT * FROM movies WHERE id = 6;

-- Task 2
SELECT * FROM movies WHERE year BETWEEN 2000 AND 2010;

-- Task 3
SELECT * FROM movies WHERE year NOT BETWEEN 2000 AND 2010;

-- Task 4
SELECT title, year FROM movies ORDER BY year ASC LIMIT 5;

-- Lesson 3
-- Task 1
SELECT * FROM movies WHERE title LIKE 'Toy Story%';

-- Task 2
SELECT * FROM movies WHERE director = 'John Lasseter';

-- Task 3
SELECT title, director FROM movies WHERE director != 'John Lasseter';

-- Task 4
SELECT * FROM movies WHERE title LIKE 'WALL-%';

-- Lesson 4
-- Task 1
SELECT DISTINCT director FROM movies ORDER BY director ASC;

-- Task 2
SELECT * FROM movies ORDER BY year DESC LIMIT 4;

-- Task 3
SELECT * FROM movies ORDER BY title ASC LIMIT 5;

-- Task 4
SELECT * FROM movies ORDER BY title ASC LIMIT 5 OFFSET 5;

-- SQL Review: Simple SELECT Queries
-- Task 1
SELECT city, population FROM north_american_cities WHERE country = 'Canada';

-- Task 2
SELECT * FROM north_american_cities WHERE country = 'United States' ORDER BY latitude DESC;

-- Task 3
SELECT * FROM north_american_cities WHERE longitude < -87.629798 ORDER BY longitude ASC;

-- Task 4
SELECT city, population FROM north_american_cities WHERE country = 'Mexico' ORDER BY population DESC LIMIT 2;

-- Task 5
SELECT city, population FROM north_american_cities WHERE country = 'United States' ORDER BY population DESC LIMIT 2 OFFSET 2;