/**
 * In the lambda expressions I validate proper fields using regular expressions. They are based on match function.
 * If the provided field value doesn't meet regular expression standard (there is no match) it returns null. If it matches it returns array of matches.
 * Null is understood as false and array of match as true. Thus, I negate this value (using exclamation mark operator!) and
 * proper if statement is executing providing the error message.
 * @returns {boolean}
 */
function validate(){
    reset_errors()
    let general_flag  =true;
    const mail = document.getElementById('email').value;
    const validate_email = (email) => {return email.match(/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);};
    console.log(validate_email(mail))
    if (!validate_email(mail)){
    document.getElementById("email").classList.add("current-error")
    document.getElementById("email_error").innerText="Please provide email in proper format!"
        general_flag=false
    }
    const validate_names = (name_variable) => { return name_variable.match(/^[A-Z][a-z]+$/);}; //Lambda expression for matching the fist name and surnames
    // this regex may be possible for polish /^[A-ZĄĆĘŁŃÓŚŻŹ][a-ząćęłńóśżź]+$/
    const firstName = document.getElementById('name').value;
    if(!validate_names(firstName)){
        document.getElementById("name").classList.add("current-error")
        document.getElementById("name_error").innerText="Please provide first name in proper format!"
        general_flag=false
    }

    const secondName = document.getElementById('surname').value;
    if(!validate_names(secondName)){
        document.getElementById("surname").classList.add("current-error")
        document.getElementById("surname_error").innerText="Please provide surname in proper format!"
        general_flag=false
    }
    //We can access elements throught selectors
    //document.querySelector('')
    if(!general_flag){
        document.getElementById('summary_error').innerText="Please provide proper input in the form!"
    }

    return general_flag;
}

function reset_errors(){
    const collection = document.getElementsByClassName("error-display")

    for (x of collection){
        x.innerText = ""
    }
}

