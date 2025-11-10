# CMPS 1600 Project 2
## Answers

**Name:** Preston Bukaske


Place all written answers from `README.md` here.

**Milestone 1:**

Questions 1-7 are worth 1 points each. Question 8 is worth 8 points

1. Why do we use useState for our email and password variables within our sign in page? We use useState for our email and password variables within our sign in page because it allows information to be remembered and displayed for future reference.

2. What is the command to create a next.js project?
pnpm create next-app@latest my-app --yes
cd my-app
pnpm dev

3. What parameters do the sign in, and create user functions take in firebase?
The sign in and create user function takes in the auth, email, and password parameters. 
4. What is the benefit of using tailwind css versus regular css for front end design?
For front end design, using tailwind css takes less time, safer changes since adding/removing utility classes only affects that element, makes code, especially old projects, creates repeatable and replicable code across programs, and allows code to be shorter and more compact since the utility classes can be reused.

5. Why is there a use client at the top of our landing page? 
There's a use client at the top of our landing page because it allows us to give users a strong level of interactivity when browsing the page. Because it uses functions like onClick and onChange, it's perfect for users when it comes to them actually doing things on the page.

6. Explain the difference between use server and use client in next.js?
In next.js, use server are the default forms for layouts and pages, while use client is used when you need interactivity or browser APIs.

7. What do all the tags in our layout and sign in page htmls mean, and why is their order important?
Main - Holds the main content of the page
Div - Signals a collection of elements that achieve a certain goal
Input - Allows the user to put an input into the page, usually a text. 
Button - Refers to a clickable element in a website
Label - Provides the blueprints for the appearance of a button/input.
The order is important because some functions are dependent on others. For example, div is dependent on main, input and button are dependent on label, and label is dependent on div.

8. Please give a brief summary of each of the major technologies. What are they, and how they are important to a website?  4 - Points for each of the 4 summaries 
    - [nextjs]
    nextjs is a React framework that allows you to create effective React applications with an extra layer of features and optimizations. This is important to a website because it allows you to create React applications that are much quicker and interactive.

    - [react]
    React is essentially a way to create an interface for users using components. It equips coders with the tools that allow them to create programs that are extremely user-interactive.
    
    - [firebase]
    Firebase authentication is a method to allow users to sign into a website using a variety of methods with federated identity providers. They are important for a website because they provide security and personalization for users.

    - [tailwindcss]
    Tailwindcss is a way to style images from a set of primitive utilities thats limited. This is important for a website because it makes the website more lively and user-friendly. It also helps the coder by making things faster, making changes easier, and making the code more reusable and portable. Tailwindcss also has unique features such as hover, focus, and media queries that make interfaces more responsive and lively.

[nextjs]: https://nextjs.org/docs
[react]: https://react.dev/learn
[firebase]: https://firebase.google.com/docs/auth/web/start
[tailwindcss]: https://tailwindcss.com/docs/styling-with-utility-classes