--CREATE TABLE menu(productID INTEGER PRIMARY KEY, name TEXT, price INTEGER, category TEXT, image TEXT);
--CREATE TABLE orders(orderID INTEGER PRIMARY KEY, cart_items TEXT, total_price INTEGER, pickup_time TEXT, order_status TEXT);
--CREATE TABLE accounts(accountID INTEGER PRIMARY KEY, username TEXT, password TEXT, accountRole TEXT);



--accounts, usernames, passwords
INSERT INTO accounts(accountID, username, password, accountRole) VALUES (1, 'student', 'student123', 'student');
INSERT INTO accounts(accountID, username, password, accountRole) VALUES (2, 'staff', 'staff123', 'staff');
INSERT INTO accounts(accountID, username, password, accountRole) VALUES (3, 'admin', 'admin123', 'admin');




--sandwichs:
INSERT INTO menu(productID, name, price, category, image) VALUES (1, 'Cheese & Tomato', 5, 'Sandwich', 'sandwich.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (2, 'Ham & Cheese', 5, 'Sandwich', 'sandwich.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (3, 'Egg & Lettuce w/Mayo', 5.6, 'Sandwich', 'sandwich.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (4, 'Sweet Chilli Chicken, Lettuce & Mayo', 5.6, 'Sandwich', 'sandwich.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (5, 'Chicken, Lettuce & Mayo', 5.6, 'Sandwich', 'sandwich.png');



--wraps:
INSERT INTO menu(productID, name, price, category, image) VALUES (6, 'Salad', 7.8, 'Wrap', 'wrap.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (7, 'Ham, Cheese, Tomato & Lettuce', 7.8, 'Wrap', 'wrap.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (8, 'Chicken, Avocado & Lettuce', 8.3, 'Wrap', 'wrap.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (9, 'Chicken & Salad', 8.3, 'Wrap', 'wrap.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (10, 'Ham & Salad', 7.8, 'Wrap', 'wrap.png');








--Drinks
INSERT INTO menu(productID, name, price, category, image) VALUES (11, 'Water', 3.1, 'Drinks', 'drink.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (12, 'Ice Tea', 5.2, 'Drinks', 'drink.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (13, 'Oak Milk', 3.8, 'Drinks', 'drink.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (14, 'Ice Break Coffee', 6.9, 'Drinks', 'drink.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (15, 'Hot Chocolate', 3.6, 'Drinks', 'drink.png');


--salads:
INSERT INTO menu(productID, name, price, category, image) VALUES (16, 'Caesar', 7.5, 'Salad', 'salad.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (17, 'Avocado Salad', 8.3, 'Salad', 'salad.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (18, 'Sweet Chilli Chicken', 8.3, 'Salad', 'salad.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (19, 'Chicken Caesar', 8.3, 'Salad', 'salad.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (20, 'Garden', 7.5, 'Salad', 'salad.png');


--turkish rolls:
INSERT INTO menu(productID, name, price, category, image) VALUES (21, 'Italian', 8.3, 'Turkish Roll', 'turkishroll.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (22, 'Schnitzel', 8.3, 'Turkish Roll', 'turkishroll.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (23, 'Sweet Chilli', 8.3, 'Turkish Roll', 'turkishroll.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (24, 'Leg Ham & Cheese', 8.3, 'Turkish Roll', 'turkishroll.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (25, 'Vegetarian', 8.3, 'Turkish Roll', 'turkishroll.png');


-- Rice Pasta:
INSERT INTO menu(productID, name, price, category, image) VALUES (26, 'Butter Chicken & Rice', 5.8, 'Rice & Pasta', 'ricepasta.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (27, 'Bolognese Pasta Beef Sauce', 5.8, 'Rice & Pasta', 'ricepasta.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (28, 'Carbonara Chicken', 5.8, 'Rice & Pasta', 'ricepasta.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (29, 'Fried Rice', 5.8, 'Rice & Pasta', 'ricepasta.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (30, 'Homemade Lasagna', 5.8, 'Rice & Pasta', 'ricepasta.png');

-- Sushi Rolls:
INSERT INTO menu(productID, name, price, category, image) VALUES (31, 'Tuna & Cucumber', 5.4 , 'Sushi Roll', 'sushiroll.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (32, 'Chicken & Avocado', 5.4, 'Sushi Roll', 'sushiroll.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (33, 'Vegetarian', 5.4, 'Sushi Roll', 'sushiroll.png');

-- Breakfast:
INSERT INTO menu(productID, name, price, category, image) VALUES (34, 'Fruit Pieces', 2.2, 'Breakfast', 'breakfast.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (35, 'Homemade Muffin', 5.4, 'Breakfast', 'breakfast.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (36, 'Hash Brown', 2.3, 'Breakfast', 'breakfast.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (37, 'Cheese Toasted Wrap', 4.2, 'Breakfast', 'breakfast.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (38, 'Ham & Cheese Toasted Wrap', 5.2, 'Breakfast', 'breakfast.png');

-- Pasteries:
INSERT INTO menu(productID, name, price, category, image) VALUES (39, 'Sausage Roll', 5.0, 'Pastry', 'pastry.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (40, 'Meat Pie Beef', 6.5, 'Pastry', 'pastry.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (41, 'Pepper Steak Pie', 6.7, 'Pastry', 'pastry.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (42, 'Spinach & Ricotta Roll', 6.9, 'Pastry', 'pastry.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (43, 'Potato Pie Beef', 7.2, 'Pastry', 'pastry.png');

-- Snacks:
INSERT INTO menu(productID, name, price, category, image) VALUES (44, 'Popcorn', 1.7, 'Snacks', 'snacks.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (45, 'Brownie', 1.7, 'Snacks', 'snacks.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (46, 'Jelly Bowl', 3.2, 'Snacks', 'snacks.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (47, 'Chocolate Mousse', 3.2, 'Snacks', 'snacks.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (48, 'Banana Bread', 3.6, 'Snacks', 'snacks.png');

-- Loaded Sub
INSERT INTO menu(productID, name, price, category, image) VALUES (49, 'BBQ Chicken, Cheese & Sauce', 6.5, 'Loaded Sub', 'loadedsubs.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (50, 'Pizza: Salami, Chicken & Cheese', 6.5, 'Loaded Sub', 'loadedsubs.png');

-- Hot Bites
INSERT INTO menu(productID, name, price, category, image) VALUES (51, 'Spicy Chicken Wings', 2.4, 'Hot Bites', 'hotbites.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (52, 'Chicken Tenders', 2.9, 'Hot Bites', 'hotbites.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (53, 'Garlic Bread Loaf', 3.5, 'Hot Bites', 'hotbites.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (54, 'Chicken Nuggets', 6.3, 'Hot Bites', 'hotbites.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (55, 'Potato Wedges', 5.7, 'Hot Bites', 'hotbites.png');

--Burgers
INSERT INTO menu(productID, name, price, category, image) VALUES (56, 'Chicken Burger Lettuce & Mayo', 6.4, 'Burger', 'burger.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (57, 'Beef & Cheese Burger Tomato Sauce', 7.1, 'Burger', 'burger.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (58, 'Aussie Burger', 7.1, 'Burger', 'burger.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (59, 'Vege Burger', 7.1, 'Burger', 'burger.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (60, 'Hot & Spicy Chicken Stacker', 8.5, 'Burger', 'burger.png');

--Mexican Nachos
INSERT INTO menu(productID, name, price, category, image) VALUES (61, 'Beef & Cheese', 7.2, 'Nachos', 'nachos.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (62, 'Cheesy Sauce', 7.2, 'Nachos', 'nachos.png');

--Doner Kebabs
INSERT INTO menu(productID, name, price, category, image) VALUES (63, 'Doner Kebab Meat & Cheese', 8.5, 'Doner Kebab', 'donerkebab.png');
INSERT INTO menu(productID, name, price, category, image) VALUES (64, 'Doner Kebab Meat & Salad', 9.5, 'Doner Kebab', 'donerkebab.png');





