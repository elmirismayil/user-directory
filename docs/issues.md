# GitHub Issues (copy each one into a new issue)

## Issue 1: Search users by name

Labels: feature, must | Estimate: 2 points

**User story**
As a student, I want to type part of a name in a search box,
so that I can find a person quickly.

**Acceptance criteria**

- Given the user list is shown
- When I type "ervin" (any letter case) in the search box
- Then only users whose name contains "ervin" are listed
- And clearing the box shows all users again

**Tasks**

- [ ] add the search input
- [ ] filterUsers() in js/filter.js with tests
- [ ] re-render the list on every input

## Issue 2: Mark users as favorites

Labels: feature, should | Estimate: 3 points

**User story**
As a student, I want to mark users with a star,
so that I can find my contacts again later.

**Acceptance criteria**

- Given the user list is shown
- When I click ☆ next to a user
- Then it changes to ★
- And the user is still a favorite after a page reload
- And "Favorites only" shows just the starred users

**Tasks**

- [ ] save favorite ids in localStorage
- [ ] render ★ / ☆ from the state
- [ ] "Favorites only" checkbox

## Issue 3: Sort users by name or city

Labels: feature, could | Estimate: 2 points

**User story**
As a student, I want to sort the list by name or by city,
so that I can scan it in the order I need.

**Acceptance criteria**

- Given the user list is shown
- When I choose "Sort by city" in the select box
- Then the users are listed in A–Z order of their city
- And choosing "Sort by name (A-Z)" orders them by name again
