# Internet Technologies Homework 4
This repository was made as a part of the TIN (Technologie internetu / Internet Technologie) course at [PJATK](https://pja.edu.pl).
It covers 4th Task, which is second Task from the JavaScript and covers connecting JavaScript as a web browser programming language with CSS & HTML.

Tutor site: [Emil Wcisło, Msc.](https://users.pja.edu.pl/~ewcislo/)

## Internet Technologies – Lab #4: JavaScript in browser
Assignment A – 10 points
Implement the requirements below. Your implementation should include the indicated functions and an HTML page and CSS sheet that uses them/allows you to run them. Use your own creativity to fill in the “missing” elements of the requirements.

1.	A function that validates the form content. The form should contain at least 3 fields of different types, at least one of them should have validation rules that go beyond checking for presence (e.g. using regexp or another validation function). The form and validation rules should make sense 😉, in case the data does not pass validation, appropriate information should be displayed to the user. (5 points)

2.	A function that modifies the content of the page based on the data entered in the form. The form should contain at least 3 fields of different types, all of which should be used to modify the content of the page. (5 points)

## Useful Links
- [Defer and Async flags](https://javascript.info/script-async-defer)
- [General info about JS form Validation](https://www.w3schools.com/js/js_validation.asp)
- [JavaScript DOM](https://www.w3schools.com/js/js_htmldom_document.asp)
- [SVG tutorial](https://www.w3schools.com/graphics/svg_intro.asp)
- [Input tag types](https://www.w3schools.com/tags/tag_input.asp)
- [Used layout - Grid](https://www.w3schools.com/css/css_grid.asp)
- [Html - Select for dropdown list](https://www.w3schools.com/tags/tag_select.asp)
- [Main page template problem (footer placement)](https://stackoverflow.com/questions/643879/css-to-make-html-page-footer-stay-at-bottom-of-the-page-with-a-minimum-height-b)
- [Regexes](https://regexone.com/lesson/line_beginning_end)
- [Named item](https://www.w3schools.com/Jsref/met_htmlcollection_nameditem.asp)
## Notes:
- WE SHOULDN"T USE HTML VALIDATION IN THIS TASK!

- USE PERSERVE LOG OPTION IN BROWSER CONSOLE (inspect -> browser console -> settings -> preserve log)
- It is useful to use debugger in the browser = Debugger is your friend

- 2nd part -> how to show the errors. We should show the errors on the page. The most common way to do it, is to show the error next to the field. We should have specific placeholders for errors and them.
- For error messages, we should have summary next to submit button. ("There is an error in the form!" is enough) = user should now that something goes wrong in the input
- we can try to higlight that there is an error in input field by css

- we should set specific url to send POST and differtent action. HERE WE DONT NEED IT. NEXT TASK WILL BE ABOUT SERVER SIDE.