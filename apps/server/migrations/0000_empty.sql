CREATE TABLE `dishes`
(
    `id`              text PRIMARY KEY NOT NULL,
    `name`            text             NOT NULL,
    `normalized_name` text             NOT NULL,
    `type`            text             NOT NULL,
    CONSTRAINT "course" CHECK ("dishes"."type" in ('salad', 'first', 'second', 'drink', 'dessert'))
);
--> statement-breakpoint
CREATE UNIQUE INDEX `dishes_normalized_name_unique` ON `dishes` (`normalized_name`);
--> statement-breakpoint
CREATE UNIQUE INDEX `dishes_id_type_unique` ON `dishes` (`id`, `type`);
--> statement-breakpoint
CREATE TABLE `menus`
(
    `id`          text PRIMARY KEY NOT NULL,
    `day_of_week` text             NOT NULL,
    `variant`     text             NOT NULL,
    CONSTRAINT "week" CHECK ("menus"."day_of_week" in ('mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun')),
    CONSTRAINT "positive" CHECK ("menus"."variant" glob '[1-9]*' and "menus"."variant" not glob '*[^0-9]*')
);
--> statement-breakpoint
CREATE UNIQUE INDEX `menus_day_of_week_variant_unique` ON `menus` (`day_of_week`, `variant`);
--> statement-breakpoint
CREATE TABLE `menu_items`
(
    `id`      text PRIMARY KEY NOT NULL,
    `menu_id` text             NOT NULL,
    `dish_id` text             NOT NULL,
    `type`    text             NOT NULL,
    FOREIGN KEY (`menu_id`) REFERENCES `menus` (`id`) ON UPDATE no action ON DELETE cascade,
    FOREIGN KEY (`dish_id`, `type`) REFERENCES `dishes` (`id`, `type`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `menu_items_menu_id_type_unique` ON `menu_items` (`menu_id`, `type`);
