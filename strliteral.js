/*const { Console } = require("node:console");

let companyname="NatWest";
let firmname="NatWest";
console.log(companyname===firmname);*/

const { Console, log } = require("console");

//Object literal
/*let companynamenew= new String("Deloitte")
let firmnamenew= new String("Deloitte")
console.log(companynamenew===firmnamenew);
//Escape sequence
let Escseq=`It\`s a \n escape sequence`;
console.log(Escseq);
let testescdbl = "Hello \t this is a \"double quote\"";
console.log(testescdbl);*/
//concatenation
/*let testcaseid=123;
let testcase="Create lead";
/*let resultconcat=testcaseid.concat(testcase);
console.log(resultconcat);*/
/*let resultconcat=testcaseid.toString().concat(testcase);//typecasting
let resultplus = testcaseid+"-"+testcase+"passed in the execution"
console.log(resultplus);*/
//console.log(resultconcat);
//Template literal
/*function fname (Tcase) 
{
    let output = `There are ${Tcase} testcases`
    console.log(output);
    
}
fname(2000)*/
//Length property
let course ="Playwright";
//onsole.log(`The length of the string is ${course.length}`);
//charAt()
//console.log(`The charAt of 2 in the string is ${course.charAt(2)}`);
//indexof()
//console.log(`The index of "a" is ${course.indexOf('a')}`);
//slice()
//let oslice=course.slice(2,4);
//let cslice=course.slice(5,1);//start index should be lower value there will not be any output printed
let ostring1=course.substring(6,4);// index can be swapped
let ostring3=course.substring(6,4);
let ostring2=course.substring(-2,-4);//negative value not accepted
let ostring4=course.substring(-2);
//console.log(oslice);
console.log(ostring1);
console.log(ostring2);
console.log(ostring3);
console.log(ostring4);













