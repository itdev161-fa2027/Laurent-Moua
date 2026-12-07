# Final Project Plan

## Milestone 1: Plan

Path: [B]

### Enhancement: [Laurent Moua]

What the user will see: [two or three sentences]
Back-end changes: Create components/Pagination.jsx
Update Home.jsx to keep the current page in state
Update getPosts in api.js to send the page

Front-end changes: Add a search input and a clear button to Home.jsx, or create a SearchBar.jsx component
Debounce the input with a custom hook or setTimeout in useEffect
Update getPosts in api.js to send the search text
Create components/Pagination.jsx
Update Home.jsx to keep the current page in state
Update getPosts in api.js to send the page

New packages: none;

What I will test:The home page shows the right number of posts per page
Next and Previous move between pages
Each page number opens its page
Previous is disabled on the first page, and Next is disabled on the last
The total number of pages is correct after a post is created or deleted
A page number past the last page is handled
Results update after the user stops typing
Search matches post titles
Search matches post bodies
Search is case-insensitive
Searching for \* does not cause an error
Searching for . shows only posts that contain a period
The clear button shows every post again
A message appears when no posts match

- [check 1]
- [check 2]
- [check 3]
- [check 4]

### Task List

1. [3] - [project week]
2. [4] - [project week]

### Questions or Risks

[what you are unsure about, and how you will find out]

## AI Usage

Tools: [names, or "none"]
What I used them for: [two or three items, such as "explained a 401 error" or "drafted the Comment model"]
How I checked the result: [what you tested or changed before keeping it]

## Milestone 2: Progress

Haven't started, working on other classes projects. Plan to start on this project this week.

## Final: Test Results

- [check 1] - [pass or fail]
- [check 2] - [pass or fail]

Known issues: [anything that still does not work, or "none"]

## AI Usage
