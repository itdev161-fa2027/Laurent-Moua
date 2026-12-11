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

Results update after the user stops typing
Search matches post titles
Search matches post bodies
Search is case-insensitive
Searching for \* does not cause an error
Searching for . shows only posts that contain a period
The clear button shows every post again
A message appears when no posts match

The home page shows the right number of posts per page
Next and Previous move between pages
Each page number opens its page
Previous is disabled on the first page, and Next is disabled on the last
The total number of pages is correct after a post is created or deleted
A page number past the last page is handled

### Task List

1. [3] - [project week]
2. [4] - [project week]

### Questions or Risks

[what you are unsure about, and how you will find out]
NONE

## Milestone 2: Progress

Haven't started, working on other classes projects. Plan to start on this project this week.

## Final: Test Results

- [check 1] - [pass]
- [check 2] - [pass]

Known issues: [none]

## AI Usage

## Final Project Enhancement

### Enhancements Implemented

- Pagination
- Search

### Video Demonstration

[link to your video]

### Features Added

- Show the posts on the home page a page at a time, such as 5 posts per page, with Previous, Next, and page number controls.
- Add a search box that finds posts by title or body, with results that update as the user types.

### Setup Instructions

1. Install the back-end dependencies in the project root: `npm install`
2. Install the front-end dependencies: `cd client`, then `npm install`
3. Create a `.env` file in the project root with `MONGO_URI`, `JWT_SECRET`, and [any variables your enhancements add]
4. Start the back end in the project root: `npm run server`
5. Start the front end in a second terminal: `cd client`, then `npm run dev`
