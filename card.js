let form = document.querySelector("body .form");
let nameInp = document.querySelector("#Name");
let roleInp = document.querySelector("#Role");
let bioInp = document.querySelector("#Bio");
let photoURLInp = document.querySelector("#PhotoURL");


const UserManager = {
    users: [],
    init: function(){
        form.addEventListener("submit", this.submitForm.bind(this));
    },

    submitForm: function(e){
        e.preventDefault();
        this.addUser();
    },

    addUser: function(){
        //here this.users.push refers to the users array inside UserManager object because we have used bind(this) in the event listener which binds the context of this to UserManager object.
        //here this ki value is UserManager object.
        this.users.push({
            name: nameInp.value,
            role: roleInp.value,
            bio: bioInp.value,
            photoURL: photoURLInp.value
        });
        // console.log(this.users);
        form.reset();
        this.renderUsers();
        
    },
    renderUsers: function(){
// first we need to clear the existing users in the container
document.querySelector(".users").innerHTML = "";

// now we will loop through the users array and create a card for each user and add it to the container
    this.users.forEach((user,index) => {
    const card = document.createElement("div");
    card.className ="w-64 rounded-xl bg-zinc-900/80 border border-zinc-700 p-5 text-center shadow-lg";

const img = document.createElement("img");
img.src = user.photoURL;
img.className = "w-16 h-16 rounded-full mx-auto mb-3";

const h3 = document.createElement("h3");
h3.className = "font-semibold";
h3.textContent = user.name;

const role = document.createElement("p");
role.className = "text-sm text-zinc-400 mb-2";
role.textContent = user.role;
role.style.fontStyle = "italic";
role.style.fontWeight = "500";
role.style.color = "#6954e2d8";

const bio = document.createElement("p");
bio.className = "text-xs text-zinc-500";
bio.textContent = user.bio;

/*implementing remove on click
JavaScript automatically gives us two arguments in forEach method's callback function:
user → the current object
index → the position of that object in the array
So while rendering:
First card → index = 0
Second card → index = 1
Third card → index = 2


*/
    card.addEventListener("click", () => {
// “From the users array, remove 1 item starting at position index.”
        this.users.splice(index, 1);
//now we call this.renderUsers(); to re-render the users and update the UI and stays     in sync with the users array. 
        this.renderUsers();

    });

card.append(img, h3, role, bio);

// add it to container
document.querySelector(".users").appendChild(card);

})
},


}; 



UserManager.init();
// we are calling init method of UserManager object to set up the event listener for form submission.