/*const { log } = require("console");

for (let i=1;i<=10;i++)
{
    if (i%2===0) 
        {
        console.log("Even:"+i);
    }
    else {
        console.log("Odd:"+i);
    }
    console.log(i);
}*/

const { log } = require("console");

//While loop 
let number=10;
while (number) {
    console.log("The number is" +number);
    number--;
}
//do while use only when the negative scenario is given and the loop has to execute atleast once that particular action
let num=10;
do
{
console.log(num);

}while (num<=5)

