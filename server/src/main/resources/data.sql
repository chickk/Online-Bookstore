DELETE FROM book;
ALTER TABLE book AUTO_INCREMENT = 1001;
DELETE FROM category;
ALTER TABLE category AUTO_INCREMENT = 1001;
INSERT INTO `category` (`name`) VALUES ('Fictions'),('Romance'),('Mystery'),
                                       ('Travel'), ('Art');
INSERT INTO `book` (title, author, description, price, rating, is_public,
                    is_featured, category_id) VALUES ('The Coast Road', 'Alan Murrin', '', '$14.67', 0, FALSE, FALSE,
                                                      1001);
INSERT INTO `book` (title, author, description, price, rating, is_public,
                    is_featured, category_id) VALUES ('Norwegian Wood', 'Haruki Murakami',
                                                      'Set in Tokyo during the late 1960s, the story follows Toru Watanabe, a college student navigating the complexities of relationships as he grapples with the haunting memories of his first love, Naoko.', '$11.82', 0, FALSE, FALSE, 1001);
INSERT INTO `book` (title, author, description, price, rating, is_public,
                    is_featured, category_id) VALUES ('Evenings and Weekends', 'Oisín McKenna', '', '$15.72',
                                                      0, False, FALSE, 1001);
INSERT INTO `book` (title, author, description, price, rating, is_public,
                    is_featured, category_id) VALUES ('Call Me By Your Name', 'André Aciman', '"Call Me By Your Name" is the story of a sudden and powerful romance that blooms between seventeen-year-old Elio and his father''s house guest Oliver during a restless summer on the Italian Riviera.', '$7.93', 0,
                                                      TRUE, FALSE, 1001);
INSERT INTO `book` (title, author, description, price, rating, is_public,
                    is_featured, category_id) VALUES ('Nobody''s Fool', 'Richard Russo', '', '$12.03', 0,
                                                      FALSE, FALSE, 1001);
INSERT INTO `book` (title, author, description, price, rating, is_public,
                    is_featured, category_id) VALUES ('Moon Of The Crusted Snow', 'Waubgeshig Rice', '',
                                                      '$5.99', 0, TRUE, FALSE, 1001);
INSERT INTO `book` (title, author, description, price, rating, is_public,
                    is_featured, category_id) VALUES ('The Last Letter', 'Rebecca Yarros', '', '$5.09', 0, TRUE,
                                                      FALSE, 1002);
INSERT INTO `book` (title, author, description, price, rating, is_public,
                    is_featured, category_id) VALUES ('Ugly Love', 'Colleen Hoover', '',
                                                      '$3.94', 0, TRUE, FALSE, 1002);
INSERT INTO `book` (title, author, description, price, rating, is_public,
                    is_featured, category_id) VALUES ('Beach Read', 'Emily Henry', 'Two writers. One holiday. A romcom waiting to happen...',
                                                      '$10.63', 0, FALSE, FALSE, 1002);
INSERT INTO `book` (title, author, description, price, rating, is_public,
                    is_featured, category_id) VALUES ('The Judge''s List', 'John Grisham', '', '$8.03', 0,
                                                      TRUE, FALSE, 1003);
INSERT INTO `book` (title, author, description, price, rating, is_public,
                    is_featured, category_id) VALUES ('The Inmate', 'Freida McFadden', '"There are three rules Brooke Sullivan must follow as a new nurse practitioner at a men''s maximum-security prison: 1) Treat all prisoners with respect; 2) Never reveal any personal information; 3) Never EVER become too friendly with the inmates.', '$7.99', 0, TRUE,
                                                      FALSE, 1003);
INSERT INTO `book` (title, author, description, price, rating, is_public,
                    is_featured, category_id) VALUES ('You Like It Darker: Stories', 'Stephen King', '"... twelve stories that delve into the darker part of life -- both metaphorical and literal."',
                                                      '$19.43', 0, FALSE, FALSE, 1003);
INSERT INTO `book` (title, author, description, price, rating, is_public,
                    is_featured, category_id) VALUES ('All Good People Here', 'Ashley Flowers', '', '$9.95', 0,
                                                      FALSE, FALSE, 1003);
INSERT INTO `book` (title, author, description, price, rating, is_public,
                    is_featured, category_id) VALUES ('Into the Wild', 'Jon Krakauer', '','$20.10', 0,
                                                      FALSE, FALSE, 1004);
INSERT INTO `book` (title, author, description, price, rating, is_public,
                    is_featured, category_id) VALUES ('The Message', 'Ta-Nehisi Coates', 'With his bestseller, Between the World and Me, Ta-Nehisi Coates established himself as a unique voice in his generation of American authors; a brilliant writer and thinker in the tradition of James Baldwin.',
                                                      '$23.41', 0, FALSE, FALSE, 1004);
INSERT INTO `book` (title, author, description, price, rating, is_public,
                    is_featured, category_id) VALUES ('Fodor''s Washington, D.C.', 'Fodor''s Travel Guides', '', '$14.47', 0, TRUE,
                                                      FALSE, 1004);
INSERT INTO `book` (title, author, description, price, rating, is_public,
                    is_featured, category_id) VALUES ('Virginia', 'National Geographic Maps (Compiled by)', 'The front side is an easy-to-read road map with insets of: - Washington DC area - Charlottesville - Lynchburg - Roanoke - Southwest Virginia - Colonial National Historical Park The back includes: - Maps and information for Richmond and Hampton Roads - Information for Shenandoah National Park - Points of interest - Scenic drive - Park Service sites in Virginia','$54.59', 0,
                                                      FALSE, FALSE, 1004);
INSERT INTO `book` (title, author, description, price, rating, is_public,
                    is_featured, category_id) VALUES ('The Arts: A Visual Encyclopedia', 'DK', '','$13.62', 0,
                                                      TRUE, FALSE, 1005);
INSERT INTO `book` (title, author, description, price, rating, is_public,
                    is_featured, category_id) VALUES ('Hokusai', 'Rhiannon Paget', '','$17.34', 0,
                                                      TRUE, FALSE, 1005);
INSERT INTO `book` (title, author, description, price, rating, is_public,
                    is_featured, category_id) VALUES ('Van Gogh: The Complete Paintings', 'Ingo F Walther', 'This comprehensive study of Vincent van Gogh (1853-1890) pairs a detailed monograph on his life and art with a complete catalogue of his 871 paintings.','$43.39', 0,
                                                      FALSE, FALSE, 1005);