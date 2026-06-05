**USERCARD:**



Why do we use rel="noopener noreferrer" with target="\_blank"?



A:



noopener prevents the newly opened tab from accessing or modifying the original page through window.opener, protecting against reverse tabnabbing attacks.

noreferrer prevents the browser from sending referrer information to the opened website, improving privacy.

Therefore, it is considered a security best practice whenever using target="\_blank".



* using \_blank it opens a new tab not in the existing tab
* Truncate is a feature in tailwind that shortens the wording and adds ...
* template literal has the same functionality of printing

for ex:

const name = "Tejas";



console.log("Hello " + name);



output = Hello Tejas



could also do console.log('Hello${name}');

&#x09;

* export const UserCard: React.FC<UserCardProps> = React.memo(({ user }) => {

here usercard is a functional component that receives usercardprops React.memo is a higher-order component that memoizes a functional component. It prevents unnecessary rerenders by comparing the previous props with the new props and only rerendering when the props have changed. It is commonly used to optimize lists and reusable UI components.



if there are 10 cards and something is changed -> app re renders -> user card re renders but with memo only the app re renders for optimizing space usage



&#x20;

* const initials = user.name

&#x20;   .split(' ')

&#x20;   .map((n) => n\[0])

&#x20;   .join('')

&#x20;   .slice(0, 2)

&#x20;  .toUpperCase();

Here it is done to print the initials for the prpfile pic it first splits the name then maps the first letter of each word and then joins. the slice is used if there is more than 2 words in the name to only print the first two for example



John Michael Smith



After split():



\["John", "Michael", "Smith"]



After map():



\["J", "M", "S"]



After join():



"JMS"



After slice()

"JM"



then upper case

&#x20;

* An interface in TypeScript is like a blueprint or contract that tells TypeScript what properties an object must have.







**USERGRID:**



* **CODE** export const UserGrid: React.FC<UserGridProps> = ({ users }) => {

&#x09;	Create a component called UserGrid that receives users as props 

* sm = small screen / lg = large screen



**USERTABLE:**

* sr only means only for screen readers sr-only is a Tailwind CSS accessibility utility that visually hides content while keeping it available to screen readers. It is commonly used to provide descriptive text for icon-only buttons, improving accessibility for users who rely on assistive technologies. 
* sortField: 'name' | 'username' | 'email';

it means union datatype and it should only use these terms for sorting the field and nothing else 

* onCityChange: (city: string) => void;



* Read it as:
* Function
* ↓
* takes a string called city
* ↓
* returns nothing



What is onCityChange: (city: string) => void?



Answer:



* It is a callback function prop. The function accepts a string parameter called city and returns nothing (void). It allows the child component to notify the parent when the selected city changes.



* Without callback props, a child component can receive and display data from its parent, but it cannot notify the parent when user interactions occur. Callback props allow the child to send information back to the parent, enabling state updates, filtering, form handling, and communication between components. This follows React's one-way data flow pattern.



* 
* 













