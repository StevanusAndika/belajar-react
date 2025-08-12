/* eslint-disable react/prop-types */

function Header({author}){
return (
<h1>My React App {author ? author:"Steven"}</h1>
);
}
export default Header;
