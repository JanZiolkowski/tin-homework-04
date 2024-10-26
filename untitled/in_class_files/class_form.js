function validate(){
    const val = document.getElementById('field1').value;
    //document.getElementById("field1").style="border-color:red"//HERE WE ARE MIXING VALIDATION CODE WITH CSS! THIS IS NOT RECOMMENDED
    //WE CAN HAVE AN SPECIAL ERROR CLASS, AND THEN ADD/ REMOVE THOSE CLASSES TO ELEMENTS TO SHOW THE ERRORS
    document.getElementById("field1").classList.add("error")
    //but then we have to reset those error messages, so before that we should remove all error messages
    document.getElementById("field1_error").innerText="error"
    console.log(val)

    //We can access elements throught selectors
    //document.querySelector('')
    return false;
}