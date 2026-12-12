-- Run AFTER schema.sql. Public links only. Edit later in the admin dashboard (social tab).
insert into social_links (platform, url, sort_order, is_visible) values
('YouTube', 'https://www.youtube.com/@chandramukhideb', 10, true),
('Instagram', 'https://www.instagram.com/chandramukhideb', 20, true),
('Blog', 'https://chandramukhideb.blogspot.com/', 30, true);
