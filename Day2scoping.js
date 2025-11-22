//Scoping in JS
//var scoping in block
/*var companyname2="TCS"
if (true)
{
    var Companyname="Deloitte";
    console.log("Accessing the var inside the if block",Companyname);
}
console.log("Accessing the var outside the if block",Companyname)*/
//let block scoping
//if the company name is declared outside the if block it will work both inside and outside the if bloc
/*if (true)
{
    let Companyname="Deloitte";
    console.log("Accessing the var inside the if block",Companyname);
}
console.log("Accessing the var outside the if block",Companyname)
//const block scoping
if (true)
{
    const Companyname="Deloitte";
    console.log("Accessing the var inside the if block",Companyname);
}
console.log("Accessing the var outside the if block",Companyname);*/
//var is function scoped
function greet()
{
    var message="Hello team"
    console.log("Accessing the var inside the function block",message);

}
console.log("Accessing the var inside the function block",message);
greet()