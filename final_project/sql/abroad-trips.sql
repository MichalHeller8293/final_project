-- מעדכן את 12 הטיולים ליעדים בחו"ל. מריצים פעם אחת על מסד הנתונים TripPlannerDb
USE TripPlannerDb;

UPDATE Trips SET Name = N'חופשה בפריז', Destination = N'פריז, צרפת', DurationDays = 4, Price = 4500, Description = N'מגדל אייפל, הלובר, טיילת השאנז אליזה ושייט על הסן.' WHERE Id = 1;
UPDATE Trips SET Name = N'רומא העתיקה', Destination = N'רומא, איטליה', DurationDays = 4, Price = 4200, Description = N'הקולוסיאום, מזרקת טרווי, הוותיקן ופסטה אמיתית.' WHERE Id = 2;
UPDATE Trips SET Name = N'סיור בלונדון', Destination = N'לונדון, אנגליה', DurationDays = 3, Price = 4800, Description = N'ביג בן, ארמון בקינגהאם, עין לונדון ושווקים צבעוניים.' WHERE Id = 3;
UPDATE Trips SET Name = N'האלפים השווייצריים', Destination = N'שווייץ', DurationDays = 5, Price = 7500, Description = N'אגמים כחולים, רכבות הרים ופסגות מושלגות.' WHERE Id = 4;
UPDATE Trips SET Name = N'קיץ בסנטוריני', Destination = N'סנטוריני, יוון', DurationDays = 5, Price = 5200, Description = N'בתים לבנים עם כיפות כחולות, שקיעות וחופים.' WHERE Id = 5;
UPDATE Trips SET Name = N'חופי תאילנד', Destination = N'תאילנד', DurationDays = 10, Price = 8900, Description = N'איים טרופיים, מים צלולים ומקדשים מוזהבים.' WHERE Id = 6;
UPDATE Trips SET Name = N'ניו יורק הגדולה', Destination = N'ניו יורק, ארה"ב', DurationDays = 6, Price = 9500, Description = N'טיימס סקוור, סנטרל פארק, פסל החירות וגורדי שחקים.' WHERE Id = 7;
UPDATE Trips SET Name = N'אמנות ותרבות בברצלונה', Destination = N'ברצלונה, ספרד', DurationDays = 4, Price = 4300, Description = N'הסגרדה פמיליה, פארק גואל ורחוב לה רמבלה.' WHERE Id = 8;
UPDATE Trips SET Name = N'אופניים באמסטרדם', Destination = N'אמסטרדם, הולנד', DurationDays = 3, Price = 3900, Description = N'תעלות, גשרים, מוזיאונים ושדות צבעונים.' WHERE Id = 9;
UPDATE Trips SET Name = N'מגדלים ומדבר בדובאי', Destination = N'דובאי', DurationDays = 4, Price = 5500, Description = N'הבורג׳ ח׳ליפה, קניונים ענקיים וספארי במדבר.' WHERE Id = 10;
UPDATE Trips SET Name = N'הפיורדים של נורבגיה', Destination = N'נורבגיה', DurationDays = 7, Price = 9800, Description = N'מפלים, הרים ושייט בין הפיורדים.' WHERE Id = 11;
UPDATE Trips SET Name = N'פריחת הדובדבן ביפן', Destination = N'יפן', DurationDays = 10, Price = 12000, Description = N'טוקיו, קיוטו, מקדשים ועצי דובדבן פורחים.' WHERE Id = 12;

SELECT Id, Name, Destination, DurationDays, Price FROM Trips;
