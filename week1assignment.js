/*Week 1 Assignment*/

const browserVersion="Chrome"
function getbrowserVersion()
{
    if(browserVersion==="Chrome")
    {
        let browserVersion="Chrome";
    }
    console.log("The browserversion is ",browserVersion);
}
getbrowserVersion();

//if else and case statement practice
function launchbrowser (browsername) 
{

if (browsername==="chrome") {
    console.log("The browser version is chrome")
    
}
else
{
    console.log("The browser version is not Chrome");
}

}
launchbrowser("chrome");

function runTests(testType) 

{
switch(testType) 
{
    case "smoke":
        console.log("Running smoke tests");
        break;
    case "sanity":
        console.log("Running sanity tests");
        break;
    case "regression":
        console.log("Running regression tests");
    default:
    console.log("Invalid test type executing smoke test");
    break;

}
}
runTests("Accessibility");