This mini project is a simple User Manager built using Vanilla JavaScript + Tailwind CSS.

Concept:

* The app has a form where the user enters:
  Name, Role, Bio, and Photo URL.
* On form submit:

  1. A user object is created from the input values.
  2. That object is pushed into the `users` array.
  3. `renderUsers()` is called to update the UI.

Architecture:

* `users` array is the single source of truth (data layer).
* UI is never manually edited.
* Every change happens like this:

  Change users array
  ↓
  renderUsers()
  ↓
  UI is rebuilt from data

Rendering Logic:

* `renderUsers()` clears the container.
* It loops through `users` using `forEach((user, index) => {...})`.
* For each user:

  * A card is created using `document.createElement`.
  * Data is injected into the card.
  * A click listener is attached:

    ```
    card.addEventListener("click", () => {
      this.users.splice(index, 1);
      this.renderUsers();
    });
    ```

  This means:

  * Each card knows its own position (index) in the array.
  * Clicking a card removes that exact user from the array.
  * UI updates instantly by re-rendering.

This approach mimics how modern frameworks (React/Vue) work:
UI is always derived from data, not managed manually.


......................personal notes.......................................

The error was happening because this inside the card click event was no longer referring to UserManager, so this.users became undefined.

Normal function() creates its own this, which breaks the reference to the main object.

Using arrow functions () => {} keeps the original this (lexical binding), so this.users.splice() works correctly and the clicked card gets deleted.



................................
<img width="1349" height="608" alt="image" src="https://github.com/user-attachments/assets/18b481dd-ff89-4c88-8577-5a3d6f1ede2c" />

